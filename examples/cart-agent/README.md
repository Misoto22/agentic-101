# cart-agent

The finished code of the lesson [Build your own harness](https://agentic101.org/en/learn/build-your-own), with a small shopping cart for it to repair.

| File | What it is |
|---|---|
| `harness.py` | The whole agent, the same 100 lines as in the lesson |
| `cart.py` | A shopping cart with one bug |
| `test_cart.py` | A test that fails because of that bug |
| `test_harness.py` | Tests the harness with prepared replies. It never calls a model |

## Set up

You need Python 3.10 or newer.

```bash
git clone https://github.com/Misoto22/agentic-101.git
cp -r agentic-101/examples/cart-agent cart-agent && cd cart-agent
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
```

Work in the copy, so that the agent cannot change the course files and you can start again at any time.

## Try it for free

```bash
python test_cart.py       # fails: expected 50, got 51.0
python test_harness.py    # prints "refusal works"
```

Neither command calls a model, so no API key is needed.

## Let the agent repair the cart

This calls a Claude model and costs money. Set a real key first.

```bash
export ANTHROPIC_API_KEY=...
python harness.py
```

At `Task:`, type `Make test_cart.py pass. Do not edit the test.` The program asks before every command and every change. Read each one before you type `y`: a command can reach anything your account can reach.

To see the bug again, copy `cart.py` from the course once more.
