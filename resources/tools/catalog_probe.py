"""Read legacy pickle data as inert records. Never import or execute serialized code."""
import argparse
import collections
import hashlib
import json
import pickletools
import struct
from pathlib import Path


class Record:
    def __init__(self, kind, args=()):
        self.kind, self.args, self.state = kind, args, None


def array(r):
    if not isinstance(r, Record) or r.kind != ('GLOBAL', 'numpy.core.multiarray _reconstruct'):
        raise ValueError('Unknown array representation')
    version, shape, dtype, fortran, raw = r.state
    if version != 1 or len(shape) != 1 or fortran:
        raise ValueError('Unsupported array layout')
    code = {'f4': 'f', 'f8': 'd', 'u2': 'H', 'u4': 'I', 'i4': 'i'}.get(dtype.args[0])
    if not code or dtype.state[1] != '<':
        raise ValueError('Unsupported dtype')
    b = raw.encode('latin1') if isinstance(raw, str) else raw
    if len(b) != shape[0] * struct.calcsize(code):
        raise ValueError('Array byte length mismatch')
    return list(struct.unpack('<' + code * shape[0], b))


def read_records(path):
    stack, memo, records = [], {}, []
    marker = object()

    def marked():
        i = len(stack) - 1
        while i >= 0 and stack[i] is not marker:
            i -= 1
        if i < 0:
            raise ValueError('Missing MARK')
        values = stack[i+1:]
        del stack[i:]
        return values

    def record(kind, args):
        obj = Record(kind, args)
        records.append(obj)
        stack.append(obj)

    with Path(path).open('rb') as source:
        for op, arg, pos in pickletools.genops(source):
            n = op.name
            if n == 'PROTO':
                if arg != 2:
                    raise ValueError('Only audited protocol 2 is supported')
            elif n == 'MARK': stack.append(marker)
            elif n == 'GLOBAL': stack.append(('GLOBAL', arg))
            elif n in ('BINPUT', 'LONG_BINPUT'): memo[arg] = stack[-1]
            elif n in ('BINGET', 'LONG_BINGET'): stack.append(memo[arg])
            elif n in ('SHORT_BINSTRING', 'BINSTRING', 'BINUNICODE', 'BINFLOAT', 'BININT', 'BININT1', 'BININT2', 'LONG1'): stack.append(arg)
            elif n == 'NEWTRUE': stack.append(True)
            elif n == 'NEWFALSE': stack.append(False)
            elif n == 'NONE': stack.append(None)
            elif n == 'EMPTY_DICT': stack.append({})
            elif n == 'EMPTY_LIST': stack.append([])
            elif n == 'EMPTY_TUPLE': stack.append(())
            elif n == 'OBJ':
                values = marked()
                record(values[0], tuple(values[1:]))
            elif n in ('NEWOBJ', 'REDUCE'):
                args = stack.pop(); kind = stack.pop()
                record(kind, args)
            elif n == 'BUILD':
                state = stack.pop()
                if not isinstance(stack[-1], Record): raise ValueError('Unexpected BUILD target')
                stack[-1].state = state
            elif n == 'SETITEMS':
                values = marked()
                if len(values) % 2: raise ValueError('Odd mapping')
                for i in range(0, len(values), 2): stack[-1][values[i]] = values[i+1]
            elif n == 'SETITEM':
                value = stack.pop(); key = stack.pop(); stack[-1][key] = value
            elif n == 'APPENDS':
                values = marked(); stack[-1].extend(values)
            elif n == 'APPEND':
                value = stack.pop(); stack[-1].append(value)
            elif n == 'TUPLE': stack.append(tuple(marked()))
            elif n in ('TUPLE1', 'TUPLE2', 'TUPLE3'):
                count = int(n[-1]); values = tuple(stack[-count:]); del stack[-count:]; stack.append(values)
            elif n == 'STOP':
                if len(stack) != 1: raise ValueError('Unexpected final stack')
                if source.read(1): raise ValueError('Trailing data')
                return stack[0], records
            else: raise ValueError(f'Unsupported opcode {n} at {pos}')
    raise ValueError('Missing STOP')


def brief(value, depth=0):
    if depth > 3: return '<nested>'
    if isinstance(value, Record): return {'record': str(value.kind), 'state': brief(value.state, depth+1)}
    if isinstance(value, dict): return {str(k): brief(v, depth+1) for k,v in list(value.items())[:65]}
    if isinstance(value, (list, tuple)): return {'count': len(value), 'first': [brief(v, depth+1) for v in value[:4]]}
    if isinstance(value, str) and len(value)>200: return f'<string length={len(value)}>'
    return value


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('source', type=Path)
    args = parser.parse_args()
    root, records = read_records(args.source)
    counts = collections.Counter(str(r.kind) for r in records)
    wanted = ['FDProfileElement', 'FDAccessoryElement', 'FDVisualElement', 'FDProfileGroupElement', 'FDAbstractProfileElement', 'FDItemDataElement']
    samples = {}
    for name in wanted:
        matches = [r for r in records if isinstance(r.kind, tuple) and r.kind[1].endswith(' '+name)]
        samples[name] = {'count': len(matches), 'samples': [brief(r.state) for r in matches[:2]]}
    print(json.dumps({'counts': dict(counts), 'samples': samples}, ensure_ascii=True, indent=2))
