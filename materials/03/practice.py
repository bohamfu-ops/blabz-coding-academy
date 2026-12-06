from time import sleep

# 先跑四回合等長版。任務 6 再改為 3 回合，B 等 0.8 秒，A 等 0.2 秒。
rounds = 4
wait_b = 0.4
wait_a = 0.4

print("起始姿勢 A")
for _ in range(rounds):
    print("姿勢 B")
    sleep(wait_b)
    print("姿勢 A")
    sleep(wait_a)

# 這行在 for 外，舞步全部做完才會印一次。
print("演出結束")

# 任務 8 改成 3 回合、都等 0.4，再試 6 回合、都等 0.2。
# 數兩版有幾行 B，再比較預估的總等待時間。
