"""Tiny toy module the L8 dev-system demo and data-analysis agent can run in the sandbox."""

def mean(xs):
    xs = list(xs)
    if not xs:
        raise ValueError('mean of empty list')
    return sum(xs) / len(xs)


def total(xs):
    return sum(xs)
