# 先執行原版，觀察探險車連走四步右移（d d d d）時，哪一步撞牆退回。
# 任務 6 把 goal_message 換成你的探險隊暗號，再把 route 換成通關路線重跑。
# 任務 7 可暫時把撞牆分支改成更新位置，比對穿牆與退回的差別，最後修回來。

WALLS = (
    (-104, -80, -180, 35),
    (48, 72, -35, 180),
    (-240, -228, -180, 180),
    (228, 240, -180, 180),
    (-240, 240, -180, -168),
    (-240, 240, 168, 180),
)
GOAL = (160, 200, -20, 20)
MOVES = {"w": (0, 20), "a": (-20, 0), "s": (0, -20), "d": (20, 0)}


def touches(x, y, box):
    left, right, bottom, top = box
    return x + 12 > left and x - 12 < right and y + 12 > bottom and y - 12 < top


route = "d d d d"
goal_message = "闖關成功！"

x, y = -180, 0
print(f"起點 ({x}, {y})")

for key in route.split():
    dx, dy = MOVES[key]
    next_x = x + dx
    next_y = y + dy
    if any(touches(next_x, next_y, wall) for wall in WALLS):
        print(f"{key} → ({x}, {y}) 撞牆，退回！")
    else:
        x, y = next_x, next_y
        if touches(x, y, GOAL):
            print(f"{key} → ({x}, {y}) {goal_message}")
        else:
            print(f"{key} → ({x}, {y}) 前進")

# 30 步貼牆近路可複製下一行替換上方的 route：
# route = "w w w d d d d d d d d d s s s s s s d d d d d d d d d w w w"
