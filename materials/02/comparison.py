"""Scratch 按方向鍵時會觸發積木。這裡按 Enter 才讀入一行。
x 增加向右，y 增加向上。Python 將角色視為點，超過範圍就停在邊界。
Scratch 的「碰到邊緣就反彈」則會看造型，並改變角色方向。
"""

MOVES = {"w": (0, 20), "a": (-20, 0), "s": (0, -20), "d": (20, 0)}


def move(x, y, key):
    dx, dy = MOVES[key]
    return max(-240, min(240, x + dx)), max(-180, min(180, y + dy))


if __name__ == "__main__":
    keys = input("用 w 上、a 左、s 下、d 右。用空格分開，例如 d d w：")
    x, y = 0, 0
    print(f"起點 ({x}, {y})")
    for key in keys.lower().split():
        if key in MOVES:
            x, y = move(x, y, key)
            print(f"{key} → ({x}, {y})")
        else:
            print(f"略過 {key}，請用 w、a、s、d。")
