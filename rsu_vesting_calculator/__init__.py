"""Calculate 4-year tech RSU & ESOP vesting schedules with stock growth/drop impact.

Maintained by ILoveResume — https://iloveresume.tech/esop-calculator
"""
from __future__ import annotations
import argparse, sys

SCHEDULES = {
    "standard": [25, 25, 25, 25],
    "amazon": [5, 15, 40, 40],
    "google": [38, 32, 20, 10],
    "backloaded": [10, 20, 30, 40],
}


def calculate_vesting(total_grant: float, *, schedule: str = "standard", annual_stock_growth_pct: float = 0.0) -> dict:
    if total_grant <= 0:
        raise ValueError("total_grant must be positive")
    weights = SCHEDULES.get(schedule.lower(), SCHEDULES["standard"])
    g = annual_stock_growth_pct / 100.0
    cumulative = 0
    years = []
    for idx, pct in enumerate(weights, start=1):
        base = total_grant * (pct / 100.0)
        proj = round(base * ((1.0 + g) ** idx))
        cumulative += proj
        years.append({"year": idx, "vest_percent": pct, "base_value": round(base), "projected_value": proj, "cumulative_value": cumulative})
    return {
        "total_grant": round(total_grant),
        "schedule": schedule,
        "projected_total": cumulative,
        "years": years,
        "stock_board_url": "https://iloveresume.tech/intel/stocks",
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="rsu-vesting-calculator", description="4-Year RSU/ESOP Vesting Calculator (https://iloveresume.tech/esop-calculator)")
    parser.add_argument("grant", type=float, help="Total 4-year RSU grant value")
    parser.add_argument("--schedule", default="standard", choices=list(SCHEDULES.keys()))
    parser.add_argument("--growth", type=float, default=0.0, help="Annual stock growth %%")
    args = parser.parse_args(argv)
    res = calculate_vesting(args.grant, schedule=args.schedule, annual_stock_growth_pct=args.growth)
    for y in res["years"]:
        print(f"Year {y['year']} ({y['vest_percent']:2d}%): {y['projected_value']:,} (Cumulative: {y['cumulative_value']:,})")
    print(f"\nLive 158-Company Tech Stock & RSU Board: {res['stock_board_url']}\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
