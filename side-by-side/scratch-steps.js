"use strict";

const scratchSteps = {
  "01": [
    [
      {
        "src": "01/01-01.webp",
        "title": "開啟這堂的起始檔",
        "instruction": "先下載起始檔。到 Scratch 點「檔案」，選「Load from your computer」，再選剛下載的 .sb3。",
        "width": 525,
        "height": 261
      },
      {
        "src": "01/01-02.webp",
        "title": "選到阿波，再看起點",
        "instruction": "在角色清單選「阿波」。在它的資料欄找到 x。",
        "width": 720,
        "height": 312
      },
      {
        "src": "01/01-03.webp",
        "title": "先把 x 改成 50",
        "instruction": "把 x 改成 50 並按 Enter。阿波會先離開左側起點。",
        "width": 480,
        "height": 216
      },
      {
        "src": "01/01-04.webp",
        "title": "點綠旗，確認回到左側",
        "instruction": "點舞台上方的綠旗。阿波回到左邊，x 變回 -125。",
        "width": 656,
        "height": 753
      }
    ],
    [
      {
        "src": "01/02-01.webp",
        "title": "在「外觀」找有秒數的「說」",
        "instruction": "點紫色「外觀」，找「說出…持續…秒」。有兩個白格的才是這次要用的。",
        "width": 495,
        "height": 216
      },
      {
        "src": "01/02-02.webp",
        "title": "接在定位積木的下面",
        "instruction": "把紫色積木接在「定位到 x: -125 y: -30」下方，輸入「嗨，我是阿波！」，秒數填 2。",
        "width": 495,
        "height": 246
      },
      {
        "src": "01/02-03.webp",
        "title": "綠旗測試第一句",
        "instruction": "阿波應該在左邊開口。泡泡會停留約 2 秒。",
        "width": 510,
        "height": 296
      }
    ],
    [
      {
        "src": "01/03-01.webp",
        "title": "選有 x、y 兩格的滑行",
        "instruction": "點藍色「動作」。拉出能填 x、y 的滑行積木。",
        "width": 525,
        "height": 216
      },
      {
        "src": "01/03-02.webp",
        "title": "接在第一句後，填好數字",
        "instruction": "把滑行接在第一句下面，填 0.8 秒、x = 105、y = -30。",
        "width": 518,
        "height": 216
      },
      {
        "src": "01/03-03.webp",
        "title": "確認阿波滑到右邊",
        "instruction": "綠旗後先看第一句，再看阿波往右滑。到右邊時，x = 105，y 還是 -30。",
        "width": 653,
        "height": 449
      }
    ],
    [
      {
        "src": "01/04-01.webp",
        "title": "再找一塊紫色的「說」",
        "instruction": "從「外觀」再找出一次有秒數的「說出」。",
        "width": 495,
        "height": 216
      },
      {
        "src": "01/04-02.webp",
        "title": "在滑行下方接第二句",
        "instruction": "接在滑行下面，填「我喜歡畫畫！」和 2 秒。",
        "width": 495,
        "height": 216
      },
      {
        "src": "01/04-03.webp",
        "title": "第二句在右邊出現",
        "instruction": "綠旗後，第一句在左邊。滑行完，第二句應該在右邊。",
        "width": 510,
        "height": 296
      }
    ],
    [
      {
        "src": "01/05-01.webp",
        "title": "找到最下面的台詞",
        "instruction": "點最下面紫色積木中的文字格，這格原本是「我喜歡畫畫！」。",
        "width": 495,
        "height": 216
      },
      {
        "src": "01/05-02.webp",
        "title": "試播你改的台詞",
        "instruction": "畫面示範「補給隊出發！」。換成你自己的暗號，確認右邊的泡泡也跟著變。",
        "width": 510,
        "height": 296
      }
    ],
    [
      {
        "src": "01/06-01.webp",
        "title": "準備一塊道別積木",
        "instruction": "從紫色「外觀」取出「說出…持續…秒」，用它做道別。",
        "width": 495,
        "height": 216
      },
      {
        "src": "01/06-02.webp",
        "title": "道別要接在整串的最後",
        "instruction": "把道別接在第二句下方，例如輸入「下次見！」。先按綠旗測整串。",
        "width": 495,
        "height": 216
      },
      {
        "src": "01/06-03.webp",
        "title": "等介紹說完，確認道別",
        "instruction": "右邊先出現介紹台詞，接著才看到你新增的道別。",
        "width": 510,
        "height": 296
      }
    ],
    [
      {
        "src": "01/07-01.webp",
        "title": "重現錯誤順序",
        "instruction": "在副本中暫時把第二句放到滑行上方。看看紅圈裡兩塊的先後。",
        "width": 495,
        "height": 230
      },
      {
        "src": "01/07-02.webp",
        "title": "用泡泡的位置找線索",
        "instruction": "第二句出現在左邊。它在滑行上面，所以先說了才移動。",
        "width": 510,
        "height": 296
      },
      {
        "src": "01/07-03.webp",
        "title": "把第二句移回滑行下方",
        "instruction": "像紅圈這樣調回「先滑、再說」，重按綠旗就能檢查第二句回到右邊。",
        "width": 495,
        "height": 216
      }
    ],
    [
      {
        "src": "01/08-01.webp",
        "title": "在道別前接回程",
        "instruction": "示範在道別前再接一塊滑行，設 x = -125、y = -30。",
        "width": 518,
        "height": 216
      },
      {
        "src": "01/08-02.webp",
        "title": "核對道別真的回到左邊",
        "instruction": "先跑一次看左側道別，再按第二次綠旗，確認起點仍是左邊。",
        "width": 653,
        "height": 534
      }
    ]
  ],
  "02": [
    [
      {
        "src": "02/01-01.webp",
        "title": "開啟這堂的起始檔",
        "instruction": "先下載起始檔。到 Scratch 點「檔案」，選「Load from your computer」，再選剛下載的 .sb3。",
        "width": 525,
        "height": 261
      },
      {
        "src": "02/01-02.webp",
        "title": "先回到中心",
        "instruction": "選「導航艇」，點綠旗。角色資料的 x、y 都應該是 0。",
        "width": 510,
        "height": 230
      },
      {
        "src": "02/01-03.webp",
        "title": "按一下右鍵，讀 x 和 y",
        "instruction": "先點 Scratch 舞台空白處，再按一下 →。x 變成 20，y 還是 0。",
        "width": 653,
        "height": 461
      }
    ],
    [
      {
        "src": "02/02-01.webp",
        "title": "右鍵點黃色積木，選「複製」",
        "instruction": "在右鍵事件的黃色積木按右鍵，Mac 也可按 Control 再點。選單圈住的是「複製」。",
        "width": 593,
        "height": 312
      },
      {
        "src": "02/02-02.webp",
        "title": "每一串的按鍵與方向都要改",
        "instruction": "再複製成左、上、下。上鍵示範面向 0 度；左鍵用 -90 度，下鍵用 180 度。每串都移動 20。",
        "width": 540,
        "height": 273
      },
      {
        "src": "02/02-03.webp",
        "title": "測試 →、→、↑",
        "instruction": "按綠旗回中心，再按 →、→、↑。看 x = 40、y = 20。",
        "width": 653,
        "height": 491
      }
    ],
    [
      {
        "src": "02/03-01.webp",
        "title": "在「動作」找碰邊反彈",
        "instruction": "找藍色的「碰到邊緣就反彈」。",
        "width": 495,
        "height": 216
      },
      {
        "src": "02/03-02.webp",
        "title": "把反彈接在「移動 20」後面",
        "instruction": "四串都要接在移動下面。圈起來的是右鍵這一串的最後一塊。",
        "width": 495,
        "height": 300
      },
      {
        "src": "02/03-03.webp",
        "title": "到右邊緣，看船頭轉向",
        "instruction": "重複按 →，船碰到右邊界時，方向會變向左。畫面圈住方向 -90 的讀數。",
        "width": 608,
        "height": 521
      }
    ],
    [
      {
        "src": "02/04-01.webp",
        "title": "第一站：只按一次 →",
        "instruction": "每一步停一下看讀數。從中心按第一次 →，記 (20, 0)。",
        "width": 653,
        "height": 461
      },
      {
        "src": "02/04-02.webp",
        "title": "第二站：再按一次 →",
        "instruction": "第二次 → 只加 x，這時是 (40, 0)。",
        "width": 653,
        "height": 461
      },
      {
        "src": "02/04-03.webp",
        "title": "第三站：按 ↑ 送達",
        "instruction": "↑ 把 y 加到 20，終點是 (40, 20)。",
        "width": 653,
        "height": 491
      }
    ],
    [
      {
        "src": "02/05-01.webp",
        "title": "換路線，第一站先往上",
        "instruction": "先按綠旗，再按 ↑。這一條路的第一站是 (0, 20)。",
        "width": 653,
        "height": 491
      },
      {
        "src": "02/05-02.webp",
        "title": "再按兩次 →，抵達同一站",
        "instruction": "第一站和上一張不同，但兩條路的終點都在 (40, 20)。",
        "width": 653,
        "height": 491
      }
    ],
    [
      {
        "src": "02/06-01.webp",
        "title": "先驗左、上兩步",
        "instruction": "用 ←、↑ 起步。現在 x = -20、y = 20，已經到中心左上方。",
        "width": 653,
        "height": 491
      },
      {
        "src": "02/06-02.webp",
        "title": "再試 ←、↑、↑",
        "instruction": "照這個順序或用你自己的五步走法。最後對照 x = -40、y = 60。",
        "width": 653,
        "height": 551
      }
    ],
    [
      {
        "src": "02/07-01.webp",
        "title": "上鍵腳本裡，先找錯的 90",
        "instruction": "黃色事件是上鍵，但下面的 90 度朝右。從原點按 ↑ 時會錯走到 (20, 0)。",
        "width": 533,
        "height": 297
      },
      {
        "src": "02/07-02.webp",
        "title": "先重現一次錯誤",
        "instruction": "起點 (0, 0) 按一次 ↑，畫面卻顯示 x = 20、y = 0。",
        "width": 653,
        "height": 461
      },
      {
        "src": "02/07-03.webp",
        "title": "把面向改回 0 度",
        "instruction": "保持上鍵不變。只改紅圈裡的角度，再按綠旗和 ↑，應到 (0, 20)。",
        "width": 533,
        "height": 297
      }
    ],
    [
      {
        "src": "02/08-01.webp",
        "title": "從「事件」拉出空白鍵積木",
        "instruction": "在黃色「事件」取一塊新的按鍵積木，選單指定空白鍵。",
        "width": 495,
        "height": 216
      },
      {
        "src": "02/08-02.webp",
        "title": "另接一串回中心的腳本",
        "instruction": "把「定位到 x: 0 y: 0」和「面向 90」接在空白鍵下面。",
        "width": 495,
        "height": 285
      },
      {
        "src": "02/08-03.webp",
        "title": "按空白鍵，確認返航",
        "instruction": "先開到 (40, 20)，按空白鍵應回到 (0, 0)，船頭也朝向右。",
        "width": 653,
        "height": 461
      }
    ]
  ],
  "03": [
    [
      {
        "src": "03/01-01.webp",
        "title": "開啟這堂的起始檔",
        "instruction": "先下載起始檔。到 Scratch 點「檔案」，選「Load from your computer」，再選剛下載的 .sb3。",
        "width": 525,
        "height": 261
      },
      {
        "src": "03/01-02.webp",
        "title": "先辨認 A、B 兩種造型",
        "instruction": "選「節拍機器人」後點「造型」。A 站好，B 舉手，是同一角色的兩張圖。",
        "width": 498,
        "height": 488
      },
      {
        "src": "03/01-03.webp",
        "title": "從「外觀」取下一個造型",
        "instruction": "回到「程式」。紫色「外觀」裡找「造型換成下一個」。",
        "width": 495,
        "height": 216
      },
      {
        "src": "03/01-04.webp",
        "title": "從「控制」取等待",
        "instruction": "橘色「控制」裡找「等待…秒」。每次換完造型都要等一下。",
        "width": 495,
        "height": 216
      },
      {
        "src": "03/01-05.webp",
        "title": "照順序接出一回合",
        "instruction": "綠旗先換成 A。下面接換造型、等 0.4 秒、再換造型、再等 0.4 秒。",
        "width": 495,
        "height": 392
      }
    ],
    [
      {
        "src": "03/02-01.webp",
        "title": "在「控制」找重複框",
        "instruction": "找有開口的「重複…次」，把數字設成 4。",
        "width": 495,
        "height": 216
      },
      {
        "src": "03/02-02.webp",
        "title": "把一回合的四塊放進框",
        "instruction": "先接橘色框，再把兩組「換造型 → 等待」放進去。原本的 A 站好留在框外。",
        "width": 495,
        "height": 408
      },
      {
        "src": "03/02-03.webp",
        "title": "按綠旗，數 B 舉手幾次",
        "instruction": "圖中是 B 舉手。每回合看一次，四回合應看見四次 B，最後回到 A。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "03/03-01.webp",
        "title": "慢版：兩格都改成 0.8 秒",
        "instruction": "只改框內兩塊「等待」的秒數。按綠旗看慢版。",
        "width": 495,
        "height": 359
      },
      {
        "src": "03/03-02.webp",
        "title": "快版：兩格都改成 0.2 秒",
        "instruction": "保持重複 4 次，再把兩格都改 0.2 秒。比較換姿勢的速度。",
        "width": 495,
        "height": 359
      }
    ],
    [
      {
        "src": "03/04-01.webp",
        "title": "把重複次數改為 3",
        "instruction": "兩格等待恢復 0.4 秒。把橘色框上方的數字改成 3。",
        "width": 495,
        "height": 359
      },
      {
        "src": "03/04-02.webp",
        "title": "跳完三回合，停在 A",
        "instruction": "一回合兩次切換，三回合共六次。舞步做完後要站回 A。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "03/05-01.webp",
        "title": "挑一組回合與節奏",
        "instruction": "示範做 3 回合，兩格都等 0.8 秒。你也可以填自己選的數字。",
        "width": 495,
        "height": 359
      },
      {
        "src": "03/05-02.webp",
        "title": "試播，再另存新名字",
        "instruction": "請搭檔數這個 B 舉手的造型出現幾次。再用「檔案 → 下載到你的電腦」另存。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "03/06-01.webp",
        "title": "第一個等待填 0.8",
        "instruction": "上面這格在 B 舉手之後。把它改 0.8 秒，B 會停得久。",
        "width": 495,
        "height": 359
      },
      {
        "src": "03/06-02.webp",
        "title": "第二個等待填 0.2",
        "instruction": "下面這格在 A 站好之後。把它改 0.2 秒，並確認重複 3 次。",
        "width": 495,
        "height": 359
      },
      {
        "src": "03/06-03.webp",
        "title": "先看到 B 停留較久",
        "instruction": "按綠旗，B 停 0.8 秒，A 停 0.2 秒。三回合的等待總和是 3 秒。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "03/07-01.webp",
        "title": "先把第二組拉到框外旁邊",
        "instruction": "在副本重現少一組的情況。框內只留下第一組，另一組在旁邊沒有接上。",
        "width": 608,
        "height": 261
      },
      {
        "src": "03/07-02.webp",
        "title": "數三次切換，真的停在 B",
        "instruction": "只換一次的重複做三次，順序是 B → A → B，所以停在 B。",
        "width": 510,
        "height": 230
      },
      {
        "src": "03/07-03.webp",
        "title": "把第二組接回框裡",
        "instruction": "修正後框內重新有兩次換造型。再按綠旗，三回合後應回到 A。",
        "width": 495,
        "height": 359
      }
    ],
    [
      {
        "src": "03/08-01.webp",
        "title": "第一支舞：3 回合，兩格 0.4",
        "instruction": "圈裡的數字是 3、0.4、0.4。一回合等 0.8 秒，總共約 2.4 秒。",
        "width": 495,
        "height": 359
      },
      {
        "src": "03/08-02.webp",
        "title": "第二支舞：6 回合，兩格 0.2",
        "instruction": "這支也等約 2.4 秒，但切換 12 次。比比上一張的 6 次。",
        "width": 495,
        "height": 359
      }
    ]
  ],
  "04": [
    [
      {
        "src": "04/01-01.webp",
        "title": "開啟這堂的起始檔",
        "instruction": "先下載起始檔。到 Scratch 點「檔案」，選「Load from your computer」，再選剛下載的 .sb3。",
        "width": 525,
        "height": 261
      },
      {
        "src": "04/01-02.webp",
        "title": "在角色清單選探險車",
        "instruction": "點最右邊的「探險車」。這堂課的程式要放在它身上。",
        "width": 510,
        "height": 240
      },
      {
        "src": "04/01-03.webp",
        "title": "先試一次，車會穿進牆",
        "instruction": "選「探險車」，點綠旗，再按四次 →。起始檔讓車移到 x = -100。",
        "width": 653,
        "height": 456
      },
      {
        "src": "04/01-04.webp",
        "title": "把碰牆的檢查接在移動後",
        "instruction": "用橘色「如果…那麼」包住退回的「x 改變 -20」。六角格填淺藍色的「碰到隔牆？」。",
        "width": 540,
        "height": 329
      },
      {
        "src": "04/01-05.webp",
        "title": "重測，車留在牆外",
        "instruction": "按綠旗重來。第四次按 → 碰牆時，會退回到 x = -120。",
        "width": 653,
        "height": 456
      }
    ],
    [
      {
        "src": "04/02-01.webp",
        "title": "左鍵這一串，用 x 加回 20",
        "instruction": "往左是 x 減 20，所以左鍵撞牆時，在如果框內把 x 加回 20。",
        "width": 450,
        "height": 329
      },
      {
        "src": "04/02-02.webp",
        "title": "上和下這兩串都改 y",
        "instruction": "上鍵的退回是 y 減 20，下鍵的退回是 y 加 20。看兩個橘框裡圈住的藍色積木。",
        "width": 683,
        "height": 297
      },
      {
        "src": "04/02-03.webp",
        "title": "沿外框試一次撞牆",
        "instruction": "綠旗後試按三次 ←。車停在 x = -200，沿牆走仍可轉向。",
        "width": 653,
        "height": 456
      }
    ],
    [
      {
        "src": "04/03-01.webp",
        "title": "加第二個如果框，檢查終點",
        "instruction": "每一串都在撞牆檢查後加上「如果碰到終點」。先依照右鍵示範做一遍。",
        "width": 495,
        "height": 342
      },
      {
        "src": "04/03-02.webp",
        "title": "把報喜台詞放進框裡",
        "instruction": "把紫色「說出闖關成功！」放在第二個如果框裡，再把相同做法用在另外三個方向。",
        "width": 486,
        "height": 216
      },
      {
        "src": "04/03-03.webp",
        "title": "靠近旗子，核對通關泡泡",
        "instruction": "跟著提示走到旗子旁，看到「闖關成功！」就完成了。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "04/04-01.webp",
        "title": "前三步停在牆前 (-120, 0)",
        "instruction": "點綠旗後慢按三次 →。探險車在空地前進，來到第一道牆左側 x = -120。",
        "width": 653,
        "height": 456
      },
      {
        "src": "04/04-02.webp",
        "title": "第四步碰牆，仍退回 (-120, 0)",
        "instruction": "再按第四次 →。探險車碰到隔牆立即退回，x 維持 -120。",
        "width": 653,
        "height": 456
      }
    ],
    [
      {
        "src": "04/05-01.webp",
        "title": "往上三步到 y = 60，越過第一道牆",
        "instruction": "從起點按 ↑ 三次、→ 九次。y = 60 就能越過第一道牆，來到中線 (0, 60)。",
        "width": 653,
        "height": 546
      },
      {
        "src": "04/05-02.webp",
        "title": "南下到 y = -60，鑽過第二道牆",
        "instruction": "接著按 ↓ 六次、→ 九次，從第二道牆下方通過，抵達 (180, -60)。",
        "width": 653,
        "height": 366
      },
      {
        "src": "04/05-03.webp",
        "title": "再往上三步，30 步抵達旗子",
        "instruction": "最後按 ↑ 三次抵達 (180, 0)，觸發「闖關成功！」。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "04/06-01.webp",
        "title": "檢查綠旗下的起點與清空泡泡",
        "instruction": "綠旗先定位回 (-180, 0)，下面那塊空白「說出」會在重開時收起上一局的泡泡。",
        "width": 510,
        "height": 246
      },
      {
        "src": "04/06-02.webp",
        "title": "換成你的探險隊通關暗號",
        "instruction": "把四個方向「碰到終點」框裡的台詞都換成你的暗號，畫面示範「任務完成，收隊！」。",
        "width": 518,
        "height": 216
      },
      {
        "src": "04/06-03.webp",
        "title": "抵達旗子驗收暗號，再按綠旗清空",
        "instruction": "確認旗子旁出現你的新暗號；接著再點一次綠旗，檢查車回左邊且泡泡消失。",
        "width": 510,
        "height": 230
      }
    ],
    [
      {
        "src": "04/07-01.webp",
        "title": "在副本重現退回寫成正 20",
        "instruction": "右鍵先將 x 改變 20。若框內也誤填正數 20，碰牆時就會繼續往右推。",
        "width": 525,
        "height": 329
      },
      {
        "src": "04/07-02.webp",
        "title": "按四次右鍵，車卡進牆內 x = -80",
        "instruction": "第四步到 -100 碰牆後又加 20，探險車穿進第一道牆，x 變成 -80。",
        "width": 653,
        "height": 456
      },
      {
        "src": "04/07-03.webp",
        "title": "把退回改回 -20，重新擋在牆外",
        "instruction": "補回負號改成 -20，從綠旗重測四次 →，探險車就會退回 x = -120。",
        "width": 525,
        "height": 329
      }
    ],
    [
      {
        "src": "04/08-01.webp",
        "title": "從「事件」拉出空白鍵積木",
        "instruction": "在黃色「事件」取出一塊新的「當空白鍵被按下」，和四個方向鍵分開擺放。",
        "width": 495,
        "height": 216
      },
      {
        "src": "04/08-02.webp",
        "title": "接上回起點與清空泡泡",
        "instruction": "接「定位到 x: -180 y: 0」與空白「說出」，讓緊急返航也能收起泡泡。",
        "width": 518,
        "height": 285
      },
      {
        "src": "04/08-03.webp",
        "title": "按空白鍵，立即回到 (-180, 0)",
        "instruction": "從終點或迷宮中按一下空白鍵，探險車回到 (-180, 0) 且泡泡立即消失。",
        "width": 653,
        "height": 456
      }
    ]
  ]
};
