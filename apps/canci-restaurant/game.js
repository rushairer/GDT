(() => {
'use strict';
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const SAVE_KEY = 'canci-restaurant-web-native-v1511';
const DATA = { ingredients: [], recipes: [], special: [], recipeByKey: new Map(), specialSet: new Set() };
const UI = {
  zh: {
    gameTitle:'灿刺饭店',gold:'金币',diamond:'钻石',level:'饭店等级',freeNotice:'网页测试模式：会员与首充礼包免费，不连接真实支付。',saved:'已自动保存',saving:'保存中…',kitchen:'厨房',market:'食材商店',catalog:'菜谱图鉴',secrets:'特殊秘方',restaurant:'餐厅经营',staff:'员工',branches:'分店',shop:'商城',help:'帮助',
    sceneKitchen:'灿刺厨房',welcome:'欢迎光临！今天想做点什么？',chefIdle:'厨师待命中',selectedIngredients:'已选食材',noneSelected:'尚未选择',cookNow:'立即烹饪',clear:'清空选择',openRestaurant:'开始营业',closeRestaurant:'停止营业',
    kitchenSubtitle:'从库存选择 1～3 种食材，组合并烹饪菜品。',marketSubtitle:'采购 790 种原始食材，库存会自动保存。',catalogSubtitle:'浏览已解锁菜谱，也可以搜索尚未掌握的配方。',secretsSubtitle:'特殊秘方独立展示；网页测试版支持免费首充与免费会员。',restaurantSubtitle:'接待顾客、制作订单、送餐结账，积累分店收入。',staffSubtitle:'招聘厨师、服务员、采购员和保安，安排门店工作。',branchesSubtitle:'开设并管理分店，切换门店查看经营情况。',shopSubtitle:'测试环境不连接支付。首充礼包与会员均可免费领取。',helpSubtitle:'查看经营、烹饪、员工和战斗规则。',
    loading:'正在载入 790 种食材与 10,415 道配方…',all:'全部',vegetable:'蔬菜',fruit:'水果',meat:'肉类',seafood:'水产',dairy:'乳品',grain:'粮食',seasoning:'调味',other:'其他',search:'搜索名称…',buy:'购买',buy1:'买 1 份',buy5:'买 5 份',buy10:'买 10 份',stock:'库存',cost:'进价',price:'售价',ingredients:'食材',recipe:'配方',page:'页',prev:'上一页',next:'下一页',
    chooseIngredients:'选择食材',cook:'下锅烹饪',knownRecipes:'已掌握菜谱',noStock:'库存不足，请先采购食材。',noRecipe:'没有找到对应配方，制作失败，食材已消耗。',newRecipe:'发现新菜谱！',dishDone:'烹饪完成',darkDish:'做出了黑暗料理',recipeLocked:'这是特殊秘方，请先在秘方页解锁。',notEnoughGold:'金币不足。',notEnoughDiamond:'钻石不足。',alreadyKnown:'已经掌握这道菜。',recipeBought:'秘方买断成功！',
    firstCharge:'首充礼包',firstChargeDesc:'免费领取 100 钻石、5 道特殊秘方。',claimFree:'免费领取',claimed:'已领取',member:'会员资格',memberDesc:'免费开通会员：每份菜额外收益 +10，每场战斗 2 个药瓶。会员包含首充礼包。',openFree:'免费开通会员',active:'已开通',diamondRecipe:'钻石秘方',diamondRecipeDesc:'每道特殊秘方消耗 20 钻石；首充赠送的 5 道无需再次购买。',
    restaurantOpen:'餐厅营业中',restaurantClosed:'餐厅尚未营业',newCustomer:'迎接顾客',orders:'当前订单',table:'餐桌',customer:'顾客',orderDish:'点单菜品',waiting:'等待制作',prepared:'待送餐',served:'已结账',makeOrder:'制作订单',serveOrder:'送餐结账',noOrders:'暂无订单。先开始营业，再迎接顾客。',openFirst:'请先开始营业。',fullOrders:'餐桌已满，请先处理订单。',
    hire:'招聘员工',cookRole:'厨师',serverRole:'服务员',buyerRole:'采购员',guardRole:'保安',hireCost:'招聘费用',payWages:'发放工资',assign:'岗位',training:'培训',staffEmpty:'暂无员工。招聘员工后可安排门店工作。',
    openBranch:'开设分店',branchCost:'建店费用：5,000 金币',switchBranch:'切换门店',upgradeBranch:'升级门店',branchEmpty:'暂无分店。',mainBranch:'总店',current:'当前',
    startBattle:'劫匪来袭',battleTitle:'劫匪战斗',playerHp:'玩家生命',enemyHp:'劫匪生命',attack:'攻击',heal:'使用药瓶',retreat:'撤退',bottles:'药瓶',guards:'助战保安',battleWin:'防守成功！',battleLose:'防守失败，金币被抢。',noBottle:'本场没有可用药瓶。',battleHelp:'WASD 移动 · 空格攻击 · 药瓶恢复 40 点生命',
    helpPages:['新手入门','采购与烹饪','秘方与图鉴','餐厅经营','员工与分店','安防与战斗'],helpTexts:[
      '新建网页测试存档后，你会获得 888 金币和基础食材。先从厨房选择食材，尝试组合出第一批菜品。页面会自动保存进度。',
      '食材商店提供原工程中的 790 种食材。购买后进入库存。每次烹饪最多选择 3 种食材；正确组合会制作对应菜品，未知组合会成为黑暗料理。',
      '已掌握菜谱会出现在图鉴。普通秘方可按菜品售价的 30 倍买断。特殊秘方在独立页面展示，单道需要 20 钻石；首充礼包赠送前 5 道。',
      '开始营业后可迎接顾客。顾客会从已掌握菜谱中点餐；先制作订单，再送餐结账。会员每份菜额外增加 10 金币。',
      '员工分为厨师、服务员、采购员和保安。招聘后可在门店安排岗位。分店共享经营资金，但拥有独立的门店等级和营业收入。',
      '劫匪事件可在餐厅页面触发。使用 WASD 移动、空格攻击；保安会自动助战。首充每场战斗 1 个药瓶，会员每场 2 个，不叠加。'
    ],
    dataReady:'原始数据已载入',footerText:'独立浏览器游戏 · 存档保存在当前浏览器',mastered:'已掌握',of:'/',ingredientsTotal:'种食材',specialty:'拿手菜',noResults:'没有找到符合条件的内容。',
    firstGiftDone:'首充礼包已免费领取！',memberDone:'会员已免费开通！',selectAtLeast:'请至少选择一种食材。',maxThree:'每次最多选择 3 种食材。',remove:'移除',discover:'新发现',buyout:'金币买断',unlock:'解锁',unlocked:'已解锁',locked:'未解锁',allRecipes:'全部菜谱',knownOnly:'只看已掌握',showAll:'查看全部',
    newBranchDone:'分店开设成功！',upgradeDone:'门店升级成功！',hireDone:'员工招聘成功！',wagePaid:'工资已发放。',customerAdded:'新顾客已入座。',orderCooked:'订单制作完成。',orderServed:'送餐成功，收入已结算。',
    noGold:'金币不足，无法完成操作。',invalidData:'游戏数据载入失败，请刷新网页重试。',saveFailed:'浏览器存档空间不足，请导出或清理浏览器空间。',reset:'重置测试存档',resetConfirm:'确定清空当前浏览器的网页测试存档吗？此操作不可撤销。',export:'导出存档',import:'导入存档',
    branchLevel:'门店等级',revenue:'累计收入',staffCount:'员工人数',dailyWage:'本次工资',menuSearch:'搜索菜谱名称…',ingredientSearch:'搜索食材名称…',specialCount:'特殊秘方',darkCount:'黑暗料理次数',madeCount:'制作次数',select:'选择',
  },
  tw: {
    gameTitle:'燦刺飯店',gold:'金幣',diamond:'鑽石',level:'飯店等級',freeNotice:'網頁測試模式：會員與首充禮包免費，不連接真實支付。',saved:'已自動儲存',saving:'儲存中…',kitchen:'廚房',market:'食材商店',catalog:'菜譜圖鑑',secrets:'特殊秘方',restaurant:'餐廳經營',staff:'員工',branches:'分店',shop:'商城',help:'幫助',
    sceneKitchen:'燦刺廚房',welcome:'歡迎光臨！今天想做點什麼？',chefIdle:'廚師待命中',selectedIngredients:'已選食材',noneSelected:'尚未選擇',cookNow:'立即烹飪',clear:'清空選擇',openRestaurant:'開始營業',closeRestaurant:'停止營業',
    kitchenSubtitle:'從庫存選擇 1～3 種食材，組合並烹飪菜品。',marketSubtitle:'採購 790 種原始食材，庫存會自動儲存。',catalogSubtitle:'瀏覽已解鎖菜譜，也可以搜尋尚未掌握的配方。',secretsSubtitle:'特殊秘方獨立展示；網頁測試版支援免費首充與免費會員。',restaurantSubtitle:'接待顧客、製作訂單、送餐結帳，累積分店收入。',staffSubtitle:'招聘廚師、服務員、採購員和保安，安排門店工作。',branchesSubtitle:'開設並管理分店，切換門店查看經營情況。',shopSubtitle:'測試環境不連接支付。首充禮包與會員均可免費領取。',helpSubtitle:'查看經營、烹飪、員工和戰鬥規則。',
    loading:'正在載入 790 種食材與 10,415 道配方…',all:'全部',vegetable:'蔬菜',fruit:'水果',meat:'肉類',seafood:'水產',dairy:'乳品',grain:'糧食',seasoning:'調味',other:'其他',search:'搜尋名稱…',buy:'購買',buy1:'買 1 份',buy5:'買 5 份',buy10:'買 10 份',stock:'庫存',cost:'進價',price:'售價',ingredients:'食材',recipe:'配方',page:'頁',prev:'上一頁',next:'下一頁',
    chooseIngredients:'選擇食材',cook:'下鍋烹飪',knownRecipes:'已掌握菜譜',noStock:'庫存不足，請先採購食材。',noRecipe:'沒有找到對應配方，製作失敗，食材已消耗。',newRecipe:'發現新菜譜！',dishDone:'烹飪完成',darkDish:'做出了黑暗料理',recipeLocked:'這是特殊秘方，請先在秘方頁解鎖。',notEnoughGold:'金幣不足。',notEnoughDiamond:'鑽石不足。',alreadyKnown:'已經掌握這道菜。',recipeBought:'秘方買斷成功！',
    firstCharge:'首充禮包',firstChargeDesc:'免費領取 100 鑽石、5 道特殊秘方。',claimFree:'免費領取',claimed:'已領取',member:'會員資格',memberDesc:'免費開通會員：每份菜額外收益 +10，每場戰鬥 2 個藥瓶。會員包含首充禮包。',openFree:'免費開通會員',active:'已開通',diamondRecipe:'鑽石秘方',diamondRecipeDesc:'每道特殊秘方消耗 20 鑽石；首充贈送的 5 道無需再次購買。',
    restaurantOpen:'餐廳營業中',restaurantClosed:'餐廳尚未營業',newCustomer:'迎接顧客',orders:'目前訂單',table:'餐桌',customer:'顧客',orderDish:'點單菜品',waiting:'等待製作',prepared:'待送餐',served:'已結帳',makeOrder:'製作訂單',serveOrder:'送餐結帳',noOrders:'暫無訂單。先開始營業，再迎接顧客。',openFirst:'請先開始營業。',fullOrders:'餐桌已滿，請先處理訂單。',
    hire:'招聘員工',cookRole:'廚師',serverRole:'服務員',buyerRole:'採購員',guardRole:'保安',hireCost:'招聘費用',payWages:'發放工資',assign:'崗位',training:'培訓',staffEmpty:'暫無員工。招聘員工後可安排門店工作。',
    openBranch:'開設分店',branchCost:'建店費用：5,000 金幣',switchBranch:'切換門店',upgradeBranch:'升級門店',branchEmpty:'暫無分店。',mainBranch:'總店',current:'目前',
    startBattle:'劫匪來襲',battleTitle:'劫匪戰鬥',playerHp:'玩家生命',enemyHp:'劫匪生命',attack:'攻擊',heal:'使用藥瓶',retreat:'撤退',bottles:'藥瓶',guards:'助戰保安',battleWin:'防守成功！',battleLose:'防守失敗，金幣被搶。',noBottle:'本場沒有可用藥瓶。',battleHelp:'WASD 移動 · 空白鍵攻擊 · 藥瓶恢復 40 點生命',
    helpPages:['新手入門','採購與烹飪','秘方與圖鑑','餐廳經營','員工與分店','安防與戰鬥'],helpTexts:[
      '新建網頁測試存檔後，你會獲得 888 金幣和基礎食材。先從廚房選擇食材，嘗試組合出第一批菜品。頁面會自動儲存進度。',
      '食材商店提供原工程中的 790 種食材。購買後進入庫存。每次烹飪最多選擇 3 種食材；正確組合會製作對應菜品，未知組合會成為黑暗料理。',
      '已掌握菜譜會出現在圖鑑。普通秘方可按菜品售價的 30 倍買斷。特殊秘方在獨立頁面展示，單道需要 20 鑽石；首充禮包贈送前 5 道。',
      '開始營業後可迎接顧客。顧客會從已掌握菜譜中點餐；先製作訂單，再送餐結帳。會員每份菜額外增加 10 金幣。',
      '員工分為廚師、服務員、採購員和保安。招聘後可在門店安排崗位。分店共享經營資金，但擁有獨立的門店等級和營業收入。',
      '劫匪事件可在餐廳頁面觸發。使用 WASD 移動、空白鍵攻擊；保安會自動助戰。首充每場戰鬥 1 個藥瓶，會員每場 2 個，不疊加。'
    ],
    dataReady:'原始資料已載入',footerText:'獨立瀏覽器遊戲 · 存檔保存在目前瀏覽器',setSpecialty:'設為拿手菜',removeSpecialty:'取消拿手菜',mastered:'已掌握',of:'/',ingredientsTotal:'種食材',specialty:'拿手菜',noResults:'沒有找到符合條件的內容。',
    firstGiftDone:'首充禮包已免費領取！',memberDone:'會員已免費開通！',selectAtLeast:'請至少選擇一種食材。',maxThree:'每次最多選擇 3 種食材。',remove:'移除',discover:'新發現',buyout:'金幣買斷',unlock:'解鎖',unlocked:'已解鎖',locked:'未解鎖',allRecipes:'全部菜譜',knownOnly:'只看已掌握',showAll:'查看全部',
    newBranchDone:'分店開設成功！',upgradeDone:'門店升級成功！',hireDone:'員工招聘成功！',wagePaid:'工資已發放。',customerAdded:'新顧客已入座。',orderCooked:'訂單製作完成。',orderServed:'送餐成功，收入已結算。',
    noGold:'金幣不足，無法完成操作。',invalidData:'遊戲資料載入失敗，請重新整理網頁重試。',saveFailed:'瀏覽器存檔空間不足，請匯出或清理瀏覽器空間。',reset:'重置測試存檔',resetConfirm:'確定清空目前瀏覽器的網頁測試存檔嗎？此操作不可撤銷。',export:'匯出存檔',import:'匯入存檔',
    branchLevel:'門店等級',revenue:'累計收入',staffCount:'員工人數',dailyWage:'本次工資',menuSearch:'搜尋菜譜名稱…',ingredientSearch:'搜尋食材名稱…',specialCount:'特殊秘方',darkCount:'黑暗料理次數',madeCount:'製作次數',select:'選擇',
  },
  en: {
    gameTitle:'Canci Restaurant',gold:'Coins',diamond:'Gems',level:'Level',freeNotice:'Web test mode: membership and first-charge gift are FREE. No real payments.',saved:'Auto-saved',saving:'Saving…',kitchen:'Kitchen',market:'Ingredients',catalog:'Recipe Book',secrets:'Secret Recipes',restaurant:'Restaurant',staff:'Staff',branches:'Branches',shop:'Shop',help:'Help',
    sceneKitchen:'Canci Kitchen',welcome:'Welcome! What shall we cook today?',chefIdle:'Chef is ready',selectedIngredients:'Selected ingredients',noneSelected:'Nothing selected',cookNow:'Cook now',clear:'Clear selection',openRestaurant:'Open restaurant',closeRestaurant:'Close restaurant',
    kitchenSubtitle:'Choose 1–3 ingredients from your stock and cook a dish.',marketSubtitle:'Buy ingredients from the original 790-item collection.',catalogSubtitle:'Browse unlocked recipes or search the full recipe collection.',secretsSubtitle:'Secret recipes are listed separately. Membership and the first-charge gift are free in this test.',restaurantSubtitle:'Welcome guests, prepare orders, serve dishes and earn revenue.',staffSubtitle:'Hire chefs, servers, buyers and guards for your restaurant.',branchesSubtitle:'Open branches and switch between restaurant locations.',shopSubtitle:'No payment gateway is connected. Membership and the first-charge gift are free.',helpSubtitle:'Learn cooking, restaurant management, staff and battle rules.',
    loading:'Loading 790 ingredients and 10,415 recipes…',all:'All',vegetable:'Vegetables',fruit:'Fruit',meat:'Meat',seafood:'Seafood',dairy:'Dairy',grain:'Grains',seasoning:'Seasoning',other:'Other',search:'Search…',buy:'Buy',buy1:'Buy 1',buy5:'Buy 5',buy10:'Buy 10',stock:'Stock',cost:'Cost',price:'Price',ingredients:'Ingredients',recipe:'Recipe',page:'Page',prev:'Previous',next:'Next',
    chooseIngredients:'Choose ingredients',cook:'Cook',knownRecipes:'Known recipes',noStock:'Not enough ingredients. Visit the market first.',noRecipe:'No matching recipe. The ingredients were consumed; this became a failed dish.',newRecipe:'New recipe discovered!',dishDone:'Cooking complete',darkDish:'A dark dish was created',recipeLocked:'This is a secret recipe. Unlock it on the Secret Recipes page first.',notEnoughGold:'Not enough coins.',notEnoughDiamond:'Not enough gems.',alreadyKnown:'You already know this recipe.',recipeBought:'Recipe unlocked!',
    firstCharge:'First-charge gift',firstChargeDesc:'Claim 100 gems and 5 secret recipes for FREE.',claimFree:'Claim FREE',claimed:'Claimed',member:'Membership',memberDesc:'FREE membership: +10 coins per dish and 2 healing bottles per battle. Includes the first-charge gift.',openFree:'Activate FREE',active:'Active',diamondRecipe:'Gem recipes',diamondRecipeDesc:'Each secret recipe costs 20 gems. The first 5 are included in the free gift.',
    restaurantOpen:'Restaurant is open',restaurantClosed:'Restaurant is closed',newCustomer:'Welcome a guest',orders:'Current orders',table:'Table',customer:'Guest',orderDish:'Order',waiting:'Waiting to cook',prepared:'Ready to serve',served:'Settled',makeOrder:'Prepare',serveOrder:'Serve & settle',noOrders:'No orders yet. Open the restaurant and welcome a guest.',openFirst:'Open the restaurant first.',fullOrders:'All tables are occupied. Process existing orders first.',
    hire:'Hire staff',cookRole:'Chef',serverRole:'Server',buyerRole:'Buyer',guardRole:'Guard',hireCost:'Hiring cost',payWages:'Pay wages',assign:'Role',training:'Training',staffEmpty:'No staff yet. Hire employees to run the restaurant.',
    openBranch:'Open a branch',branchCost:'Opening cost: 5,000 coins',switchBranch:'Switch branch',upgradeBranch:'Upgrade branch',branchEmpty:'No branches yet.',mainBranch:'Main branch',current:'Current',
    startBattle:'Robbers incoming',battleTitle:'Robber battle',playerHp:'Player HP',enemyHp:'Robber HP',attack:'Attack',heal:'Use bottle',retreat:'Retreat',bottles:'Bottles',guards:'Guard assists',battleWin:'Defense successful!',battleLose:'Defense failed. Coins were stolen.',noBottle:'No healing bottle available in this battle.',battleHelp:'WASD to move · Space to attack · Bottle restores 40 HP',
    helpPages:['Getting started','Buying & cooking','Recipes & secrets','Restaurant service','Staff & branches','Security & battle'],helpTexts:[
      'A new web-test save starts with 888 coins and basic ingredients. Choose ingredients in the Kitchen and experiment with combinations. Your progress is saved automatically in this browser.',
      'The Market contains all 790 ingredients from the source project. Buy ingredients to add them to stock. Each cooking attempt uses up to 3 ingredients. Unknown combinations become dark dishes.',
      'Known recipes appear in the Recipe Book. Ordinary recipes can be bought for 30 times their base selling price. Secret recipes cost 20 gems; the first 5 are included in the free gift.',
      'Open the restaurant to welcome guests. Guests order dishes from your known recipes. Prepare each order, then serve it to settle payment. Membership adds 10 coins per dish.',
      'Staff roles include chef, server, buyer and guard. Hire staff and assign them to your branch. Branches share funds but track their own level and revenue.',
      'Start a robber event from the Restaurant page. Move with WASD and attack with Space. Guards assist automatically. First-charge players get 1 bottle per battle; members get 2, not 3.'
    ],
    dataReady:'Original game data loaded',footerText:'Standalone browser game · Save is stored in this browser',setSpecialty:'Set as specialty',removeSpecialty:'Remove specialty',mastered:'Known',of:'/',ingredientsTotal:'ingredients',specialty:'Specialties',noResults:'No matching results.',
    firstGiftDone:'First-charge gift claimed for FREE!',memberDone:'Membership activated for FREE!',selectAtLeast:'Choose at least one ingredient.',maxThree:'Choose up to 3 ingredients.',remove:'Remove',discover:'Discovered',buyout:'Buy out',unlock:'Unlock',unlocked:'Unlocked',locked:'Locked',allRecipes:'All recipes',knownOnly:'Known only',showAll:'Show all',
    newBranchDone:'Branch opened!',upgradeDone:'Branch upgraded!',hireDone:'Staff hired!',wagePaid:'Wages paid.',customerAdded:'A new guest is seated.',orderCooked:'Order prepared.',orderServed:'Dish served and payment settled.',
    noGold:'Not enough coins for this action.',invalidData:'Game data failed to load. Refresh and try again.',saveFailed:'Browser storage is full. Export your save or clear browser storage.',reset:'Reset test save',resetConfirm:'Clear this browser test save? This cannot be undone.',export:'Export save',import:'Import save',
    branchLevel:'Branch level',revenue:'Total revenue',staffCount:'Staff',dailyWage:'Wages due',menuSearch:'Search recipes…',ingredientSearch:'Search ingredients…',specialCount:'Secret recipes',darkCount:'Dark dishes',madeCount:'Made',select:'Select',
  }
};
let lang = 'zh';
let state;
let marketPage = 0, catalogPage = 0, marketQuery = '', marketCategory = 'all', catalogQuery = '', catalogAll = false, kitchenQuery = '';
let helpPage = 0;
let selected = [];
let toastTimer = null;
let battle = null;
let chefTimer = null;
const PAGE_SIZE = 18;
const roleInfo = {
  chef:{nameKey:'cookRole',icon:'👨‍🍳',cost:1200,wage:45},
  server:{nameKey:'serverRole',icon:'🧑‍🍽️',cost:800,wage:30},
  buyer:{nameKey:'buyerRole',icon:'🧺',cost:900,wage:28},
  guard:{nameKey:'guardRole',icon:'🛡️',cost:1000,wage:38}
};
const names = ['小林','阿禾','陈师傅','小满','阿杰','周周','林师傅','小夏','阿宁','小唐','小雨','阿诚'];
const ingredientEnglish = {
  '米':'Rice','黄瓜':'Cucumber','鸡蛋':'Egg','番茄':'Tomato','土豆':'Potato','胡萝卜':'Carrot','豆腐':'Tofu','青椒':'Green pepper','蘑菇':'Mushroom','五花肉':'Pork belly','鸡肉':'Chicken','牛肉':'Beef','虾仁':'Shrimp','青菜':'Leafy greens','葱':'Scallion','面条':'Noodles','面粉':'Flour','洋葱':'Onion','茄子':'Eggplant','西兰花':'Broccoli','玉米':'Corn','南瓜':'Pumpkin','白菜':'Chinese cabbage','鱼肉':'Fish','排骨':'Pork ribs','鱿鱼':'Squid','香肠':'Sausage','牛奶':'Milk','奶酪':'Cheese','海带':'Kelp','菠菜':'Spinach','芹菜':'Celery','韭菜':'Chives','生菜':'Lettuce','冬瓜':'Winter melon','丝瓜':'Luffa','苦瓜':'Bitter melon','莲藕':'Lotus root','山药':'Chinese yam','红薯':'Sweet potato','竹笋':'Bamboo shoots','豆角':'Green beans','豌豆':'Peas','毛豆':'Edamame','豆芽':'Bean sprouts','木耳':'Wood ear mushroom','香菇':'Shiitake','金针菇':'Enoki','腐竹':'Bean curd sticks','豆皮':'Tofu skin','鸭肉':'Duck','羊肉':'Lamb','猪肝':'Pork liver','鸡翅':'Chicken wings','鸡腿':'Chicken leg','培根':'Bacon','火腿':'Ham','螃蟹':'Crab','蛤蜊':'Clams','扇贝':'Scallop','鲍鱼':'Abalone','鲈鱼':'Sea bass','三文鱼':'Salmon','紫菜':'Nori','粉丝':'Glass noodles','年糕':'Rice cake','糯米':'Glutinous rice','燕麦':'Oats','面包':'Bread','意大利面':'Pasta','苹果':'Apple','香蕉':'Banana','草莓':'Strawberry','芒果':'Mango','菠萝':'Pineapple','红豆':'Red beans','绿豆':'Mung beans','红枣':'Jujube','蜂蜜':'Honey','芝麻':'Sesame'
};
const tradPairs = '饭飯,店店,厨廚,师師,买買,卖賣,鸡雞,鸭鴨,鱼魚,虾蝦,蟹蟹,黄黃,萝蘿,卜蔔,头頭,发髮,面麵,条條,汤湯,饭飯,锅鍋,烧燒,红紅,绿綠,蓝藍,青青,萝蘿,卜蔔,薯薯,菜菜,葱蔥,姜薑,蒜蒜,盐鹽,酱醬,醋醋,糖糖,馅餡,饺餃,饼餅,饮飲,冻凍,奶奶,浆漿,莲蓮,藕藕,萝蘿,卜蔔,萝蘿,卜蔔,萝蘿,卜蔔,鲜鮮,贝貝,鲍鮑,鲈鱸,鲑鮭,鳟鱒,鲷鯛,鲨鯊,鲸鯨,鱿魷,鱼魚,虾蝦,肠腸,肝肝,脏臟,鸡雞,鸭鴨,猪豬,龙龍,凤鳳,发髮,干乾,后後,里裡,万萬,与與,为為,这這,个個,门門,开開,关關,书書,图圖,鉴鑑,买買,卖賣,价價,钱錢,币幣,钻鑽,员員,工工,营營,业業,时時,间間,还還,过過,进進,线線,数數,层層,级級,奖獎,励勵,药藥,瓶瓶,战戰,斗鬥,击擊,败敗,胜勝,护護,卫衛,务務,帮幫,动動,态態,选選,择擇,项項,续續,储儲,存存,读讀,写寫,页頁,滚滾,动動,当當,前前,总總,区區,厅廳,楼樓,园園,饭飯,馆館,餐餐,桌桌,顾顧,客客,卖賣,价價,单單,员員,币幣,员員,钱錢,额額,营營,业業,开開,启啟,闭閉,锁鎖,钥鑰,匙匙,产產,品品,类類,别別,种種,数數,买買,入入,卖賣,出出,还還,有有,没沒,发發,现現,新新,旧舊,优優,惠惠,复復,制製,时時,间間,这這,里裡,点點,击擊,请請,让讓,给給,从從,进進,出出,当當,然然,为為,什什,么麼,么麼,么麼,线線,条條,圆圓,环環,体體,积積,质質,量量,数數,学學,习習,练練,习習,馆館,厨廚,师師,师師,傅傅,发發,财財,气氣,运運,宝寶,贝貝,开開,业業,门門,厅廳,饮飲,食食,烧燒,烤烤,炸炸,煎煎,炒炒,蒸蒸,煮煮,炖燉,焖燜,拌拌,凉涼,热熱,软軟,硬硬,脆脆,甜甜,咸鹹,酸酸,辣辣,香香,鲜鮮,嫩嫩,脆脆,糯糯,饭飯,团團,汤湯,圆圓,馒饅,头頭,包包,子子,面麵,条條,米米,粉粉,豆豆,腐腐,鱼魚,肉肉,虾蝦,蟹蟹,贝貝,菜菜,果果,蔬蔬,茶茶,酒酒,饮飲,料料,冰冰,淇淇,淋淋';
const tradMap = (() => { const m={}; for(const pair of tradPairs.split(',')){const a=[...pair];if(a.length>=2)m[a[0]]=a[1]} return m; })();
const t = key => (I18N()[key] ?? key);
function I18N(){return UI[lang] || UI.zh;}
function trName(name, id, type='ingredient'){
  if(lang==='tw') return [...name].map(ch=>tradMap[ch]||ch).join('');
  if(lang==='en') return (type==='ingredient' ? ingredientEnglish[name] : null) || `${type==='ingredient'?'Ingredient':'Dish'} #${id} · ${name}`;
  return name;
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function money(v){return Math.round(Number(v)||0).toLocaleString(lang==='en'?'en-US':'zh-CN');}
function keyFor(ids){return [...ids].sort((a,b)=>a-b).join('-');}
function getIngredient(id){return DATA.ingredients[id-1];}
function getRecipe(id){return DATA.recipes[id-1];}
function recipeIngredients(r){return [r[2],r[3],r[4]].filter(x=>x>0);}
function recipeLabel(id){const r=getRecipe(id);return r?trName(r[0],id,'dish'):'';}
function ingredientLabel(id){const r=getIngredient(id);return r?trName(r[0],id,'ingredient'):'';}
function categoryOf(name){
  if(/虾|蟹|鱼|贝|螺|鲍|鱿|海|鳗|鲈|鲑|鳟|鲷|蚝|蛤|扇贝/.test(name))return 'seafood';
  if(/猪|牛|鸡|鸭|羊|肉|肝|排骨|香肠|火腿|培根|翅|腿/.test(name))return 'meat';
  if(/奶|乳|酪|黄油|奶油/.test(name))return 'dairy';
  if(/苹果|香蕉|草莓|芒果|菠萝|果|莓|桃|梨|橙|柠檬|柚|葡萄|樱桃|枣|瓜|椰/.test(name))return 'fruit';
  if(/米|面|粉|麦|燕麦|糯|面包|年糕|饼|豆|淀粉/.test(name))return 'grain';
  if(/椒|葱|姜|蒜|盐|糖|油|醋|酱|香料|胡椒|芝麻|蜂蜜|花椒|八角|桂皮/.test(name))return 'seasoning';
  if(/菜|瓜|薯|萝卜|茄|笋|藕|山药|玉米|蘑菇|菇|木耳|菠菜|芹|白菜|青椒|生菜|豆芽|豌豆|番茄|土豆|胡萝卜/.test(name))return 'vegetable';
  return 'other';
}
function emojiOf(name, category){
  if(category==='seafood')return /蟹/.test(name)?'🦀':/虾/.test(name)?'🦐':/鱼|鲈|鲑|鲷|鳟/.test(name)?'🐟':/贝|螺|蚝/.test(name)?'🦪':'🦑';
  if(category==='meat')return /鸡/.test(name)?'🍗':/牛/.test(name)?'🥩':/猪|排骨/.test(name)?'🥓':/鸭/.test(name)?'🦆':'🍖';
  if(category==='dairy')return /奶/.test(name)?'🥛':'🧀';
  if(category==='fruit')return /草莓|莓/.test(name)?'🍓':/苹果/.test(name)?'🍎':/香蕉/.test(name)?'🍌':/柠檬|橙/.test(name)?'🍋':/葡萄/.test(name)?'🍇':'🍍';
  if(category==='grain')return /面/.test(name)?'🍜':/米|糯/.test(name)?'🍚':/面包/.test(name)?'🍞':'🌾';
  if(category==='seasoning')return /葱|韭/.test(name)?'🌿':/辣|椒/.test(name)?'🌶️':'🧂';
  if(category==='vegetable')return /胡萝卜/.test(name)?'🥕':/番茄/.test(name)?'🍅':/蘑菇|菇/.test(name)?'🍄':/玉米/.test(name)?'🌽':/黄瓜|瓜/.test(name)?'🥒':'🥬';
  return '🍽️';
}
function defaultState(){
  const inventory={}; for(let i=1;i<=18;i++)inventory[i]=6;
  return {version:1,activeTab:'kitchen',gold:888,diamonds:0,level:1,member:false,firstCharge:false,inventory,mastered:[1,2,3,4],made:{},darkDishes:0,specialty:[],staff:[],branches:[{id:1,name:'总店',level:1,revenue:0,orders:0}],activeBranch:1,restaurantOpen:false,orders:[],orderSeq:1,day:1,log:[],totalRevenue:0};
}
function loadState(){
  try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return defaultState();const s=JSON.parse(raw);if(s.version!==1) return defaultState();const d=defaultState();return {...d,...s,inventory:{...d.inventory,...s.inventory},made:{...s.made},mastered:Array.isArray(s.mastered)?s.mastered:d.mastered,staff:Array.isArray(s.staff)?s.staff:[],branches:Array.isArray(s.branches)&&s.branches.length?s.branches:d.branches,orders:Array.isArray(s.orders)?s.orders:[]};}catch(e){return defaultState();}
}
function save(){
  if(!state)return;
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));const badge=$('#saveIndicator');if(badge){badge.textContent=t('saved');badge.style.color='#93b58a';}}catch(e){toast(t('saveFailed'));}
}
function toast(msg){const node=$('#toast');node.textContent=msg;node.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>node.classList.remove('show'),2300);}
function setBubble(msg){$('#sceneBubble').textContent=msg;}
function setChef(mode='idle'){
  const img=$('#chefSprite');if(!window.CANCI_ASSETS)return;
  const map={idle:'chefIdle',cut:'chefCut',stir:'chefStir',serve:'chefServe'};img.src=CANCI_ASSETS[map[mode]||'chefIdle'];img.classList.toggle('cooking',mode==='cut'||mode==='stir');
  clearTimeout(chefTimer);if(mode!=='idle')chefTimer=setTimeout(()=>setChef('idle'),1800);
}
function activeBranch(){return state.branches.find(b=>b.id===state.activeBranch)||state.branches[0];}
function unlockedSet(){return new Set(state.mastered);}
function hasRecipe(id){return state.mastered.includes(id);}
function currentBottleCount(){return state.member?2:(state.firstCharge?1:0);}
function renderHUD(){
  $('#goldValue').textContent=money(state.gold);$('#diamondValue').textContent=money(state.diamonds);$('#levelValue').textContent=state.level;
  $('#masteryCount').textContent=`${t('mastered')} ${state.mastered.length.toLocaleString()} / ${DATA.recipes.length.toLocaleString()}`;
  $('#ingredientCount').textContent=`${DATA.ingredients.length} ${t('ingredientsTotal')}`;
  $('#specialtyCount').textContent=`${t('specialty')} ${state.specialty.length} / 3`;
  $('#sceneLevel').textContent=`Lv.${activeBranch().level} · ${activeBranch().name}`;
  $('#openRestaurantText').textContent=state.restaurantOpen?t('closeRestaurant'):t('openRestaurant');
  $('#saveIndicator').textContent=t('saved');
}
function renderStage(){
  const scene=$('#scene');
  if(window.CANCI_ASSETS)scene.style.backgroundImage=`url("${CANCI_ASSETS.kitchenBg}")`;
  const selectedHtml=selected.length?selected.map(id=>`<span class="stage-chip">${esc(ingredientLabel(id))}</span>`).join(''):`<span class="empty-selection">${esc(t('noneSelected'))}</span>`;
  $('#stageSelection').innerHTML=selectedHtml;
  $('#sceneStatus').innerHTML=`<span class="status-dot"></span><span>${esc(state.restaurantOpen?t('restaurantOpen'):t('chefIdle'))}</span>`;
  if(battle){scene.style.backgroundImage=`url("${CANCI_ASSETS.battleBg}")`;$('#chefSprite').style.display='none';$('#sceneBubble').textContent=t('battleTitle');$('#sceneStatus').style.display='none';$('#sceneTray').style.display='none';}
  else{scene.style.backgroundImage=`url("${CANCI_ASSETS.kitchenBg}")`;$('#chefSprite').style.display='block';$('#sceneStatus').style.display='flex';$('#sceneTray').style.display='block';}
}
function setTab(tab){battle=null;state.activeTab=tab;selected=[];render();}
function renderNav(){ $$('#mainNav .nav-button').forEach(b=>b.classList.toggle('active',b.dataset.tab===state.activeTab)); }
function panelHeader(tab){
  const titles={kitchen:['kitchen','KITCHEN','kitchenSubtitle'],market:['market','MARKET','marketSubtitle'],catalog:['catalog','RECIPE BOOK','catalogSubtitle'],secrets:['secrets','SECRET RECIPES','secretsSubtitle'],restaurant:['restaurant','RESTAURANT','restaurantSubtitle'],staff:['staff','STAFF','staffSubtitle'],branches:['branches','BRANCHES','branchesSubtitle'],shop:['shop','SHOP','shopSubtitle'],help:['help','HELP','helpSubtitle'],battle:['battleTitle','SECURITY','battleHelp']};
  const a=titles[tab]||titles.kitchen;$('#panelTitle').textContent=t(a[0]);$('#panelKicker').textContent=a[1];$('#panelSubtitle').textContent=t(a[2]);$('#panelBadge').textContent=battle?'LIVE':'V15.11';
}
function render(){renderHUD();renderStage();renderNav();const tab=battle?'battle':state.activeTab;panelHeader(tab);const node=$('#panelContent');node.innerHTML=renderPanel(tab);}
function renderPanel(tab){switch(tab){case'kitchen':return renderKitchen();case'market':return renderMarket();case'catalog':return renderCatalog();case'secrets':return renderSecrets();case'restaurant':return renderRestaurant();case'staff':return renderStaff();case'branches':return renderBranches();case'shop':return renderShop();case'help':return renderHelp();case'battle':return renderBattle();default:return renderKitchen();}}
function recipeEmoji(id){const r=getRecipe(id);if(!r)return'🍽️';const namestr=r[0];return /汤|羹/.test(namestr)?'🍲':/饭|炒饭/.test(namestr)?'🍚':/面|粉/.test(namestr)?'🍜':/鱼|虾|蟹|贝/.test(namestr)?'🦐':/肉|排骨/.test(namestr)?'🥘':/饼|包|饺/.test(namestr)?'🥟':'🍱';}
function renderKitchen(){
  const inventoryIds=DATA.ingredients.map((x,i)=>i+1).filter(id=>(state.inventory[id]||0)>0);
  const q=kitchenQuery.trim().toLowerCase();const shown=inventoryIds.filter(id=>!q||ingredientLabel(id).toLowerCase().includes(q)||getIngredient(id)[0].toLowerCase().includes(q)).slice(0,36);
  const slots=[0,1,2].map(i=>{const id=selected[i];return `<div class="selection-slot ${id?'filled':''}">${id?`<span>${emojiOf(getIngredient(id)[0],categoryOf(getIngredient(id)[0]))}</span><b>${esc(ingredientLabel(id))}</b><button class="mini-btn" data-action="remove-selected" data-index="${i}">${esc(t('remove'))}</button>`:`<span>${i+1}</span><span>${esc(t('noneSelected'))}</span>`}</div>`}).join('');
  const picker=shown.map(id=>{const ing=getIngredient(id);const cat=categoryOf(ing[0]);return `<button class="pick-chip ${selected.includes(id)?'selected':''}" data-action="select-ingredient" data-id="${id}" ${selected.length>=3&&!selected.includes(id)?'disabled':''}>${emojiOf(ing[0],cat)} ${esc(ingredientLabel(id))} <small>×${state.inventory[id]||0}</small></button>`}).join('');
  const known=state.mastered.slice(0,8).map(id=>{const r=getRecipe(id);return `<div class="recipe-card"><span class="recipe-emoji">${recipeEmoji(id)}</span><div class="recipe-info"><div class="recipe-name">${esc(recipeLabel(id))}</div><div class="recipe-meta">${esc(recipeIngredients(r).map(ingredientLabel).join(' + '))}</div></div><span class="recipe-price">¥${money(r[1])}</span></div>`}).join('');
  return `<div class="section-row"><b class="section-title">${esc(t('chooseIngredients'))} · ${selected.length}/3</b><span class="muted">${esc(t('stock'))} ${inventoryIds.length} ${t('all')}</span></div><div class="selection-grid">${slots}</div><div class="toolbar-row"><input class="field" data-search="kitchen" placeholder="${esc(t('ingredientSearch'))}" value="${esc(kitchenQuery)}"></div><div class="ingredient-picker">${picker||`<div class="empty-state">${esc(t('noResults'))}</div>`}</div><div class="toolbar-row" style="margin-top:12px"><button class="action-btn" data-action="cook-selected">🔥 ${esc(t('cook'))}</button><button class="soft-btn" data-action="clear-selection">${esc(t('clear'))}</button><button class="soft-btn" data-action="tab-market">${esc(t('market'))}</button></div><div class="cook-result" id="cookResult">${esc(t('kitchenSubtitle'))}</div><div class="section-row" style="margin-top:18px"><b class="section-title">${esc(t('knownRecipes'))}</b><span class="muted">${state.mastered.length.toLocaleString()} / ${DATA.recipes.length.toLocaleString()}</span></div><div class="recipe-list">${known||`<div class="empty-state">${esc(t('noResults'))}</div>`}</div>`;
}
function renderMarket(){
  const cats=['all','vegetable','fruit','meat','seafood','dairy','grain','seasoning','other'];
  let list=DATA.ingredients.map((x,i)=>({id:i+1,x,cat:categoryOf(x[0])}));
  if(marketCategory!=='all')list=list.filter(a=>a.cat===marketCategory);
  const q=marketQuery.trim().toLowerCase();if(q)list=list.filter(a=>a.x[0].toLowerCase().includes(q)||ingredientLabel(a.id).toLowerCase().includes(q));
  const pages=Math.max(1,Math.ceil(list.length/PAGE_SIZE));marketPage=Math.min(marketPage,pages-1);const page=list.slice(marketPage*PAGE_SIZE,(marketPage+1)*PAGE_SIZE);
  const cards=page.map(({id,x,cat})=>`<div class="item-card"><div class="item-emoji">${emojiOf(x[0],cat)}</div><div><div class="item-name" title="${esc(x[0])}">${esc(ingredientLabel(id))}</div><div class="item-meta">${esc(t('cost'))} ¥${money(x[1])} · ${esc(t('stock'))} ${money(state.inventory[id]||0)}</div></div><div class="item-actions"><button class="mini-btn buy" data-action="buy-ingredient" data-id="${id}" data-qty="1">${esc(t('buy1'))}</button><button class="mini-btn" data-action="buy-ingredient" data-id="${id}" data-qty="5">${esc(t('buy5'))}</button><button class="mini-btn" data-action="buy-ingredient" data-id="${id}" data-qty="10">${esc(t('buy10'))}</button></div></div>`).join('');
  return `<div class="section-row"><b class="section-title">${DATA.ingredients.length} ${esc(t('ingredientsTotal'))}</b><span class="muted">${esc(t('stock'))} ${Object.values(state.inventory).reduce((a,b)=>a+(Number(b)||0),0).toLocaleString()}</span></div><div class="toolbar-row"><input class="field" data-search="market" placeholder="${esc(t('ingredientSearch'))}" value="${esc(marketQuery)}"><select class="field small" data-filter="market-category">${cats.map(c=>`<option value="${c}" ${marketCategory===c?'selected':''}>${esc(t(c))}</option>`).join('')}</select></div><div class="card-grid">${cards||`<div class="empty-state">${esc(t('noResults'))}</div>`}</div><div class="pager"><button data-action="market-prev" ${marketPage===0?'disabled':''}>‹ ${esc(t('prev'))}</button><span>${esc(t('page'))} ${marketPage+1} / ${pages} · ${list.length}</span><button data-action="market-next" ${marketPage>=pages-1?'disabled':''}>${esc(t('next'))} ›</button></div>`;
}
function renderCatalog(){
  let list=catalogAll?DATA.recipes.map((r,i)=>i+1):state.mastered.slice();const q=catalogQuery.trim().toLowerCase();if(q)list=list.filter(id=>{const r=getRecipe(id);return r&&(`${r[0]} ${id} ${recipeLabel(id)}`).toLowerCase().includes(q)});
  const pages=Math.max(1,Math.ceil(list.length/PAGE_SIZE));catalogPage=Math.min(catalogPage,pages-1);const page=list.slice(catalogPage*PAGE_SIZE,(catalogPage+1)*PAGE_SIZE);
  const cards=page.map(id=>{const r=getRecipe(id),known=hasRecipe(id),special=DATA.specialSet.has(id);const ings=recipeIngredients(r).map(i=>ingredientLabel(i)).join(' + ');const made=state.made[id]||0;return `<div class="recipe-card"><span class="recipe-emoji">${recipeEmoji(id)}</span><div class="recipe-info"><div class="recipe-name">${esc(recipeLabel(id))} ${special?'✨':''}</div><div class="recipe-meta">#${id} · ${esc(ings)} · ${esc(t('madeCount'))} ${made}</div></div><span class="recipe-price">¥${money(r[1])}</span>${known?`<button class="mini-btn" data-action="set-specialty" data-id="${id}">${esc(state.specialty.includes(id)?t('removeSpecialty'):t('setSpecialty'))}</button>`:`<button class="mini-btn" data-action="buy-recipe" data-id="${id}">${esc(t('buyout'))}</button>`}</div>`}).join('');
  return `<div class="section-row"><b class="section-title">${esc(t('catalog'))}</b><span class="muted">${state.mastered.length.toLocaleString()} / ${DATA.recipes.length.toLocaleString()}</span></div><div class="toolbar-row"><input class="field" data-search="catalog" placeholder="${esc(t('menuSearch'))}" value="${esc(catalogQuery)}"><button class="soft-btn" data-action="toggle-catalog">${catalogAll?esc(t('knownOnly')):esc(t('showAll'))}</button></div><div class="recipe-list">${cards||`<div class="empty-state">${esc(t('noResults'))}</div>`}</div><div class="pager"><button data-action="catalog-prev" ${catalogPage===0?'disabled':''}>‹ ${esc(t('prev'))}</button><span>${esc(t('page'))} ${catalogPage+1} / ${pages}</span><button data-action="catalog-next" ${catalogPage>=pages-1?'disabled':''}>${esc(t('next'))} ›</button></div>`;
}
function renderSecrets(){
  const cards=DATA.special.map(id=>{const r=getRecipe(id);const unlocked=hasRecipe(id);const gift=state.firstCharge&&state.specialGift?.includes(id);return `<div class="recipe-card"><span class="recipe-emoji">✨</span><div class="recipe-info"><div class="recipe-name">${esc(recipeLabel(id))}</div><div class="recipe-meta">#${id} · ${esc(recipeIngredients(r).map(ingredientLabel).join(' + '))} · ${esc(t('price'))} ¥${money(r[1])}</div></div>${unlocked?`<span class="status-pill ready">${esc(t('unlocked'))}</span>`:`<button class="mini-btn buy" data-action="buy-special" data-id="${id}">${esc(t('unlock'))} · 20💎</button>`}</div>`}).join('');
  return `<div class="section-row"><b class="section-title">${esc(t('specialCount'))}</b><span class="muted">${DATA.special.length} ${esc(t('all'))} · ${DATA.special.filter(hasRecipe).length} ${esc(t('unlocked'))}</span></div><div class="member-banner"><b>✨ ${esc(t('firstCharge'))}</b><p>${esc(t('firstChargeDesc'))}</p></div><div class="recipe-list">${cards}</div>`;
}
function renderRestaurant(){
  const orders=state.orders.filter(o=>o.branch===state.activeBranch).slice(-12).reverse();
  const cards=orders.map(o=>{const r=getRecipe(o.recipe);return `<div class="order-card"><div><div class="order-title">${esc(t('table'))} ${o.table} · ${esc(o.customer)}</div><div class="order-sub">${esc(recipeLabel(o.recipe))} · ¥${money(o.price)} · <span class="status-pill ${o.status==='prepared'?'ready':''}">${esc(t(o.status==='new'?'waiting':o.status==='prepared'?'prepared':'served'))}</span></div></div><div class="order-actions">${o.status==='new'?`<button class="mini-btn buy" data-action="cook-order" data-id="${o.id}">${esc(t('makeOrder'))}</button>`:o.status==='prepared'?`<button class="mini-btn buy" data-action="serve-order" data-id="${o.id}">${esc(t('serveOrder'))}</button>`:`<span class="muted">✓</span>`}</div></div>`}).join('');
  const open=state.restaurantOpen;
  return `<div class="stats-grid"><div class="stat-box"><b>${open?'●':'○'}</b><span>${esc(open?t('restaurantOpen'):t('restaurantClosed'))}</span></div><div class="stat-box"><b>${state.orders.filter(o=>o.branch===state.activeBranch&&o.status!=='served').length}</b><span>${esc(t('orders'))}</span></div><div class="stat-box"><b>¥${money(activeBranch().revenue)}</b><span>${esc(t('revenue'))}</span></div></div><div class="toolbar-row"><button class="action-btn" data-action="toggle-restaurant">${esc(open?t('closeRestaurant'):t('openRestaurant'))}</button><button class="soft-btn" data-action="add-customer">👤 ${esc(t('newCustomer'))}</button><button class="danger-btn" data-action="start-battle">⚔️ ${esc(t('startBattle'))}</button></div><div class="section-row"><b class="section-title">${esc(t('orders'))}</b><span class="muted">${orders.length} / 6</span></div><div class="recipe-list">${cards||`<div class="empty-state">${esc(t('noOrders'))}</div>`}</div>`;
}
function renderStaff(){
  const cards=state.staff.filter(s=>s.branch===state.activeBranch).map(s=>{const info=roleInfo[s.role];return `<div class="staff-card"><span class="staff-icon">${info.icon}</span><div class="staff-info"><div class="staff-name">${esc(s.name)} · ${esc(t(info.nameKey))}</div><div class="staff-meta">Lv.${s.level} · XP ${s.xp} · ${esc(t('dailyWage'))} ¥${info.wage}</div></div><button class="mini-btn" data-action="train-staff" data-id="${s.id}">${esc(t('training'))}</button></div>`}).join('');
  const roles=Object.entries(roleInfo).map(([role,info])=>`<button class="mini-btn buy" data-action="hire-staff" data-role="${role}">${info.icon} ${esc(t(info.nameKey))} · ¥${money(info.cost)}</button>`).join('');
  const guards=state.staff.filter(s=>s.branch===state.activeBranch&&s.role==='guard').length;
  return `<div class="stats-grid"><div class="stat-box"><b>${state.staff.filter(s=>s.branch===state.activeBranch).length}</b><span>${esc(t('staffCount'))}</span></div><div class="stat-box"><b>${guards}</b><span>${esc(t('guards'))}</span></div><div class="stat-box"><b>¥${money(state.staff.filter(s=>s.branch===state.activeBranch).reduce((a,s)=>a+roleInfo[s.role].wage,0))}</b><span>${esc(t('dailyWage'))}</span></div></div><div class="section-row"><b class="section-title">${esc(t('hire'))}</b></div><div class="toolbar-row">${roles}</div><div class="section-row"><b class="section-title">${esc(t('staff'))}</b><button class="soft-btn" data-action="pay-wages">${esc(t('payWages'))}</button></div><div class="recipe-list">${cards||`<div class="empty-state">${esc(t('staffEmpty'))}</div>`}</div>`;
}
function renderBranches(){
  const cards=state.branches.map(b=>`<div class="branch-card"><span class="staff-icon">🏮</span><div class="staff-info"><div class="staff-name">${esc(b.name)} ${b.id===state.activeBranch?`<span class="status-pill ready">${esc(t('current'))}</span>`:''}</div><div class="staff-meta">${esc(t('branchLevel'))} ${b.level} · ${esc(t('revenue'))} ¥${money(b.revenue)} · ${b.orders} ${esc(t('orders'))}</div></div><div class="order-actions"><button class="mini-btn" data-action="switch-branch" data-id="${b.id}">${esc(t('switchBranch'))}</button><button class="mini-btn buy" data-action="upgrade-branch" data-id="${b.id}">${esc(t('upgradeBranch'))}</button></div></div>`).join('');
  return `<div class="member-banner"><b>${esc(t('branchCost'))}</b><p>${esc(t('branchesSubtitle'))}</p></div><div class="toolbar-row"><button class="action-btn" data-action="open-branch">＋ ${esc(t('openBranch'))}</button></div><div class="recipe-list">${cards}</div>`;
}
function renderShop(){
  return `<div class="shop-grid"><div class="shop-card"><span class="free-label">FREE · TEST</span><h3>🎁 ${esc(t('firstCharge'))}</h3><p>${esc(t('firstChargeDesc'))}</p><button class="action-btn" data-action="claim-first" ${state.firstCharge?'disabled':''}>${esc(state.firstCharge?t('claimed'):t('claimFree'))}</button></div><div class="shop-card"><span class="free-label">FREE · TEST</span><h3>👑 ${esc(t('member'))}</h3><p>${esc(t('memberDesc'))}</p><button class="action-btn" data-action="open-member" ${state.member?'disabled':''}>${esc(state.member?t('active'):t('openFree'))}</button></div></div><div class="member-banner" style="margin-top:12px"><b>💎 ${esc(t('diamondRecipe'))}</b><p>${esc(t('diamondRecipeDesc'))}</p><p>Current gems: <strong>${money(state.diamonds)}</strong></p><button class="soft-btn" data-action="tab-secrets">${esc(t('secrets'))}</button></div><div class="toolbar-row"><button class="soft-btn" data-action="export-save">⇩ ${esc(t('export'))}</button><label class="soft-btn" style="display:inline-flex;align-items:center;gap:7px;cursor:pointer">⇧ ${esc(t('import'))}<input type="file" id="importSave" accept="application/json" hidden></label><button class="danger-btn" data-action="reset-save">${esc(t('reset'))}</button></div>`;
}
function renderHelp(){
  const pages=t('helpPages'),texts=t('helpTexts');return `<div class="section-row"><b class="section-title">${esc(pages[helpPage])}</b><span class="muted">${helpPage+1} / ${pages.length}</span></div><div class="help-content"><h3>${esc(pages[helpPage])}</h3><p>${esc(texts[helpPage])}</p><ul><li>${esc(t('freeNotice'))}</li><li>${esc(t('footerText'))}</li></ul></div><div class="pager"><button data-action="help-prev" ${helpPage===0?'disabled':''}>‹ ${esc(t('prev'))}</button><span>${helpPage+1} / ${pages.length}</span><button data-action="help-next" ${helpPage===pages.length-1?'disabled':''}>${esc(t('next'))} ›</button></div>`;
}
function renderBattle(){
  if(!battle)return'';const p=window.CANCI_ASSETS;
  const guards=state.staff.filter(s=>s.branch===state.activeBranch&&s.role==='guard').length;
  return `<div class="section-row"><b class="section-title">⚔️ ${esc(t('battleTitle'))}</b><span class="status-pill">${esc(t('bottles'))} ${battle.bottles}</span></div><div class="battle-scene" style="background-image:url('${p.battleBg}')"><img class="battle-unit player" style="left:${battle.playerX}%" src="${p.battlePlayer}" alt="player"><img class="battle-unit enemy" src="${p.battleEnemy}" alt="robber"></div><div class="battle-bars"><div><b>${esc(t('playerHp'))} · ${battle.playerHp}/100</b><div class="bar-wrap"><div class="bar-fill" style="width:${battle.playerHp}%"></div></div></div><div><b>${esc(t('enemyHp'))} · ${battle.enemyHp}/${battle.enemyMax}</b><div class="bar-wrap"><div class="bar-fill enemy" style="width:${battle.enemyHp/battle.enemyMax*100}%"></div></div></div></div><p class="muted">${esc(t('guards'))}: ${guards} · ${esc(t('battleHelp'))}</p><div class="battle-controls"><button class="action-btn" data-action="battle-attack">⚔️ ${esc(t('attack'))}</button><button class="soft-btn" data-action="battle-heal" ${battle.bottles<=0?'disabled':''}>🧪 ${esc(t('heal'))}</button><button class="danger-btn" data-action="battle-retreat">${esc(t('retreat'))}</button></div><div class="cook-result">${esc(battle.message||t('battleHelp'))}</div>`;
}
function renderAfterAction(){renderHUD();renderStage();const tab=battle?'battle':state.activeTab;panelHeader(tab);$('#panelContent').innerHTML=renderPanel(tab);renderNav();save();}
function buyIngredient(id,qty){const ing=getIngredient(id);if(!ing)return;const cost=ing[1]*qty;if(state.gold<cost){toast(t('noGold'));return;}state.gold-=cost;state.inventory[id]=(state.inventory[id]||0)+qty;setBubble(`${ingredientLabel(id)} ×${qty} · -¥${money(cost)}`);toast(`${t('buy')} ${ingredientLabel(id)} ×${qty}`);renderAfterAction();}
function addSelected(id){if(selected.length>=3){toast(t('maxThree'));return;}if((state.inventory[id]||0)<=selected.filter(x=>x===id).length){toast(t('noStock'));return;}selected.push(id);renderAfterAction();}
function cookSelected(){
  if(!selected.length){toast(t('selectAtLeast'));return;}
  const counts={};selected.forEach(id=>counts[id]=(counts[id]||0)+1);for(const [id,n] of Object.entries(counts)){if((state.inventory[id]||0)<n){toast(t('noStock'));return;}}
  const key=keyFor(selected);const id=DATA.recipeByKey.get(key);const cost=selected.reduce((a,n)=>a+getIngredient(n)[1],0);
  for(const [n,c] of Object.entries(counts))state.inventory[n]-=c;
  if(!id){state.darkDishes++;state.gold=Math.max(0,state.gold);setBubble(t('darkDish'));setChef('cut');selected=[];toast(t('noRecipe'));renderAfterAction();return;}
  if(DATA.specialSet.has(id)&&!hasRecipe(id)){for(const [n,c] of Object.entries(counts))state.inventory[n]+=c;toast(t('recipeLocked'));return;}
  const r=getRecipe(id);const isNew=!hasRecipe(id);if(isNew){state.mastered.push(id);state.mastered.sort((a,b)=>a-b);}
  const made=(state.made[id]||0)+1;state.made[id]=made;
  const multiplier=made>=10?(state.specialty.includes(id)?3:2):1;
  const levelBonus=activeBranch().level>=10?100:0;const income=Math.max(1,Math.round(r[1]*multiplier+levelBonus+(state.member?10:0)));
  state.gold+=income;state.totalRevenue+=income;activeBranch().revenue+=income;
  selected=[];setChef('stir');setBubble(`${recipeLabel(id)} · +¥${money(income)}`);toast(isNew?`${t('newRecipe')} ${recipeLabel(id)}`:`${t('dishDone')} · ${recipeLabel(id)} +¥${money(income)}`);renderAfterAction();
}
function buyRecipe(id){const r=getRecipe(id);if(!r||hasRecipe(id))return;if(DATA.specialSet.has(id)){buySpecial(id);return;}const cost=r[1]*30;if(state.gold<cost){toast(t('noGold'));return;}state.gold-=cost;state.mastered.push(id);state.mastered.sort((a,b)=>a-b);toast(`${t('recipeBought')} ${recipeLabel(id)}`);renderAfterAction();}
function toggleSpecialty(id){if(!hasRecipe(id))return;const i=state.specialty.indexOf(id);if(i>=0)state.specialty.splice(i,1);else{if(state.specialty.length>=3)state.specialty.shift();state.specialty.push(id);}toast(t(state.specialty.includes(id)?'setSpecialty':'removeSpecialty'));renderAfterAction();}
function buySpecial(id){if(hasRecipe(id))return;const cost=20;if(state.diamonds<cost){toast(t('notEnoughDiamond'));return;}state.diamonds-=cost;state.mastered.push(id);state.mastered.sort((a,b)=>a-b);toast(`${t('recipeBought')} ${recipeLabel(id)}`);renderAfterAction();}
function grantFirstCharge(){if(state.firstCharge)return;state.firstCharge=true;state.diamonds+=100;const gift=DATA.special.slice(0,5);state.specialGift=gift;gift.forEach(id=>{if(!state.mastered.includes(id))state.mastered.push(id)});state.mastered.sort((a,b)=>a-b);toast(t('firstGiftDone'));renderAfterAction();}
function openMember(){if(state.member)return;state.member=true;if(!state.firstCharge)grantFirstCharge();else{toast(t('memberDone'));renderAfterAction();}state.member=true;save();}
function toggleRestaurant(){state.restaurantOpen=!state.restaurantOpen;setBubble(t(state.restaurantOpen?'restaurantOpen':'restaurantClosed'));toast(t(state.restaurantOpen?'restaurantOpen':'restaurantClosed'));renderAfterAction();}
function addCustomer(){if(!state.restaurantOpen){toast(t('openFirst'));return;}const open=state.orders.filter(o=>o.branch===state.activeBranch&&o.status!=='served');if(open.length>=6){toast(t('fullOrders'));return;}const known=state.mastered.filter(id=>!DATA.specialSet.has(id));if(!known.length){toast(t('noResults'));return;}const recipe=known[Math.floor(Math.random()*known.length)];const b=activeBranch();const order={id:state.orderSeq++,branch:b.id,table:open.length+1,customer:names[Math.floor(Math.random()*names.length)],recipe,status:'new',price:getRecipe(recipe)[1]+(state.member?10:0),created:Date.now()};state.orders.push(order);b.orders++;toast(t('customerAdded'));renderAfterAction();}
function orderIngredientsAvailable(recipeId){const r=getRecipe(recipeId);const counts={};recipeIngredients(r).forEach(id=>counts[id]=(counts[id]||0)+1);return Object.entries(counts).every(([id,n])=>(state.inventory[id]||0)>=n);}
function cookOrder(id){const o=state.orders.find(x=>x.id===id);if(!o||o.status!=='new')return;if(!orderIngredientsAvailable(o.recipe)){toast(t('noStock'));return;}recipeIngredients(getRecipe(o.recipe)).forEach(id=>state.inventory[id]--);o.status='prepared';state.made[o.recipe]=(state.made[o.recipe]||0)+1;setChef('stir');toast(t('orderCooked'));renderAfterAction();}
function serveOrder(id){const o=state.orders.find(x=>x.id===id);if(!o||o.status!=='prepared')return;o.status='served';const tip=Math.floor(Math.random()*8);const income=o.price+tip;state.gold+=income;state.totalRevenue+=income;const b=state.branches.find(x=>x.id===o.branch);if(b)b.revenue+=income;setChef('serve');setBubble(`${o.customer} · +¥${money(income)}`);toast(`${t('orderServed')} +¥${money(income)}`);renderAfterAction();}
function hireStaff(role){const info=roleInfo[role];if(!info)return;if(state.gold<info.cost){toast(t('noGold'));return;}if(state.staff.filter(s=>s.branch===state.activeBranch).length>=30){toast('本店员工已满30名。');return;}state.gold-=info.cost;const id=Date.now()+Math.floor(Math.random()*1000);state.staff.push({id,name:names[Math.floor(Math.random()*names.length)],role,level:1,xp:0,branch:state.activeBranch});toast(t('hireDone'));renderAfterAction();}
function trainStaff(id){const s=state.staff.find(x=>x.id===id);if(!s)return;const cost=500*s.level;if(state.gold<cost){toast(t('noGold'));return;}state.gold-=cost;s.xp+=5;if(s.xp>=10){s.level++;s.xp-=10;}toast(`${t('training')} · ${s.name} Lv.${s.level}`);renderAfterAction();}
function payWages(){const workers=state.staff.filter(s=>s.branch===state.activeBranch);const total=workers.reduce((a,s)=>a+roleInfo[s.role].wage,0);if(!total){toast(t('wagePaid'));return;}if(state.gold<total){toast(t('noGold'));return;}state.gold-=total;toast(t('wagePaid'));renderAfterAction();}
function openBranch(){if(state.gold<5000){toast(t('noGold'));return;}if(state.branches.length>=5){toast('分店数量已达到测试上限。');return;}state.gold-=5000;const id=Math.max(...state.branches.map(b=>b.id))+1;state.branches.push({id,name:`分店${id-1}`,level:1,revenue:0,orders:0});state.activeBranch=id;toast(t('newBranchDone'));renderAfterAction();}
function upgradeBranch(id){const b=state.branches.find(x=>x.id===id);if(!b)return;const cost=b.level*2000;if(state.gold<cost){toast(t('noGold'));return;}if(b.level>=10){toast('已达到最高等级。');return;}state.gold-=cost;b.level++;if(b.id===state.activeBranch)state.level=b.level;toast(t('upgradeDone'));renderAfterAction();}
function switchBranch(id){if(!state.branches.some(b=>b.id===id))return;state.activeBranch=id;state.level=activeBranch().level;renderAfterAction();}
function startBattle(){battle={playerHp:100,enemyHp:100,enemyMax:100,bottles:currentBottleCount(),message:t('battleHelp'),playerX:20,enemyX:80,done:false};state.activeTab='restaurant';renderAfterAction();}
function battleAttack(){if(!battle||battle.done)return;const guards=state.staff.filter(s=>s.branch===state.activeBranch&&s.role==='guard').length;const dmg=18+Math.floor(Math.random()*9)+guards*5;battle.enemyHp=Math.max(0,battle.enemyHp-dmg);if(battle.enemyHp<=0){battle.done=true;const reward=100+Math.floor(Math.random()*201);state.gold+=reward;state.totalRevenue+=reward;activeBranch().revenue+=reward;battle.message=`${t('battleWin')} +¥${money(reward)}`;toast(battle.message);renderAfterAction();return;}const enemyDamage=Math.max(4,14+Math.floor(Math.random()*9)-guards*2);battle.playerHp=Math.max(0,battle.playerHp-enemyDamage);if(battle.playerHp<=0){battle.done=true;const loss=Math.min(state.gold,Math.floor(state.gold*.1));state.gold-=loss;battle.message=`${t('battleLose')} -¥${money(loss)}`;toast(battle.message);}else battle.message=`-${dmg} HP · -${enemyDamage} HP`;renderAfterAction();}
function battleHeal(){if(!battle||battle.done)return;if(battle.bottles<=0){toast(t('noBottle'));return;}battle.bottles--;battle.playerHp=Math.min(100,battle.playerHp+40);battle.message=`+40 HP · ${t('bottles')} ${battle.bottles}`;renderAfterAction();}
function battleRetreat(){battle=null;renderAfterAction();}
function exportSave(){const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='CanciRestaurant_Web_Save.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
function resetSave(){if(!confirm(t('resetConfirm')))return;localStorage.removeItem(SAVE_KEY);state=defaultState();selected=[];battle=null;render();toast(t('saved'));}
function importSave(file){const reader=new FileReader();reader.onload=()=>{try{const s=JSON.parse(reader.result);if(s.version!==1||!Array.isArray(s.mastered)||!s.inventory)throw new Error('invalid');state={...defaultState(),...s};save();render();toast(t('saved'));}catch(e){toast(t('invalidData'));}};reader.readAsText(file);}
function handleAction(btn){const a=btn.dataset.action;const id=Number(btn.dataset.id);switch(a){
 case 'cook-selected':cookSelected();break;case 'clear-selection':selected=[];renderAfterAction();break;case 'select-ingredient':addSelected(id);break;case 'remove-selected':selected.splice(Number(btn.dataset.index),1);renderAfterAction();break;
 case 'buy-ingredient':buyIngredient(id,Number(btn.dataset.qty));break;case 'buy-recipe':buyRecipe(id);break;case 'buy-special':buySpecial(id);break;case 'set-specialty':toggleSpecialty(id);break;case 'claim-first':grantFirstCharge();break;case 'open-member':openMember();break;
 case 'toggle-restaurant':toggleRestaurant();break;case 'add-customer':addCustomer();break;case 'cook-order':cookOrder(id);break;case 'serve-order':serveOrder(id);break;case 'start-battle':startBattle();break;
 case 'hire-staff':hireStaff(btn.dataset.role);break;case 'train-staff':trainStaff(id);break;case 'pay-wages':payWages();break;case 'open-branch':openBranch();break;case 'upgrade-branch':upgradeBranch(id);break;case 'switch-branch':switchBranch(id);break;
 case 'market-prev':marketPage=Math.max(0,marketPage-1);renderAfterAction();break;case 'market-next':marketPage++;renderAfterAction();break;case 'catalog-prev':catalogPage=Math.max(0,catalogPage-1);renderAfterAction();break;case 'catalog-next':catalogPage++;renderAfterAction();break;case 'toggle-catalog':catalogAll=!catalogAll;catalogPage=0;renderAfterAction();break;
 case 'tab-market':setTab('market');break;case 'tab-secrets':setTab('secrets');break;case 'help-prev':helpPage=Math.max(0,helpPage-1);renderAfterAction();break;case 'help-next':helpPage=Math.min(t('helpPages').length-1,helpPage+1);renderAfterAction();break;
 case 'battle-attack':battleAttack();break;case 'battle-heal':battleHeal();break;case 'battle-retreat':battleRetreat();break;case 'export-save':exportSave();break;case 'reset-save':resetSave();break;
 }}
function bindEvents(){
  $('#mainNav').addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)setTab(b.dataset.tab);});
  $('#panelContent').addEventListener('click',e=>{const b=e.target.closest('[data-action]');if(b&&!b.disabled)handleAction(b);});
  $('#panelContent').addEventListener('input',e=>{const typ=e.target.dataset.search;if(!typ)return;const val=e.target.value;const pos=e.target.selectionStart;if(typ==='market'){marketQuery=val;marketPage=0;}else if(typ==='catalog'){catalogQuery=val;catalogPage=0;}else if(typ==='kitchen'){kitchenQuery=val;}renderAfterAction();const f=$(`[data-search="${typ}"]`);if(f){f.focus();f.setSelectionRange(pos,pos);}});
  $('#panelContent').addEventListener('change',e=>{if(e.target.dataset.filter==='market-category'){marketCategory=e.target.value;marketPage=0;renderAfterAction();}if(e.target.id==='importSave'&&e.target.files[0])importSave(e.target.files[0]);});
  $('#languageButton').addEventListener('click',()=>{lang=lang==='zh'?'tw':lang==='tw'?'en':'zh';document.documentElement.lang=lang==='zh'?'zh-CN':lang==='tw'?'zh-TW':'en';applyStaticI18n();render();});
  document.addEventListener('keydown',e=>{if(!battle||battle.done)return;const k=e.key.toLowerCase();if(['w','a','s','d',' '].includes(k)){e.preventDefault();if(k===' ')battleAttack();else{if(k==='a')battle.playerX=Math.max(5,battle.playerX-5);if(k==='d')battle.playerX=Math.min(45,battle.playerX+5);if(k==='w'||k==='s')battle.message=t('battleHelp');}}});
  $('#scene').addEventListener('click',()=>{if(battle&&!battle.done)battleAttack();else if(state.activeTab==='kitchen')setBubble(t('kitchenSubtitle'));});
}
function applyStaticI18n(){document.querySelectorAll('[data-i18n]').forEach(n=>{const k=n.dataset.i18n;if(UI[lang][k])n.textContent=UI[lang][k];});$('#languageButton').textContent=lang==='zh'?'简':lang==='tw'?'繁':'EN';}
async function loadData(){
  const urls=['./data/ingredients.json','./data/special.json',...Array.from({length:6},(_,i)=>`./data/recipes-${i+1}.json`)];
  const res=await Promise.all(urls.map(u=>fetch(u,{cache:'force-cache'}).then(r=>{if(!r.ok)throw new Error('Missing '+u);return r.json();})));
  DATA.ingredients=res[0].map(x=>[String(x[0]),Number(x[1])]);DATA.special=res[1].map(Number);DATA.specialSet=new Set(DATA.special);DATA.recipes=res.slice(2).flat().map(x=>[String(x[0]),Number(x[1]),Number(x[2]),Number(x[3]),Number(x[4])]);
  DATA.recipes.forEach((r,i)=>{const ids=recipeIngredients(r);const key=keyFor(ids);if(!DATA.recipeByKey.has(key))DATA.recipeByKey.set(key,i+1);});
  if(DATA.ingredients.length!==790||DATA.recipes.length!==10415||DATA.special.length!==15)throw new Error('Source data count mismatch');
}
function autoStaffTick(){
  if(!state||!state.restaurantOpen||battle)return;
  const cooks=state.staff.filter(s=>s.branch===state.activeBranch&&s.role==='chef');const servers=state.staff.filter(s=>s.branch===state.activeBranch&&s.role==='server');if(!cooks.length||!servers.length)return;
  const next=state.orders.find(o=>o.branch===state.activeBranch&&o.status==='new');if(next&&orderIngredientsAvailable(next.recipe)){recipeIngredients(getRecipe(next.recipe)).forEach(id=>state.inventory[id]--);next.status='prepared';state.made[next.recipe]=(state.made[next.recipe]||0)+1;}
  const ready=state.orders.find(o=>o.branch===state.activeBranch&&o.status==='prepared');if(ready){ready.status='served';const income=ready.price+5;state.gold+=income;state.totalRevenue+=income;activeBranch().revenue+=income;}
  renderAfterAction();
}
async function init(){
  bindEvents();applyStaticI18n();
  try{await loadData();state=loadState();if(!state.mastered?.length)state.mastered=[1,2,3,4];
    $('#dataStatus').textContent=`DATA OK · ${DATA.ingredients.length} INGREDIENTS · ${DATA.recipes.length} RECIPES`;
    $('#scene').style.backgroundImage=`url("${CANCI_ASSETS.kitchenBg}")`;setChef('idle');setBubble(t('welcome'));render();
    setInterval(autoStaffTick,12000);setInterval(save,20000);
  }catch(e){console.error(e);$('#dataStatus').textContent='DATA ERROR';$('#panelContent').innerHTML=`<div class="empty-state">${esc(t('invalidData'))}<br><small>${esc(e.message||'')}</small></div>`;}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();