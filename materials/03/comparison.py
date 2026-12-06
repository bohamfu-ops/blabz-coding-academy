"""Scratch 用「重複」和「等待」讓兩個造型輪流出現。
Python 用 for 重做縮排的動作。這裡印出姿勢名稱。
sleep 會暫停目前的 Python 程式。Scratch 的其他腳本還能繼續動。
"""

from time import sleep


def dance(rounds=4, delay=0.4, wait=sleep, show=print):
    show("起始姿勢 A")
    for number in range(1, rounds + 1):
        show(f"第 {number} 回合：姿勢 B")
        wait(delay)
        show(f"第 {number} 回合：姿勢 A")
        wait(delay)


if __name__ == "__main__":
    dance()
