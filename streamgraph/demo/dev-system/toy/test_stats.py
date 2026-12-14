from stats import mean, total

def test_mean():
    assert mean([10, 15, 5, 20, 10]) == 12

def test_total():
    assert total([10, 15, 5, 20, 10]) == 60
