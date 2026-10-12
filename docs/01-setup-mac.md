# Setup guide for Mac (beginner)

This takes about 10 minutes, one time only. Every command goes into the **Terminal** app
(Cmd + Space, type "Terminal", press Enter). Paste one command, press Enter, wait for it to finish.

## 1. Get the project onto your Mac

```bash
cd ~/Documents
git clone https://github.com/graymarkozor/ai-trading-tools.git
cd ai-trading-tools
```

- `cd` means "go into this folder".
- `git clone` downloads the project from GitHub into a new folder.

If macOS asks to install "command line developer tools", click **Install**, wait, then run the command again.

## 2. Create a virtual environment

```bash
python3 -m venv .venv
source .venv/bin/activate
```

**What is this?** A virtual environment is a private box of Python libraries just for this project,
so nothing clashes with the rest of your Mac. After the second command your Terminal line starts
with `(.venv)`, which means the box is switched on.

👉 Every time you open a new Terminal window to work on the project, run these two lines first:

```bash
cd ~/Documents/ai-trading-tools
source .venv/bin/activate
```

## 3. Install the libraries

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

This reads `requirements.txt` and installs everything the project needs.

## 4. Create your settings file

```bash
cp .env.example .env
```

This copies the template into your personal `.env` file. You don't need to fill anything in yet.

## 5. Run your first scripts

```bash
python3 -m data.fetch_price
```

You should see a small table with live BTC, ETH and SOL prices. Try your own pairs:

```bash
python3 -m data.fetch_price DOGE/USDT PEPE/USDT
```

Then download price history:

```bash
python3 -m data.fetch_candles BTC/USDT 1d 365
```

This saves one year of daily BTC candles to `data/output/BTC-USDT_1d.csv`. Open it with Numbers or Excel.

## Common problems

| You see | Meaning / fix |
|---|---|
| `ModuleNotFoundError: No module named 'ccxt'` | The virtual environment is off. Run `source .venv/bin/activate`. |
| `ModuleNotFoundError: No module named 'core'` | You're not in the project folder. Run `cd ~/Documents/ai-trading-tools`. |
| `BadSymbol` | The pair doesn't exist on the exchange. Check the spelling, e.g. `BTC/USDT`. |
| Network / timeout error | Check your internet connection or VPN, and try again. |
