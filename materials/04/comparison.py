"""Scratch 按鍵立即觸發移動，並依角色形狀感測碰撞。
Python 按 Enter 才讀一行，並用長方形範圍計算是否碰到。
兩者都先移動、再檢查。碰牆時回原位，碰到終點就報喜。
"""

MOVES = {"w": (0, 20), "a": (-20, 0), "s": (0, -20), "d": (20, 0)}
START = (-180, 0)
# 每個長方形依序記左、右、下、上的座標。
WALLS = (
    (-104, -80, -180, 35),
    (48, 72, -35, 180),
    (-240, -228, -180, 180),
    (228, 240, -180, 180),
    (-240, 240, -180, -168),
    (-240, 240, 168, 180),
)
GOAL = (160, 200, -20, 20)


def touches(x, y, box):
    left, right, bottom, top = box
    return x + 12 > left and x - 12 < right and y + 12 > bottom and y - 12 < top


def move(x, y, key):
    dx, dy = MOVES[key]
    next_x, next_y = x + dx, y + dy
    if any(touches(next_x, next_y, wall) for wall in WALLS):
        return x, y, "撞牆，退回！"
    if touches(next_x, next_y, GOAL):
        return next_x, next_y, "闖關成功！"
    return next_x, next_y, "前進"


if __name__ == "__main__":
    x, y = START
    print("用 w 上、a 左、s 下、d 右。指令用空格分開，輸入空白行結束。")
    while True:
        print(f"目前位置 ({x}, {y})")
        keys = input("下一步：").lower().split()
        if not keys:
            break
        for key in keys:
            if key not in MOVES:
                print(f"略過 {key}，請用 w、a、s、d。")
                continue
            x, y, message = move(x, y, key)
            print(f"{key} → ({x}, {y}) {message}")
