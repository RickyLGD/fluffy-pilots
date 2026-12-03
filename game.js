var GAME_DATA = {"settings":{"WIDTH":800,"HEIGHT":600,"INK":[52,32,20],"CREAM":[255,241,208],"SAND":[247,214,158],"RED":[226,52,52],"DARK_RED":[158,28,44],"SUN":[255,200,62],"LEAF":[72,138,66],"FOREST":[38,96,58],"SHADOW":[52,32,20,120],"WEB_SCORE_KEY":"flight_friends_best_score","WEB_PROGRESS_KEY":"flight_friends_pets","bird_x":150,"bird_radius":20,"head_height":48,"PET_GAPS":[20,40,70,100,110,120,140,160,190,220,260,300,340,380,420,460],"pet_pace_reference":30,"pet_pace_range":[0.6,1.5],"pet_pace_weight":0.3,"pets_per_run_limit":1,"album_page_size":8,"owner_bonus_size":1,"starter_gift_size":2,"head_sway_speed":2,"head_sway_angle":8,"plane_tilt_per_speed":1.5,"gravity":0.25,"jump_strength":-5,"maximum_fall_speed":5,"hold_start_frames":8,"hold_thrust":0.5,"hold_climb_speed":4,"hold_puff_every":5,"beginner_best_score":3,"beginner_bounce":1.2,"results_tap_guard":500,"death_duration":900,"shake_duration":0.55,"shake_strength":18,"pipe_width":80,"starting_pipe_gap":280,"minimum_pipe_gap":160,"gap_reduction_per_point":0.5,"starting_pipe_speed":5.5,"maximum_pipe_speed":8,"speed_increase_per_point":0.01,"starting_shift_margin":0.45,"maximum_shift_margin":0.7,"shift_margin_increase_per_point":0.001,"pipe_spacing":300,"points_per_theme":30,"WEATHERS":["rain","snow","fog","petals","storm","leaves","meteors","dandelions","osmanthus"],"WEATHER_THEMES":{"dandelions":[0],"osmanthus":[0,1],"snow":[2],"leaves":[0,1],"meteors":[2]},"LIGHTNING_POINTS":[[560,0],[532,52],[553,52],[518,116],[531,71],[510,71],[544,0]],"weather_gap":[20,30],"weather_lasts":15,"weather_fade_frames":60,"theme_fade_frames":90,"fewest_obstacles_between_animals":1,"most_obstacles_between_animals":3,"hanging_animal_chance":0.35,"creature_scale":3,"creature_hide_distance":70,"GROUND_CREATURES":["fox","rabbit","hedgehog","frog","squirrel","duckling","raccoon","badger","tortoise","capybara","red_panda","mole"],"HANGING_CREATURES":["bat","sloth","monkey","opossum","hanging_parrot"],"sky_body_center":[600,170],"step_milliseconds":16.666666666666668,"step_tolerance":2,"maximum_steps_per_frame":6,"steady_frame_tolerance":1.2,"SPRITE_COLORS":{"K":[52,32,20],"O":[240,138,52],"o":[204,98,38],"W":[255,244,222],"B":[28,18,18],"P":[244,150,160],"L":[232,226,214],"G":[172,166,158],"T":[214,170,118],"t":[150,100,62],"D":[96,62,42],"Y":[255,214,80],"y":[245,146,50],"E":[116,194,88],"e":[72,144,72],"V":[128,102,168],"v":[88,70,126],"R":[226,72,72],"S":[92,158,204],"s":[250,196,76],"M":[214,132,70],"m":[150,84,42],"A":[214,222,232],"a":[140,152,170],"U":[184,160,220],"h":[255,255,255],"j":[214,214,214],"g":[164,222,116],"c":[176,226,246]},"BOOM_LETTERS":[["#####.","##..##","##..##","#####.","##..##","##..##","#####."],[".####.","##..##","##..##","##..##","##..##","##..##",".####."],[".####.","##..##","##..##","##..##","##..##","##..##",".####."],["##...##","###.###","#######","##.#.##","##...##","##...##","##...##"],["##","##","##","##","##","..","##"]],"CROWN_PIXELS":["#..#..#","##.#.##","#######","#######"],"RAIN_LAYERS":[{"count":64,"blocks":3,"fall":3.2,"drift":0.65,"tail":[66,96,126],"head":[66,96,126],"opacity":90},{"count":38,"blocks":4,"fall":5.1,"drift":1.05,"tail":[78,112,145],"head":[78,112,145],"opacity":135},{"count":16,"blocks":7,"fall":7.4,"drift":1.5,"tail":[94,132,168],"head":[94,132,168],"opacity":165}],"RAIN_BLOCK":[1,2],"SPLASH_COLOR":[214,232,252],"SPLASH_SHAPES":[[[-2,-2],[2,-2]],[[-4,-5],[-2,-2],[2,-2],[4,-5]],[[-6,-4],[6,-4]]],"splash_frames":12,"SNOW_FALL_SPEEDS":[1.8,2.6,3.4],"SNOW_DRIFT":0.0,"SNOW_SWAY":8,"SNOW_SWAY_FRAMES":95,"WEATHER_FRAMES":{"snow":[[0,0,19,19],[21,0,16,16],[39,0,19,19],[60,0,29,29],[91,0,24,24],[117,0,29,29],[148,0,19,19],[169,0,16,16],[187,0,19,19],[208,0,29,29],[239,0,24,24],[265,0,29,29],[296,0,19,19],[317,0,16,16],[335,0,19,19],[356,0,29,29],[387,0,24,24],[413,0,29,29]],"maple":[[444,0,22,23],[468,0,16,21],[486,0,8,19],[496,0,7,21],[0,31,11,23],[13,31,16,21],[31,31,17,19],[50,31,20,21],[72,31,39,41],[113,31,28,38],[143,31,15,33],[160,31,12,38],[174,31,20,41],[196,31,28,38],[226,31,30,33],[258,31,34,38],[294,31,22,23],[318,31,16,21],[336,31,8,19],[346,31,7,21],[355,31,11,23],[368,31,16,21],[386,31,17,19],[405,31,20,21],[427,31,39,41],[468,31,28,38],[0,74,15,33],[17,74,12,38],[31,74,20,41],[53,74,28,38],[83,74,30,33],[115,74,34,38],[151,74,22,23],[175,74,16,21],[193,74,8,19],[203,74,7,21],[212,74,11,23],[225,74,16,21],[243,74,17,19],[262,74,20,21],[284,74,39,41],[325,74,28,38],[355,74,15,33],[372,74,12,38],[386,74,20,41],[408,74,28,38],[438,74,30,33],[470,74,34,38]],"dandelions":[[0,117,16,18],[18,117,14,16],[34,117,14,16],[50,117,16,18],[68,117,22,24],[92,117,18,22],[112,117,18,22],[132,117,22,24],[156,117,28,32],[186,117,24,28],[212,117,26,28],[240,117,28,32]],"osmanthus":[[270,117,7,7],[279,117,9,9],[290,117,9,9],[301,117,8,8],[311,117,14,14],[327,117,18,18],[347,117,19,19],[368,117,17,17]]},"coin_chance":0.5,"coin_radius":18,"coin_pop_frames":30,"COIN_SPIN":[0,1,2,1],"MEDALS":[[20,"铜牌","bronze_medal"],[60,"银牌","silver_medal"],[100,"金牌","gold_medal"]],"CRASH_ICONS":{"again":["....ooooo.......","..ooowwwo.......",".oowwwwwo.oooo..",".owwwoooooowwoo.","oowwoo..oowwwwoo","owwoo...owwwwwwo","owwo....ooowwooo","owwo......owwo..","owwoo....oowwo..","oowwoo..oowwoo..",".osssoooossso...",".oossssssssoo...","..ooossssooo....","....oooooo......"],"friends":["....ooooooooo....","...owwwwwwwwwo...",".ooowwwwwwwwwooo.","obbbowwwwwwwobbbo","obbbbwwwwwwwbbbbo","obbbbwowwwowbbbbo","obbbbwowwwowbbbbo","obbbdpwwwwwpdbbbo","obbdowwooowwodbbo",".oo.owwwowwwo.oo.","....owwwpwwwo....",".....owwpwwo.....","......ooooo......"]},"CRASH_ICON_COLORS":{"o":[52,32,20],"w":[255,250,236],"s":[206,222,196],"b":[176,104,56],"d":[132,72,38],"p":[240,120,130]},"CRASH_KEYS":{"again":"R","friends":"Esc"},"crash_icon_scale":2,"CRASH_BUTTON_COLORS":{"again":[[255,200,62],[255,224,140],[214,156,30],[52,32,20]],"friends":[[247,214,158],[255,236,196],[222,180,120],[52,32,20]]},"KEY_SIDE":[214,180,130],"PARK_WINDOW_SKY":[196,228,236],"PARK_WINDOW_GRASS":[132,190,96],"PARK_WINDOW_GRASS_DARK":[104,160,76],"PARK_WINDOW_POSES":["happy","sit","walk"],"park_window_pets_left":86,"park_window_gap":8,"park_plate_bob_frames":24,"STARTER_FURNITURE":["cat_tree","box","ball"],"FIXED_PLACES":{"treehouse":[0.186,456],"chime":[0.136,556],"pool":[0.314,568],"swing":[0.407,468],"seesaw":[0.535,572],"slide":[0.624,464],"hammock":[0.849,572],"doghouse":[0.86,464],"box":[0.151,460],"cat_tree":[0.279,456],"fireplace":[0.5,456],"sofa_big":[0.756,460],"teaser":[0.911,488],"rug":[0.5,568],"feeding":[0.151,592],"ball":[0.178,512],"bubble_machine":[0.756,580]},"FEEDING_BOARD_ROWS":34,"FREE_FURNITURE":["feeding","rug","cat_bowl","water_bowl","food_bowl"],"RETIRED_FURNITURE_SWAPS":{"sofa":"sofa_big"},"park_bowl_back":484,"FIRST_STARTER_FURNITURE":["rug","dog_bed","cushion","lamp","food_bowl","cat_bowl","ball","plant","crib","water_bowl","cat_tree"],"FURNITURE":[{"id":"feeding","name":"喂食板","name_en":"Feeding board","price":0,"place":[52,572],"seats":[],"free":true,"flat":true},{"id":"rug","name":"地毯","name_en":"Rug","price":0,"place":[400,568],"seats":[],"flat":true,"free":true},{"id":"cat_bowl","name":"猫食盆","name_en":"Cat bowl","price":0,"place":[52,484],"seats":[],"bowl":true,"cats_only":true,"free":true,"board":11},{"id":"water_bowl","name":"水碗","name_en":"Water bowl","price":0,"place":[52,524],"seats":[],"bowl":true,"drink":true,"free":true,"board":21},{"id":"food_bowl","name":"狗食盆","name_en":"Dog bowl","price":0,"place":[52,564],"seats":[],"bowl":true,"dogs_only":true,"free":true,"board":31},{"id":"ball","name":"小皮球","name_en":"Ball","price":35,"place":[300,540],"seats":[],"toy":true,"dogs_only":true},{"id":"box","name":"纸箱","name_en":"Box","price":75,"place":[472,532],"seats":[[13,17]],"front":7,"seat_actions":["sit","sit","sit","lie"],"stay":{"sit":[180,360],"lie":[300,480]},"stay_chance":0.2},{"id":"teaser","name":"逗猫棒","name_en":"Cat teaser","price":90,"place":[756,588],"seats":[],"toy":true,"spot":[4,28],"tip":[0,18,11,12],"cats_only":true,"motion":"batted","reach":46},{"id":"bubble_machine","name":"泡泡机","name_en":"Bubble machine","price":240,"place":[560,576],"seats":[],"motion":"fan","bubbles":true},{"id":"sofa_big","name":"大沙发","name_en":"Big sofa","price":260,"place":[612,458],"seats":[[15,14],[33,14]],"front":15,"seat_actions":["sit","lie","lie"],"stay":{"sit":[240,420],"lie":[420,660]},"stay_chance":0.3,"no_bounce":true},{"id":"cat_tree","name":"猫爬架","name_en":"Cat tree","price":320,"place":[112,452],"seats":[[25,35],[8,21],[21,7]],"climb":[14,51],"cats_only":true,"seat_actions":["sit","sit","lie"],"no_bounce":true,"stay":{"sit":[240,420],"lie":[360,540],"play":[240,420]},"stay_chance":0.45},{"id":"fireplace","name":"壁炉","name_en":"Fireplace","price":380,"place":[400,456],"seats":[],"motion":"fire"},{"id":"chime","name":"风铃","name_en":"Wind chime","price":75,"room":1,"place":[56,588],"seats":[],"toy":true,"spot":[7,32],"tip":[0,22,13,13],"cats_only":true,"motion":"batted","doing":"doing_bat_chime"},{"id":"doghouse","name":"大狗屋","name_en":"Dog house","price":180,"room":1,"place":[692,484],"seats":[[24,43]],"front":true,"dogs_only":true,"seat_actions":["lie"],"stay":{"lie":[420,720]},"stay_chance":0.3,"no_bounce":true,"faces":[false],"solid":true},{"id":"swing","name":"秋千","name_en":"Swing","price":220,"room":1,"place":[328,496],"seats":[[15,30]],"seat_shift":[[[0,0]],[[3,-1]],[[0,0]],[[-3,-1]]],"motion":"swing","seat_actions":["sit"],"stay":{"sit":[360,600]},"stay_chance":0.3,"no_bounce":true,"weight":2,"doing":"doing_swing"},{"id":"pool","name":"小水池","name_en":"Paddling pool","price":260,"room":1,"place":[432,580],"seats":[[24,14]],"front":true,"flat":true,"solid":true,"back_foot":true,"swim":5,"dogs_only":true,"motion":"ripple","splash":true,"weight":2,"seat_actions":["swim","swim","sit"],"stay":{"swim":[300,480],"sit":[180,300]},"stay_chance":0.25,"no_bounce":true,"doing":"doing_pool"},{"id":"seesaw","name":"跷跷板","name_en":"Seesaw","price":300,"room":1,"place":[216,584],"seats":[[5,7],[46,7]],"seat_shift":[[[0,0],[0,0]],[[0,3],[0,-3]],[[0,-3],[0,3]]],"motion":"seesaw","pair":true,"seat_actions":["sit"],"stay":{"sit":[240,420]},"stay_chance":0.5,"no_bounce":true,"doing":"doing_seesaw"},{"id":"slide","name":"滑梯","name_en":"Slide","price":350,"room":1,"place":[500,476],"seats":[[8,5]],"climb":[6,22],"quick":true,"chute":[[16,5],[43,32]],"slide_end":[46,38],"weight":5,"seat_actions":["sit"],"stay":{"sit":[40,90]},"stay_chance":0,"no_bounce":true},{"id":"hammock","name":"双人吊床","name_en":"Hammock","price":400,"room":1,"place":[652,584],"seats":[[18,17],[41,17]],"seat_shift":[[[0,0],[0,0]],[[1,0],[1,0]],[[0,0],[0,0]],[[-1,0],[-1,0]]],"motion":"sway","pair":true,"front":true,"bend":true,"faces":[true,false],"seat_actions":["lie"],"stay":{"lie":[360,600]},"stay_chance":0.35,"no_bounce":true,"doing":"doing_hammock"},{"id":"treehouse","name":"大树屋","name_en":"Treehouse","price":500,"room":1,"place":[148,456],"seats":[[42,58],[40,44]],"climb":[26,76],"cats_only":true,"seat_actions":["sit","sit","lie"],"no_bounce":true,"stay":{"sit":[240,420],"lie":[360,540]},"stay_chance":0.45}],"park_scale":4,"park_floor":[70,730,486,584],"park_walk_speed":0.6,"park_seat_chance":0.6,"park_hop_frames":30,"park_message_frames":150,"park_climb_frames":20,"park_climb_pause":28,"park_climb_arc":26,"park_tree_pause":[70,150],"park_tree_jump_frames":28,"park_toy_chance":0.65,"park_run_speed":1.8,"park_ball_roll_frames":50,"park_meal_gap":[2400,4200],"park_eat_rhythm":[18,10],"park_drag_start":6,"park_fall_speed":10,"park_drop_reach":40,"park_shop_per_page":7,"park_nap_chance":{"dog":0.11,"cat":0.17},"park_dog_rest":{"sit":[90,180],"lie":[180,300]},"park_cat_rest":{"sit":[120,240],"lie":[240,420]},"park_circle_size":[50,24],"park_circle_speed":0.045,"park_sniff_gap":34,"park_chase_speed":1.5,"park_wall_bottom":448,"park_spin_chance":0.08,"park_play_chance":0.78,"park_play_gap":44,"park_action_frames":{"sit":[240,480],"lie":[360,700],"spin":[90,140],"play":[180,260],"ready":[1500,1500],"eat":[240,360],"bat":[300,480],"sniff":[120,200],"circle":[240,360],"proud":[90,150],"landed":[45,45],"held":[60,60],"beg":[600,900]},"park_cell_width":64,"park_cell_height":60,"park_ground":56,"PET_EATING_MOUTHS":{"shuaige":[41,48],"erbao":[41,48],"sherry":[41,50],"jiuyue":[41,48],"jiaoquan":[41,48],"duoli":[41,48],"celina":[42,48],"guaiguai":[41,49],"xunshan":[42,49],"xiaobuding":[40,43],"keli":[43,43],"wooly":[41,51],"morris":[41,51],"magnum":[40,43],"buding":[43,49],"haishen":[40,50],"zaizai":[42,48],"heimi":[41,50],"sansan":[40,50],"migao":[40,50],"ruyi":[40,50]},"PARK_PET_INFO":[{"kind":"dog","breed":"贵宾犬","breed_en":"Poodle","box":[6,3,52,54],"jump_offset":6},{"kind":"dog","breed":"雪纳瑞犬","breed_en":"Schnauzer","box":[6,3,52,54],"jump_offset":6},{"kind":"dog","breed":"贵宾犬","breed_en":"Poodle","box":[6,3,53,54],"jump_offset":6},{"kind":"dog","breed":"法国斗牛犬","breed_en":"French Bulldog","box":[7,3,51,54],"jump_offset":6},{"kind":"dog","breed":"贵宾犬","breed_en":"Poodle","box":[6,3,53,54],"jump_offset":6},{"kind":"dog","breed":"腊肠犬","breed_en":"Dachshund","box":[4,3,56,54],"jump_offset":6},{"kind":"dog","breed":"卷毛比熊犬","breed_en":"Bichon Frise","box":[6,3,53,54],"jump_offset":6},{"kind":"cat","breed":"暹罗猫","breed_en":"Siamese cat","box":[6,3,53,54],"jump_offset":6},{"kind":"dog","breed":"拉布拉多寻回猎犬","breed_en":"Labrador Retriever","box":[5,3,54,54],"jump_offset":7},{"kind":"dog","breed":"图利亚尔棉花犬","breed_en":"Coton de Tulear","box":[6,3,52,54],"jump_offset":6},{"kind":"cat","breed":"布偶猫","breed_en":"Ragdoll","box":[5,3,54,54],"jump_offset":6},{"kind":"cat","breed":"苏格兰折耳猫","breed_en":"Scottish Fold","box":[4,3,56,54],"jump_offset":6},{"kind":"dog","breed":"比格犬","breed_en":"Beagle","box":[4,3,56,54],"jump_offset":6},{"kind":"dog","breed":"雪纳瑞犬","breed_en":"Schnauzer","box":[6,3,52,54],"jump_offset":6},{"kind":"dog","breed":"哈瓦那犬","breed_en":"Havanese","box":[6,3,52,54],"jump_offset":6},{"kind":"dog","breed":"拉布拉多寻回猎犬","breed_en":"Labrador Retriever","box":[5,3,54,54],"jump_offset":7},{"kind":"cat","breed":"美国短毛猫","breed_en":"American Shorthair","box":[6,3,53,54],"jump_offset":6},{"kind":"cat","breed":"英国短毛猫","breed_en":"British Shorthair","box":[6,3,53,54],"jump_offset":6},{"kind":"cat","breed":"英国短毛猫","breed_en":"British Shorthair","box":[6,3,53,54],"jump_offset":6},{"kind":"dog","breed":"边境牧羊犬","breed_en":"Border Collie","box":[3,4,57,53],"jump_offset":7}],"ANIMAL_POSES":["walk0","walk1","sit0","sit1","lie0","lie1","play0","play1","happy0","happy1","held0","held1","bat0","bat1","hurt0","hurt1","eat0","eat1","slide0","slide1"],"park_pet_scale":2,"park_most_pets":4,"park_choices_per_page":8,"OUTFIT_REFUNDS":{"1":{"tee":0,"hoodie":80,"overalls":120,"dress":160,"pajamas":220,"pilot":300},"2":{"workwear":0,"white_dress":120,"suit":200,"hoodie":80,"jersey":100,"onesie":150,"jk":180,"leather":250}},"GARDEN":1,"garden_price":600,"ghost_alpha":72,"ghost_edge_alpha":210,"ghost_dash":3,"ghost_gap":2,"ghost_wait":20,"park_slide_frames":45,"park_slide_jump":[30,52],"park_swim_frames":300,"park_shake_frames":[80,80],"park_head_reach":13,"park_neck_cells":6,"LYING_EYES":{"shuaige":[42,45],"erbao":[40,43],"sherry":[35,41],"jiuyue":[40,43],"jiaoquan":[44,43],"duoli":[40,43],"celina":[43,46],"guaiguai":[40,43],"xunshan":[43,44],"xiaobuding":[39,40],"keli":[42,40],"wooly":[40,46],"morris":[40,46],"magnum":[39,40],"buding":[43,44],"haishen":[39,44],"zaizai":[43,44],"heimi":[35,41],"sansan":[39,44],"migao":[39,44],"ruyi":[39,44]},"park_block_margin":48,"park_slide_shift":[-8,12],"HAMMOCK_ENDS":[8,51],"POOL_FRONT":8,"park_seesaw_beat":50,"park_pair_chance":0.85,"FEED_ITEMS":[{"id":"food_bag","name":"粮袋","name_en":"Food bag","price":0,"icon":"food_bag","bowls":true},{"id":"jerky","name":"肉干","name_en":"Jerky","price":5,"icon":"jerky","dogs_only":true},{"id":"fish_snack","name":"小鱼干","name_en":"Fish snack","price":5,"icon":"fish","cats_only":true}],"park_pour_frames":60,"park_queue_start":112,"park_queue_gap":88,"park_queue_gather_frames":600,"park_treat_frames":90,"park_feed_reach":24,"TEXTS":{"title":["飞行搭档","Fluffy Pilots"],"switch_language":["English","中文"],"score":["得分","Score"],"best_short":["最高 {n}","Best {n}"],"all_medals":["集齐！","All done!"],"medal_left":["还差{n}","{n} left"],"medal_first":["首次获得{medal}！","First {medal}!"],"medal_got":["获得{medal}！","{medal}!"],"medal_points":["{n} 分达成","Reached {n} points"],"bronze_medal":["铜牌","Bronze"],"silver_medal":["银牌","Silver"],"gold_medal":["金牌","Gold"],"friend_left":["新伙伴还差{n}","New friend in {n}"],"friend_run_done":["本局已获伙伴","Friend found!"],"friend_here":["就在前面！","Just ahead!"],"friend_next":["再飞 {n} 根柱子遇见新伙伴","{n} more pillars to a new friend"],"friend_next_here":["下一根柱子就有新伙伴！","A new friend is just ahead!"],"keep_tapping":["按住空格往上飞，松开就下落！","Hold Space to climb, let go to drop!"],"keep_tapping_mouse":["按住空格或鼠标往上飞，松开就下落！","Hold Space or the mouse to climb, let go to drop!"],"keep_tapping_touch":["按住屏幕往上飞，松开就下落！","Hold to climb, let go to drop!"],"next_medal":["再 {n} 分拿{medal}","{n} more for {medal}"],"next_best":["再 {n} 分破纪录","{n} more to beat your best"],"locked_1":["飞行中","Meet them"],"locked_2":["可遇到","in flight"],"album":["宠物图鉴","Pet Album"],"album_done":["全部集齐！","All found!"],"album_hint":["已收集 {n} / {total}，点击已解锁的宠物就能换它出战","Found {n} / {total} · click an unlocked pet to fly with it"],"previous":["上一页","Back"],"next":["下一页","Next"],"page":["第 {n} / {total} 页","Page {n} / {total}"],"album_back":["返回选角 · 按 Esc","Back · Esc"],"choose_title":["选择你的飞行搭档","Pick your flight friend"],"choose_hint":["点击角色或按 1～8 选择","Click or press 1-8"],"pet_line":["{name}  ·  最高分：{best}  ·  宠物币：{coins}","{name}  ·  Best: {best}  ·  Coins: {coins}"],"welcome":["欢迎登机，{name}！按空格键马上起飞","Welcome aboard, {name}! Press Space to fly"],"thanks_owner":["谢谢你把{name}带上飞机！","Thanks for bringing {name} aboard!"],"how_to":["操控飞机，穿过土块，接上柱子上的“？？？”新伙伴！","Fly through the gaps and pick up the ??? friends on the pillars!"],"start":["开始游戏 · 按空格键","Start · Space"],"upload":["上传我的宠物！","Add my pet!"],"no_save":["最高分仅在本次运行中保留","Best score is kept for this run only"],"new_one":["新伙伴登机！","A new friend is aboard!"],"new_many":["本局解锁 {n} 位新伙伴！","{n} new friends this run!"],"swapped_one":["已换上{name}","Now flying with {name}"],"swapped_many":["已换上{name}，按 C 换下一只","Flying with {name} · C for the next one"],"press_c_one":["按 C 换它出战","Press C to fly with it"],"press_c_many":["按 C 挑一只出战","Press C to pick one"],"again_button":["再来一次","Fly again"],"friends_button":["返回选角","Friends"],"esc_back":["Esc：结束本局","Esc: end this run"],"link_owner":["谢谢你，{name}的主人！","Thank you, {name}'s owner!"],"link_new":["获得新伙伴！","A new friend!"],"contributor":["你是第 {n} 位送宠物登机的主人","You are owner number {n} to bring a pet aboard"],"crown":["奖励：{name}的卡片戴上专属皇冠","Reward: {name}'s card wears a crown"],"bonus":["奖励：额外解锁 {names}","Reward: also unlocked {names}"],"joined":["{name}已加入你的图鉴，马上带它起飞吧","{name} joined your album. Take it flying!"],"want_aboard":["你家宠物也想登机？","Want your own pet aboard?"],"upload_hint":["在选角页点“上传我的宠物！”，还有主人奖励","Click Add my pet! on the first page for an owner reward"],"accept":["收下 · 按空格键","Got it · Space"],"paused":["暂停一下","Paused"],"score_line":["得分：{n}","Score: {n}"],"resume":["按 P 继续飞行","Press P to keep flying"],"resume_touch":["点一下继续飞行","Tap to keep flying"],"back_quit":["Esc：结束本局  |  关闭窗口退出","Esc: end this run  |  close the window to quit"],"crashed":["差一点！","Nice try!"],"run_ended":["本局结束","Run over"],"end_run_button":["结束本局","End run"],"record_note":["  新纪录！","  New best!"],"run_line":["本局 {score}{medal}  ·  最高 {best}  ·  宠物币 +{coins}{record}","This run {score}{medal}  ·  Best {best}  ·  Coins +{coins}{record}"],"run_score":["本局得分：{n}","This run: {n}"],"best_score":["最高分：{n}","Best: {n}"],"board_title":["全服前三","Top 3"],"board_loading":["加载中...","Loading..."],"board_empty":["还没人上榜","No scores yet"],"board_offline":["排行榜连不上","Board offline"],"board_you":["（你）"," (you)"],"board_made":["你进前三了！","You made top 3!"],"board_name_hint":["输入昵称","Your name"],"board_ok":["上榜","Save"],"board_sent":["已上榜！","You're on it!"],"board_points":["{n} 分","{n} pts"],"board_open":["虚位以待","Open spot"],"board_hint":["打进前三就能留名","Beat #3 to join"],"new_best":["刷新个人纪录！","New personal best!"],"run_coins":["本局宠物币 +{n}  ·  共 {total}","Coins this run +{n}  ·  Total {total}"],"names_joiner":["、",", "],"back_touch":["返回","Back"],"start_touch":["开始游戏 · 点这里","Start · Tap here"],"choose_hint_touch":["点一下角色就能选它","Tap a friend to pick it"],"no_save_web":["最高分仅在本次打开时保留","Best score is kept for this visit only"],"first_line":["和真实的宠物一起飞！柱子上还有 {n} 位新伙伴等你来接","Fly with real pets! {n} more friends are waiting on the pillars"],"first_start":["按空格或点击起飞","Space or click to fly"],"first_start_touch":["点一下，起飞！","Tap to fly!"],"first_hint":["飞行时按空格或点击鼠标，让飞机上升","Press Space or click to rise. Avoid the pillars"],"first_hint_touch":["每点一下屏幕，飞机往上飞一点，别撞到土块","Each tap lifts the plane. Don't hit the pillars"],"load_failed":["加载失败，请刷新页面再试","Loading failed. Please refresh the page"],"old_browser":["这个浏览器太旧了，请换用新版 Chrome、Edge 或 Safari","This browser is too old. Please use a new Chrome, Edge or Safari"],"park_invite":["来玩呀！","Come in!"],"park_invite_new":["新家开张！","New home!"],"park_invite_found":["{name}搬进来啦！","{name} moved in!"],"park_invite_shop":["能买新家具啦！","New furniture!"],"park_welcome":["欢迎回家！这些家具送给你","Welcome home! This furniture is a gift"],"park_enter":["进入乐园 ▶","Enter park ▶"],"park":["宠物乐园","Pet Park"],"back_esc":["返回 · Esc","Back · Esc"],"shop":["家具商店","Shop"],"pet_wardrobe":["宠物衣橱","Pet wardrobe"],"pet_store_hint":["点击未拥有的服饰购买，已拥有的点击穿脱","Buy once for all pets; click owned items to wear or remove"],"pet_remove_all":["全部脱下","Remove all"],"pet_buy":["购买 {n} 币","Buy: {n} coins"],"pet_wear":["点击穿戴","Wear"],"pet_wearing":["已穿 · 可脱下","Worn · remove"],"pets_button":["选宠物","Pets"],"coins_short":["还差 {count} 个宠物币，去飞一局吧！","{count} more coins needed. Go fly!"],"bought":["买到了{name}！","Bought: {name}!"],"ghost_confirm":["{name} {price} 币，再点一次买下","{name}: {price} coins. Click again to buy"],"ghost_short":["{name} {price} 币，还差 {count} 币","{name}: {price} coins, {count} more needed"],"placed":["{name}放好啦！","{name} is in place!"],"room_full":["小屋最多住 {count} 只，先点掉一只吧","The room fits {count}. Send one out first"],"doing_seat":["在{place}上休息","Resting on the {place}"],"doing_bubbles":["在追泡泡","Chasing bubbles"],"doing_seat_nap":["在{place}上打盹","Napping on the {place}"],"doing_climb":["在爬{place}","Climbing the {place}"],"doing_jump":["在跳上{place}","Jumping onto the {place}"],"doing_inside":["窝在{place}里","Snug in the {place}"],"doing_seat_play":["在{place}上玩","Playing on the {place}"],"doing_chase":["追着{friend}跑","Chasing {friend}"],"doing_flee":["被{friend}追着跑","Running from {friend}"],"doing_sniff":["和{friend}互相闻闻","Sniffing {friend} hello"],"doing_circle":["和{friend}转圈跑","Running circles with {friend}"],"doing_eat":["在吃饭","Eating"],"doing_go_eat":["去吃东西","Off for a snack"],"doing_queue":["排队等开饭","Waiting in line for dinner"],"doing_beg":["在碗边等开饭","Waiting by the bowl"],"doing_treat":["吃到零食，好开心","Loving the treat"],"feed_button":["喂食","Feed"],"feed_title":["喂食","Feed"],"feed_free":["免费","Free"],"feed_done_today":["已喂","Fed"],"feed_tip":["拖到食盆或宠物身上","Drag to a bowl or pet"],"feed_tip_daily":["每个食盆每天一顿免费粮","Free kibble once a day"],"feed_drag_hint":["拖到食盆上倒粮 · Esc 放回","Drop on a bowl to pour · Esc to put back"],"treat_drag_hint":["拖到宠物身上喂它 · Esc 放回","Drop on a pet to feed it · Esc to put back"],"feed_no_bowl":["先去家具商店买个食盆吧","Buy a food bowl in the shop first"],"feed_miss_bowl":["把粮袋拖到食盆上松开","Let go over a food bowl"],"feed_bowl_full":["今天已经喂过啦，明天再来","Already fed today. Come back tomorrow"],"feed_poured":["开饭啦！","Dinner time!"],"feed_miss_pet":["把零食拖到宠物身上松开","Let go over a pet"],"feed_wrong":["{name}闻了闻，不爱吃这个","{name} sniffs it. Not a fan"],"feed_treat_done":["{name}吃得好开心！","{name} loves it!"],"home_hungry":["宠物饿了，进屋喂饭","Pets are hungry!"],"doing_drink":["在喝水","Having a drink"],"doing_bat":["在玩逗猫棒","Batting the teaser"],"doing_ball":["在追球","Chasing the ball"],"doing_proud":["玩得好开心","Happy after a game"],"doing_held":["被拎起来啦","Being carried"],"doing_landed":["抖抖毛","Shaking it off"],"pet_drag_hint":["松开鼠标，把它放到别处","Let go to put it down"],"doing_meet":["去找{friend}","Going to {friend}"],"doing_walk":["到处溜达","Strolling around"],"doing_sit":["坐着发呆","Sitting and dreaming"],"doing_lie":["睡午觉","Taking a nap"],"doing_spin":["转圈追尾巴","Chasing its tail"],"doing_play":["和{friend}打闹","Playing with {friend}"],"doing_ready":["等{friend}","Waiting for {friend}"],"breed_line":["品种：{breed}","Breed: {breed}"],"founder":["创始伙伴","Founding friend"],"submitted":["投稿伙伴","Shared by an owner"],"doing_line":["正在：{doing}","Now: {doing}"],"hoodie_on":["免费试穿黄色卫衣","Try the yellow hoodie (free)"],"hoodie_off":["脱下卫衣","Take the hoodie off"],"like":["点赞","Like"],"liked":["已点赞","Liked"],"like_count":["{count}个人\n觉得它很可爱！","{count} people think\nit's adorable!"],"tap_to_hop":["点它会跳一下哦","Click it to hop"],"move":["拖动","Move"],"owned_tag":["已拥有","Owned"],"choose_pets":["选宠物","Pick pets"],"in_room":["屋里 {count} / {most} 只，点卡片换","In the room: {count} / {most}"],"stored":["{name}已收回仓库，可在家具商店取出","{name} stored; retrieve it from the shop"],"retrieve":["取出","Place"],"storage_bin":["收回仓库","Store"],"drag_hint":["拖动摆放 · 拖到垃圾桶松开可收回仓库","Drag to place; release over the bin to store"],"park_hint_empty":["去家具商店，用宠物币给小屋添家具","Visit the shop and spend pet coins on furniture"],"park_hint":["点宠物看介绍 · 宠物可以拖","Click a pet · drag pets around"],"park_hint_ghosts":["点宠物看介绍 · 点虚线家具可以买","Click a pet · click dashed furniture to buy"],"garden":["后院花园","Backyard Garden"],"to_garden":["去花园","Garden"],"to_living":["回客厅","Inside"],"garden_confirm":["再点一次箭头，花 {price} 币买下后院花园","Click the arrow again: {price} coins for the garden"],"garden_short":["还差 {count} 个宠物币才能买下花园","{count} more coins to buy the garden"],"garden_bought":["后院花园开放啦！去家具商店添大玩具吧","The garden is open! Get toys in the shop"],"in_garden":["花园里 {count} / {most} 只，点卡片换","In the garden: {count} / {most}"],"tag_garden":["在花园","Garden"],"tag_living":["在客厅","Inside"],"moved_room":["{name}搬过来啦","{name} moved here"],"garden_hint_empty":["去家具商店，给花园添大玩具","Visit the shop for big garden toys"],"doing_slide":["在滑滑梯，呜——","Whee, down the slide!"],"doing_swing":["在荡秋千","On the swing"],"doing_seesaw":["在玩跷跷板","On the seesaw"],"doing_pool":["在水池里玩水","Splashing in the pool"],"doing_hammock":["在吊床上晃悠","Swaying in the hammock"],"doing_bat_chime":["在拍风铃","Batting the wind chime"],"quiz_button":["足迹","Tracks"],"quiz_title":["足迹侦探","Track Detective"],"quiz_ask":["第 {n}/{total} 题：这是谁的脚印？","{n}/{total}: Whose footprint is this?"],"quiz_keys":["点一个答案，或按 1~3","Click an answer or press 1-3"],"quiz_keys_touch":["点一个答案","Tap an answer"],"quiz_next_touch":["下一题","Next"],"quiz_results_touch":["看成绩","Results"],"quiz_right":["答对了！","You got it!"],"quiz_wrong":["差一点！","So close!"],"quiz_it_was":["这是{name}的脚印","Answer: {name}"],"did_you_know":["你知道吗？","Did you know?"],"quiz_next":["下一题 · 空格","Next · Space"],"quiz_results":["看成绩 · 空格","Results · Space"],"quiz_score":["答对 {right} / {total} 题！","{right} / {total} right!"],"quiz_coins":["获得 {n} 个宠物币","You earned {n} pet coins"],"quiz_perfect":["全部答对！获得 {n} 个宠物币","All right! You earned {n} pet coins"],"quiz_again":["再玩一次","Play again"],"catch_button":["接零食","Snacks"],"catch_title":["零食接接乐","Snack Catch"],"catch_pick":["选一位小伙伴来接零食","Pick a friend to catch the snacks"],"catch_good":["能吃：","Yummy:"],"catch_bad_food":["不能吃：","Never:"],"catch_hint":["好零食 +10 分，撑满40秒每20分换1爪印币","Good snacks +10; survive 40s to earn 1 paw coin per 20 points"],"catch_count":["积分 {n}","Score {n}"],"catch_bad":["{name}有毒！","{name} is bad!"],"catch_time_up":["时间到！","Time's up!"],"catch_no_hearts":["爱心用完了","Out of hearts"],"catch_result":["本轮积分：{n}","Round score: {n}"],"catch_reward":["积分奖励：+{n} 爪印币","Score reward: +{n} paw coins"],"catch_tip":["巧克力、葡萄、洋葱对猫狗有毒，千万别喂！","Chocolate, grapes and onions are poisonous to cats and dogs. Never feed them!"],"catch_change":["换一位","Change pet"]},"LANGUAGES":["zh","en"],"TRACK_ANIMALS":[{"id":"dog","name":"狗","name_en":"Dog","fact":"狗的鼻纹和人的指纹一样，每只狗都不一样！","fact_en":"A dog's nose print is one of a kind, just like your fingerprint!"},{"id":"cat","name":"猫","name_en":"Cat","fact":"猫走路时会把爪子收起来，所以脚印里看不到爪痕。","fact_en":"Cats tuck their claws in when they walk, so their prints show no claw marks."},{"id":"bear","name":"熊","name_en":"Bear","fact":"熊走路时整个脚掌着地，后脚印看起来很像人的脚印！","fact_en":"Bears walk flat-footed like us. Their back footprint looks almost human!"},{"id":"raccoon","name":"浣熊","name_en":"Raccoon","fact":"浣熊的前爪像小手一样灵活，能拧开罐子、拨开门闩。","fact_en":"Raccoon paws work like little hands. They can open jars and latches!"},{"id":"rabbit","name":"兔子","name_en":"Rabbit","fact":"兔子跳的时候，大大的后脚会落在小前脚的前面。","fact_en":"When a rabbit hops, its big back feet land in front of its small front feet."},{"id":"deer","name":"鹿","name_en":"Deer","fact":"公鹿的角每年都会掉下来，然后再长出一对新的。","fact_en":"A male deer drops his antlers every year and grows a brand-new pair."},{"id":"horse","name":"马","name_en":"Horse","fact":"马每只脚只用一个脚趾走路，马蹄其实是一个超大的脚指甲！","fact_en":"Horses walk on one toe per foot. A hoof is a giant toenail!"},{"id":"elephant","name":"大象","name_en":"Elephant","fact":"大象能用脚感觉到远处同伴踩地的震动，像用脚在听。","fact_en":"Elephants feel the rumbles of far-away elephants through their feet."},{"id":"duck","name":"鸭子","name_en":"Duck","fact":"鸭子站在冰上也不怕冷，脚里的血管会帮它留住热量。","fact_en":"Ducks can stand on ice: special blood vessels keep the heat in their bodies."},{"id":"chicken","name":"鸡","name_en":"Chicken","fact":"鸡是恐龙的亲戚，霸王龙算是它的远房表亲！","fact_en":"Chickens are related to dinosaurs. T. rex is a distant cousin!"}],"TRACK_IDS":["dog","cat","bear","raccoon","rabbit","deer","horse","elephant","duck","chicken"],"TRACK_SIZE":42,"QUIZ_CELL":32,"quiz_questions":5,"quiz_choices":3,"quiz_coins_per_right":2,"quiz_perfect_bonus":3,"quiz_fact_delay":45,"quiz_reveal_frames":480,"quiz_wiggle_frames":18,"QUIZ_ENABLED":false,"HOODIE_ENABLED":false,"PET_LIKE_BASE":{"erbao":45,"sherry":50,"jiuyue":39,"jiaoquan":35,"duoli":47,"celina":34,"guaiguai":33,"xunshan":48,"xiaobuding":39,"wooly":33,"buding":43,"haishen":49,"zaizai":49,"heimi":41,"morris":46,"magnum":42,"sansan":44,"migao":38,"ruyi":47,"keli":36},"like_refresh_ms":20000,"like_photo_shrink":80,"SOUND_EFFECTS":{"flap":[[0,0.07,"sine",392,784,0.32]],"score":[[0,0.05,"square",988,988,0.16],[0.05,0.09,"square",1319,1319,0.16]],"crash":[[0,0.45,"noise",900,120,0.4],[0,0.35,"square",260,55,0.22]],"coin":[[0,0.05,"square",1319,1319,0.14],[0.05,0.16,"square",1976,1976,0.14]],"new_friend":[[0,0.1,"square",523,523,0.16],[0.1,0.1,"square",659,659,0.16],[0.2,0.1,"square",784,784,0.16],[0.3,0.32,"square",1047,1047,0.18],[0.3,0.32,"triangle",523,523,0.25]],"good_food":[[0,0.04,"triangle",784,784,0.24],[0.04,0.04,"triangle",988,988,0.24],[0.08,0.1,"triangle",1175,1175,0.24]],"bad_food":[[0,0.2,"square",330,150,0.2],[0.04,0.16,"noise",400,200,0.12]],"lose_heart":[[0.12,0.12,"triangle",392,392,0.35],[0.24,0.22,"triangle",262,247,0.35]],"pet_tap":[[0,0.08,"triangle",660,990,0.35]],"pick_up":[[0,0.14,"triangle",330,780,0.32]],"put_down":[[0,0.12,"triangle",600,220,0.32],[0.08,0.06,"noise",300,150,0.12]],"pour":[[0,0.1,"noise",2600,1800,0.1],[0.14,0.1,"noise",2400,1700,0.1],[0.28,0.1,"noise",2600,1600,0.09],[0.42,0.22,"noise",2200,1200,0.08]],"buy":[[0,0.06,"square",784,784,0.14],[0.06,0.06,"square",1047,1047,0.14],[0.12,0.2,"square",1568,1568,0.14]],"slide":[[0,0.5,"sine",1100,380,0.22]],"bubble_pop":[[0,0.05,"sine",1400,2100,0.12]],"bubbles":[[0,0.35,"noise",3200,2400,0.04],[0,0.2,"sine",700,1100,0.06]],"boing":[[0,0.16,"triangle",196,392,0.26],[0.12,0.12,"triangle",392,294,0.16]],"creak":[[0,0.1,"triangle",330,370,0.06]],"splash":[[0,0.28,"noise",2600,500,0.18],[0,0.12,"sine",520,180,0.16]],"chime":[[0,0.7,"sine",1397,1397,0.12],[0.07,0.7,"sine",1760,1760,0.1],[0.14,0.8,"sine",2093,2093,0.08]]},"MUSIC":{"flight":{"tempo":150,"tracks":[{"wave":"triangle","volume":0.13,"notes":"C5 . E5 G5 C6 . G5 E5 F5 . A5 C6 A5 . F5 . G5 . B5 D6 G5 . F5 E5 D5 - E5 F5 G5 - - . E5 . G5 C6 E6 . C6 G5 A5 . F5 A5 C6 . A5 F5 G5 . E5 G5 B5 . D6 B5 C6 - G5 E5 C5 - - ."},{"wave":"triangle","volume":0.16,"notes":"C3 . C4 . C3 . C4 . F2 . F3 . F2 . F3 . G2 . G3 . G2 . G3 . G2 . G3 . B2 . D3 . C3 . C4 . C3 . C4 . F2 . F3 . F2 . F3 . G2 . G3 . G2 . G3 . C3 . G2 . C3 - - ."}]},"park":{"tempo":96,"tracks":[{"wave":"triangle","volume":0.2,"notes":"A4 - - C5 F5 - E5 - D5 - - C5 A4 - - . A#4 - - D5 G5 - F5 - E5 - - - C5 - - . A4 - - C5 F5 - A5 - G5 - F5 - D5 - - . A#4 - D5 - C5 - E5 - F5 - - - - - . ."},{"wave":"triangle","volume":0.13,"notes":"F2 - - - C3 - - - D2 - - - A2 - - - A#2 - - - F2 - - - C3 - - - G2 - - - F2 - - - C3 - - - A#2 - - - F2 - - - A#2 - - - C3 - - - F2 - - - - - - ."}]},"catch":{"tempo":132,"tracks":[{"wave":"sine","volume":0.2,"short":0.45,"notes":"C5 . F5 . A5 G5 . F5 . . C5 . D5 . F5 . A#4 . D5 . F5 E5 . D5 . . C5 . A4 . C5 . C5 . F5 . A5 G5 . F5 . . A5 . C6 . A5 . A#5 . A5 . G5 . E5 . F5 . . C5 F5 . . ."},{"wave":"triangle","volume":0.17,"short":0.5,"notes":"F2 . C3 . F2 . C3 . A#1 . F2 . A#1 . F2 . A#1 . F2 . A#1 . F2 . F2 . C3 . F2 . C3 . F2 . C3 . F2 . C3 . F2 . C3 . F2 . C3 . C2 . G2 . C2 . G2 . F2 . C3 . F2 . . ."},{"wave":"noise","volume":0.05,"short":0.2,"notes":". C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8 . C8"}]},"hidden":{"tempo":116,"tracks":[{"wave":"sine","volume":0.2,"short":0.4,"notes":"A4 . C5 . E5 . D#5 E5 F5 . E5 . D5 . C5 . B4 . D5 . F5 . E5 F5 G#5 . E5 . B4 . . . A4 . C5 . E5 . A5 . G5 . F5 . E5 . D5 . C5 . E5 . D5 . B4 G#4 A4 . . . E5 . A5 ."},{"wave":"triangle","volume":0.16,"short":0.5,"notes":"A2 . E3 . A2 . E3 . D3 . A2 . D3 . A2 . E2 . B2 . E2 . B2 . E2 . G#2 . B2 . E3 . A2 . E3 . A2 . E3 . G2 . D3 . G2 . D3 . C3 . G2 . E2 . G#2 . A2 . E3 . A2 . . ."},{"wave":"noise","volume":0.04,"short":0.15,"notes":". . C8 . . . G7 . . . C8 . . . G7 . . . C8 . . . G7 . . . C8 . . . G7 . . . C8 . . . G7 . . . C8 . . . G7 . . . C8 . . . G7 . . . C8 . . . G7 ."}]}},"ANIMAL_CALLS":{"songbird":[[0,0.07,"sine",2600,3300,0.05],[0.09,0.07,"sine",3300,2700,0.05],[0.2,0.06,"sine",2900,3500,0.045],[0.28,0.12,"sine",3500,2400,0.045]],"chickadee":[[0,0.22,"sine",3150,3100,0.045],[0.3,0.26,"sine",2700,2650,0.04]],"cuckoo":[[0,0.18,"sine",740,720,0.06],[0.26,0.32,"sine",590,570,0.06]],"dove":[[0,0.3,"sine",520,470,0.05],[0.36,0.18,"sine",480,460,0.04],[0.6,0.4,"sine",470,420,0.045]],"woodpecker":[[0.0,0.025,"noise",900,700,0.07],[0.055,0.025,"noise",900,700,0.07],[0.11,0.025,"noise",900,700,0.07],[0.165,0.025,"noise",900,700,0.07],[0.22,0.025,"noise",900,700,0.07],[0.275,0.025,"noise",900,700,0.07],[0.33,0.025,"noise",900,700,0.07],[0.385,0.025,"noise",900,700,0.07],[0.44,0.025,"noise",900,700,0.07]],"cricket":[[0.0,0.018,"sine",4400,4400,0.025],[0.035,0.018,"sine",4400,4400,0.025],[0.07,0.018,"sine",4400,4400,0.025],[0.10500000000000001,0.018,"sine",4400,4400,0.025],[0.14,0.018,"sine",4400,4400,0.025],[0.45,0.018,"sine",4400,4400,0.025],[0.485,0.018,"sine",4400,4400,0.025],[0.52,0.018,"sine",4400,4400,0.025],[0.555,0.018,"sine",4400,4400,0.025],[0.5900000000000001,0.018,"sine",4400,4400,0.025]],"frog":[[0,0.08,"square",190,150,0.035],[0.12,0.12,"square",210,140,0.035]],"owl":[[0,0.3,"sine",400,380,0.06],[0.5,0.16,"sine",390,375,0.05],[0.7,0.36,"sine",385,340,0.055]]},"ANIMALS_BY_SKY":[["songbird","chickadee","cuckoo","dove","woodpecker"],["dove","cuckoo","songbird","cricket","frog"],["owl","cricket","frog"]],"RAIN_ANIMALS":["frog","frog","cuckoo"],"animal_wait_range":[3500,9000],"ANIMAL_SOUNDS_ENABLED":false,"VOLUME_LEVELS":[0,0.35,0.8,1.0],"default_volume_level":1,"SOUND_BOOST":2.5,"CATCH_FOODS":{"bone":{"good":true,"name":"骨头","name_en":"Bone"},"fish":{"good":true,"name":"小鱼","name_en":"Fish"},"drumstick":{"good":true,"name":"鸡腿","name_en":"Drumstick"},"biscuit":{"good":true,"name":"饼干","name_en":"Biscuit"},"chocolate":{"good":false,"name":"巧克力","name_en":"Chocolate"},"grapes":{"good":false,"name":"葡萄","name_en":"Grapes"},"onion":{"good":false,"name":"洋葱","name_en":"Onion"}},"CATCH_GOOD":["bone","fish","drumstick","biscuit"],"CATCH_BAD":["chocolate","grapes","onion"],"catch_hearts":3,"catch_frames":2400,"catch_countdown":120,"CATCH_BACKGROUNDS":["bakery","picnic","seaside"],"catch_points_per_food":10,"catch_points_per_coin":20,"catch_spawn_lanes":7,"catch_spawn_gap":[48,22],"catch_fall_speed":[2.6,5.4],"catch_bad_share":[0.3,0.3],"catch_move_speed":16,"catch_scale":3,"catch_ground":588,"catch_per_page":8,"LEADERBOARD_URL":"https://jvpakstklehznnyvbuuh.supabase.co","LEADERBOARD_KEY":"sb_publishable_uHN-NBLcbrDdMoEek2z03A_Nsaf5fKZ","board_size":3,"board_name_length":8,"PLANE_SKINS":[{"id":"red","name":"红色小飞机","name_en":"Red plane","price":0},{"id":"racer","name":"竞速机","name_en":"Racer","price":200},{"id":"fighter","name":"战斗机","name_en":"Fighter jet","price":200},{"id":"airliner","name":"客机","name_en":"Airliner","price":200},{"id":"cargo","name":"运输机","name_en":"Cargo plane","price":200},{"id":"supersonic","name":"超音速","name_en":"Supersonic jet","price":200},{"id":"shuttle","name":"航天飞机","name_en":"Space shuttle","price":200}],"RETIRED_FURNITURE_REFUNDS":{"plant":45,"cushion":60,"dog_bed":140,"lamp":170,"crib":450},"FIRE_FRAMES":6,"BUBBLE_MACHINE_FAN":[21,19],"park_bubble_blow_frames":420,"park_bubble_gap":30,"park_bubble_most":8,"park_bubble_life":420,"park_bubble_rest":[1800,3600],"park_leap_frames":46,"park_leap_crouch":10,"park_leap_height":92,"PLANE_TRAILS":[{"id":"none","name":"无","name_en":"None","price":0},{"id":"petals","name":"花瓣","name_en":"Petals","price":50},{"id":"bubbles","name":"泡泡","name_en":"Bubbles","price":50},{"id":"stars","name":"星星","name_en":"Stars","price":80},{"id":"rainbow","name":"彩虹","name_en":"Rainbow","price":120}],"PLANE_SKIN_HEADS":{"red":{"head_x":47,"sill":37,"front":false},"racer":{"head_x":44,"sill":25,"front":false},"fighter":{"head_x":55,"sill":24,"front":false},"airliner":{"head_x":48,"sill":24,"front":false},"cargo":{"head_x":44,"sill":25,"front":false},"supersonic":{"head_x":51,"sill":25,"front":false},"shuttle":{"head_x":50,"sill":24,"front":false}},"RETIRED_SKIN_REFUNDS":{"paper":80}},"sprites":{"fox":[["..K..........K..",".KOK........KOK.",".KOOK......KOOK.",".KOBOKKKKKKOBOK.",".KOOOOOOOOOOOOK.","KOOOOOOOOOOOOOOK","KOOBBOOOOOOBBOOK","KWWOOOOOOOOOOWWK",".KWWWWWBBWWWWWK.","..KKWWWWWWWWKK..","...KOOWWWWOOK...","...KOOWWWWOOKKK.","...KOOOOOOOOKOOK","...KOKKOOKKOKOWK","...KKK.KK.KKKKK."],["..K..........K..",".KOK........KOK.",".KOOK......KOOK.",".KOBOKKKKKKOBOK.",".KOOOOOOOOOOOOK.","KOOOOOOOOOOOOOOK","KOOKKOOOOOOKKOOK","KWWOOOOOOOOOOWWK",".KWWWWWBBWWWWWK.","..KKWWWWWWWWKK..","...KOOWWWWOOK...","...KOOWWWWOOKKK.","...KOOOOOOOOKOOK","...KOKKOOKKOKOWK","...KKK.KK.KKKKK."]],"rabbit":[["..KK......KK..",".KLLK....KLLK.",".KLPK....KPLK.",".KLPK....KPLK.",".KLPK....KPLK.",".KLLKKKKKKLLK.","KLLLLLLLLLLLLK","KLLBBLLLLBBLLK","KPPLLLPPLLLPPK",".KLLLLKKLLLLK.","..KKLLLLLLKK..","..KLLWWWWLLK..","..KLLWWWWLLKKK","..KLKLLLLKLKWK","..KKK.KK.KKKK."],["..KK......KK..",".KLLK....KLLK.",".KLPK....KPLK.",".KLPK....KPLK.",".KLPK....KPLK.",".KLLKKKKKKLLK.","KLLLLLLLLLLLLK","KLLKKLLLLKKLLK","KPPLLLPPLLLPPK",".KLLLLKKLLLLK.","..KKLLLLLLKK..","..KLLWWWWLLK..","..KLLWWWWLLKKK","..KLKLLLLKLKWK","..KKK.KK.KKKK."]],"hedgehog":[["...K..K..K..K.....","..KDKKDKKDKKDK....",".KDDtDDtDDtDDDK...","KDtDDtDDtDDtDDDK..","KDDtDDtDDtDDKKKK..","KDtDDtDDtDKTTTTTK.","KDDtDDtDDKTTBBTTTK","KDtDDtDDKTTTTTTTBK",".KDDDDDKTTPTTTTTK.","..KTTKKKKTTKKKKK..","..KKK....KKK......"],["...K..K..K..K.....","..KDKKDKKDKKDK....",".KDDtDDtDDtDDDK...","KDtDDtDDtDDtDDDK..","KDDtDDtDDtDDKKKK..","KDtDDtDDtDKTTTTTK.","KDDtDDtDDKTTKKTTTK","KDtDDtDDKTTTTTTTBK",".KDDDDDKTTPTTTTTK.","..KTTKKKKTTKKKKK..","..KKK....KKK......"]],"frog":[["...KKK....KKK...","..KWWWK..KWWWK..","..KWBBK..KBBWK..",".KEEEEKKKKEEEEK.","KEEEEEEEEEEEEEEK","KPPEEEEEEEEEEPPK","KEEKEEEEEEEEKEEK","KEEEKKKKKKKKEEEK",".KEEEeeeeeeEEEK.","KeeKEEEKKEEEKeeK","KKKKKKK..KKKKKKK"],["...KKK....KKK...","..KWWWK..KWWWK..","..KKKKK..KKKKK..",".KEEEEKKKKEEEEK.","KEEEEEEEEEEEEEEK","KPPEEEEEEEEEEPPK","KEEKEEEEEEEEKEEK","KEEEKKKKKKKKEEEK",".KEEEeeeeeeEEEK.","KeeKEEEKKEEEKeeK","KKKKKKK..KKKKKKK"]],"squirrel":[["...........KKKK.","..K..K....KtttTK",".KtKKtK..KtttttK",".KttttK..KttKKtK","KtBBttK..KtK.KtK","KtttttK..KKK.KtK","KPTTtK......KttK",".KKTttKKKKKKttK.","..KTTttttttttK..","..KTTTttttttK...","..KTKTTtttttK...","..KKKTTtKKttK...","....KKKK.KKKK..."],["...........KKKK.","..K..K....KtttTK",".KtKKtK..KtttttK",".KttttK..KttKKtK","KtKKttK..KtK.KtK","KtttttK..KKK.KtK","KPTTtK......KttK",".KKTttKKKKKKttK.","..KTTttttttttK..","..KTTTttttttK...","..KTKTTtttttK...","..KKKTTtKKttK...","....KKKK.KKKK..."]],"duckling":[["....KKKKKK....","...KYYYYYYK...","..KYYYYYYYYK..","..KYBBYYBBYK..","..KYYKyyKYYK..","..KPYYyyYYPK..",".KYYYYYYYYYYK.","KYYKYYYYYYKYYK","KYK.KYYYYK.KYK",".K..KYYYYK..K.","....KKKKKK....","....yyK.yyK...","...yyyK.yyyK.."],["....KKKKKK....","...KYYYYYYK...","..KYYYYYYYYK..","..KYKKYYKKYK..","..KYYKyyKYYK..","..KPYYyyYYPK..",".KYYYYYYYYYYK.","KYYKYYYYYYKYYK","KYK.KYYYYK.KYK",".K..KYYYYK..K.","....KKKKKK....","....yyK.yyK...","...yyyK.yyyK.."]],"bat":[["....K....K....","....K....K....","...KVVVVVVK...","..KVvVVVVvVK..",".KVvVVVVVVvVK.","KVvVVVVVVVVvVK","KVvVVVVVVVVvVK","KVvVVVVVVVVvVK",".KVvVVVVVVvVK.","..KKVVVVVVKK..","...KWBWWBWK...","...KWWPPWWK...","..KVKVVVVKVK..","..KK.KKKK.KK.."],["....K....K....","....K....K....","...KVVVVVVK...","..KVvVVVVvVK..",".KVvVVVVVVvVK.","KVvVVVVVVVVvVK","KVvVVVVVVVVvVK","KVvVVVVVVVVvVK",".KVvVVVVVVvVK.","..KKVVVVVVKK..","...KWKWWKWK...","...KWWPPWWK...","..KVKVVVVKVK..","..KK.KKKK.KK.."]],"sloth":[["..KK........KK..","..KtK......KtK..","..KtK......KtK..","..KtKKKKKKKKtK..","..KttttttttttK..",".KttTTTTTTTTttK.",".KtTDDTTTTDDTtK.",".KtTDBTTTTBDTtK.",".KtTTTTKKTTTTtK.",".KttTPTTTTPTttK.","..KtttTTTTtttK..","..KttttttttttK..","...KttttttttK...","....KKttttKK....","......KKKK......"],["..KK........KK..","..KtK......KtK..","..KtK......KtK..","..KtKKKKKKKKtK..","..KttttttttttK..",".KttTTTTTTTTttK.",".KtTDDTTTTDDTtK.",".KtTDDTTTTDDTtK.",".KtTTTTKKTTTTtK.",".KttTPTTTTPTttK.","..KtttTTTTtttK..","..KttttttttttK..","...KttttttttK...","....KKttttKK....","......KKKK......"]],"raccoon":[["..KK........KK..",".KGGK......KGGK.",".KGGKKKKKKKKGGK.","KGGGGGGGGGGGGGGK","KGKKKKGGGGKKKKGK","KKKBWKKGGKKWBKKK","KGKKKKWWWWKKKKGK",".KGGWWWBBWWWGGK.","..KKKWWWWWWKKK..","...KGGGGGGGGK...","...KGGLLLLGGKKK.","...KGKGGGGKGKDGK","...KKK.KK.KKKKK."],["..KK........KK..",".KGGK......KGGK.",".KGGKKKKKKKKGGK.","KGGGGGGGGGGGGGGK","KGKKKKGGGGKKKKGK","KKKKKKKGGKKKKKKK","KGKKKKWWWWKKKKGK",".KGGWWWBBWWWGGK.","..KKKWWWWWWKKK..","...KGGGGGGGGK...","...KGGLLLLGGKKK.","...KGKGGGGKGKDGK","...KKK.KK.KKKKK."]],"badger":[["...KK......KK...","..KWWKKKKKKWWK..",".KWWKKWWWWKKWWK.",".KWKKKWWWWKKKWK.","KWWKWKWWWWKWKWWK","KWWKKKWWWWKKKWWK",".KWWWWWBBWWWWWK.","..KKWWWWWWWWKK..","..KGGGGGGGGGGK..","..KGGGGGGGGGGK..","..KGKKGGGGKKGK..","..KKK.KKKK.KKK.."],["...KK......KK...","..KWWKKKKKKWWK..",".KWWKKWWWWKKWWK.",".KWKKKWWWWKKKWK.","KWWKKKWWWWKKKWWK","KWWKKKWWWWKKKWWK",".KWWWWWBBWWWWWK.","..KKWWWWWWWWKK..","..KGGGGGGGGGGK..","..KGGGGGGGGGGK..","..KGKKGGGGKKGK..","..KKK.KKKK.KKK.."]],"tortoise":[["......KKKKKK........","....KKEeEEeEKK......","...KeEEKEEKEEeK.....","..KEEeEEKKEEeEEK.KK.",".KeEEKEEeEEKEEeEKTTK",".KEeEEKKEEKKEEeEKTBK","KEEEEEEEEEEEEEEEETTK","KKKKKKKKKKKKKKKKKTK.",".KTTK.......KTTK.K..",".KKKK.......KKKK...."],["......KKKKKK........","....KKEeEEeEKK......","...KeEEKEEKEEeK.....","..KEEeEEKKEEeEEK.KK.",".KeEEKEEeEEKEEeEKTTK",".KEeEEKKEEKKEEeEKTKK","KEEEEEEEEEEEEEEEETTK","KKKKKKKKKKKKKKKKKTK.",".KTTK.......KTTK.K..",".KKKK.......KKKK...."]],"capybara":[["..............KK....","....KKKKKKKKKKttK...","...KTTTTTTTTTTTTTK..","..KTTTTTTTTTTTTBBTK.","..KTTTTTTTTTTTTBBTTK","..KtTTTTTTTTTTTTTTDK","..KttTTTTTTTTTTTTTDK","...KtttttttTTTTTTKK.","...KttKKKKKKKKttK...","...KtK........KtK...","...KKK........KKK..."],["..............KK....","....KKKKKKKKKKttK...","...KTTTTTTTTTTTTTK..","..KTTTTTTTTTTTTTTTK.","..KTTTTTTTTTTTTKKTTK","..KtTTTTTTTTTTTTTTDK","..KttTTTTTTTTTTTTTDK","...KtttttttTTTTTTKK.","...KttKKKKKKKKttK...","...KtK........KtK...","...KKK........KKK..."]],"red_panda":[["..KK........KK..",".KWWK......KWWK.",".KOoKKKKKKKKoOK.","KooooooooooooooK","KoWWooooooooWWoK","KWBBWooooooWBBWK","KWWWWWWBBWWWWWWK",".KWWWWWWWWWWWWK.","..KKooooooooKK..","...KDDooooDDKKK.","...KDDooooDDoWK.","...KDKDDDDKDKoWK","...KKK.KK.KKKKK."],["..KK........KK..",".KWWK......KWWK.",".KOoKKKKKKKKoOK.","KooooooooooooooK","KoWWooooooooWWoK","KWKKWooooooWKKWK","KWWWWWWBBWWWWWWK",".KWWWWWWWWWWWWK.","..KKooooooooKK..","...KDDooooDDKKK.","...KDDooooDDoWK.","...KDKDDDDKDKoWK","...KKK.KK.KKKKK."]],"mole":[["....KKKKKK....","...KDDDDDDK...","..KDDDDDDDDK..","..KDBDDDDBDK..",".KDDDDPPDDDDK.",".KDDDKPPKDDDK.","KDDDDDDDDDDDDK","KWWKDDDDDDKWWK","KWWKDDDDDDKWWK","KKKKKKKKKKKKKK"],["....KKKKKK....","...KDDDDDDK...","..KDDDDDDDDK..","..KDKDDDDKDK..",".KDDDDPPDDDDK.",".KDDDKPPKDDDK.","KDDDDDDDDDDDDK","KWWKDDDDDDKWWK","KWWKDDDDDDKWWK","KKKKKKKKKKKKKK"]],"monkey":[["...KtK....KtK...","...KtK....KtK...","...KtK....KtK...","...KttKKKKttK...","...KttttttttK...","..KKttttttttKK..",".KTtKtTTTTtKtTK.",".KTtKTBTTBTKtTK.","..KKTTTTTTTTKK..","...KTTKKKKTTK...","...KTTTPPTTTK...","....KtttttK.....","...KttttttK.KK..","...KttKKttKKtK..","...KKK..KKK.KK.."],["...KtK....KtK...","...KtK....KtK...","...KtK....KtK...","...KttKKKKttK...","...KttttttttK...","..KKttttttttKK..",".KTtKtTTTTtKtTK.",".KTtKTKTTKTKtTK.","..KKTTTTTTTTKK..","...KTTKKKKTTK...","...KTTTPPTTTK...","....KtttttK.....","...KttttttK.KK..","...KttKKttKKtK..","...KKK..KKK.KK.."]],"opossum":[["......KK......","......KPK.....","......KPK.....",".....KGGK.....","....KGGGGK....","...KGGGGGGK...","..KGGGGGGGGK..","..KGGLGGLGGK..","..KGGGGGGGGK..","...KGGGGGGK...","..KPKLLLLKPK..","..KPLLLLLLPK..","...KLBLLBLK...","...KLLLLLLK...","....KLPPLK....",".....KKKK....."],["......KK......","......KPK.....","......KPK.....",".....KGGK.....","....KGGGGK....","...KGGGGGGK...","..KGGGGGGGGK..","..KGGLGGLGGK..","..KGGGGGGGGK..","...KGGGGGGK...","..KPKLLLLKPK..","..KPLLLLLLPK..","...KLKLLKLK...","...KLLLLLLK...","....KLPPLK....",".....KKKK....."]],"hanging_parrot":[["...K....K...","...K....K...","..KRRRRRRK..","..KRRRRRRK..",".KEEEEEEEEK.",".KEeEEEEeEK.",".KEeEEEEeEK.",".KEEEEEEEEK.",".KeEEEEEEeK.","..KEEEEEEK..","..KEBEEBEK..","..KEEEEEEK..","...KEyyEK...","....KyyK....",".....KK....."],["...K....K...","...K....K...","..KRRRRRRK..","..KRRRRRRK..",".KEEEEEEEEK.",".KEeEEEEeEK.",".KEeEEEEeEK.",".KEEEEEEEEK.",".KeEEEEEEeK.","..KEEEEEEK..","..KEKEEKEK..","..KEEEEEEK..","...KEyyEK...","....KyyK....",".....KK....."]],"running_fox":[["................K..K..","...............KOKKOK.","KKK............KOOOOOK","KWOKKKKKKKKKKKKOOBOOOB","KWOOOOOOOOOOOOOOOOOWWK",".KKOOOOOOOOOOOOOOWWKK.","...KOOOOOOOOOOOOWKK...","...KOOKOOOOOOKOOK.....","..KOKK.KOK.KOK.KOK....","..KK....KK..KK..KK...."],["................K..K..","...............KOKKOK.","KKK............KOOOOOK","KWOKKKKKKKKKKKKOOBOOOB","KWOOOOOOOOOOOOOOOOOWWK",".KKOOOOOOOOOOOOOOWWKK.","...KOOOOOOOOOOOOWKK...","...KOOKOOOOOOKOOK.....","....KOK..KOKOK..KOK...","....KK....KKK....KK..."]],"deer":[["..................K..K..","..................KK.K..","...................KKK..","..................KttK.K","..................KtttKK","..................KtBttK","..................KttWWK",".KK...............KtttK.","KWWKKKKKKKKKKKKKKKtttK..","KWtttttttttttttttttttK..",".KtWtttWtttWtttttttttK..",".KtttWtttWtttttttttWWK..",".KttttttttttttttttWWK...",".KtttKKKKKKKKKKKtttK....","..KtK..........KtK......","..KtK..........KtK......","..KtK..........KtK......","..KKK..........KKK......"]],"bird":[["..KK.....KK..",".KRRK...KRRK.","..KRRK.KRRK..","...KRRKRRK.K.","....KRRRKKYK.",".....KKK..K.."],[".............",".............","...KKK...K...","..KRRRKKKYK..",".KRRRRRRK.K..","KRRK.KRRK...."]],"butterfly":[["KK.K.KK","KsK.KsK","KssKssK",".KsKsK.","KsKKKsK","KK...KK"],["...K...","..KsK..",".KssK..","..KsK..",".KsKK..",".KK...."]],"coin":[["....KKKK....","..KKYYYYKK..",".KWWYYYYYYK.",".KWYDYYDYYK.","KYDYDYYDYDyK","KYDYYYYYYDyK","KYYYYDDYYYyK","KYYYDDDDYYyK","KYYYDDDDYYyK",".KYYYDDYYyK.","..KKyyyyKK..","....KKKK...."],["....KKKK....","...KYYYYK...","...KWYYyK...","...KWDYyK...","...KYDDyK...","...KYYDyK...","...KYDDyK...","...KDDDyK...","...KYDDyK...","...KYYYyK...","...KyyyyK...","....KKKK...."],[".....KK.....","....KYyK....","....KYyK....","....KYyK....","....KYyK....","....KYyK....","....KYyK....","....KYyK....","....KYyK....","....KYyK....","....KYyK....",".....KK....."]],"bronze_medal":[[".KKK..KKK.",".KRK..KSK.","..KRKKSK..","..KRKKSK..","...KKKK...","..KKKKKK..",".KMMMMMMK.","KMWMMMMmmK","KMWMMMMmmK","KMMMMMMmmK","KMMMMMmmmK",".KmmmmmmK.","..KKKKKK.."]],"silver_medal":[[".KKK..KKK.",".KRK..KSK.","..KRKKSK..","..KRKKSK..","...KKKK...","..KKKKKK..",".KAAAAAAK.","KAWAAAAaaK","KAWAAAAaaK","KAAAAAAaaK","KAAAAAaaaK",".KaaaaaaK.","..KKKKKK.."]],"gold_medal":[[".KKK..KKK.",".KRK..KSK.","..KRKKSK..","..KRKKSK..","...KKKK...","..KKKKKK..",".KYYYYYYK.","KYWYYYYyyK","KYWYYYYyyK","KYYYYYYyyK","KYYYYYyyyK",".KyyyyyyK.","..KKKKKK.."]],"cat_tree":[["..................................",".........KKKK.................KKKK",".........KVVK.................KVVK",".........KVVK.................KVVK",".........KVVKKKKKKKKKKKKKKKKKKKVVK",".........KKKKPPPPPPPPPPPPPPPPPKKKK",".........KVVVPPPPPPPPPPPPPPPPPVVVK",".........KVVVVVVVVVVVVVVVVVVVVVVVK",".........KVVVVVVVVVVVVVVVVVVVVVVVK",".........KvvvvvvvvvvvvvvvvvvvvvvvK",".........KKKKKKKKKKKKKKKKKKKKKKKKK","..................KtttK...........","..................KTTTK...........","..................KtttK...........","..................KTTTK...........","..................KtttK...........","..................KTTTK...........","..................KtttK...........","..................KTTTK...........","..................KtttK...........","KKKKKKKKKKKKKKKKK.KTTTK...........","KUUUUUUUUUUUUUUUK.KtttK...........","KVVVVVVVVVVVVVVVK.KTTTK...........","KvvvvvvvvvvvvvvvK.KtttK...........","KKKKKKKKKKKKKKKKK.KTTTK...........",".....KTTTK...K....KtttK...........",".....KtttK...K....KTTTK...........",".....KTTTK...K....KtttK...........",".....KtttK...K....KTTTK...........",".....KTTTK...K....KtttK...........",".....KtttK.KKKKK..KTTTK...........",".....KTTTK.KPPRK..KtttK...........",".....KtttK.KRRRK..KTTTK...........",".....KTTTK.KRRRK..KtttK...........",".....KtttK.KKKKK.KKKKKKKKKKKKKKKKK",".....KTTTK.......KUUUUUUUUUUUUUUUK",".....KtttK.......KVVVVVVVVVVVVVVVK",".....KTTTK.......KvvvvvvvvvvvvvvvK",".....KtttK.......KKKKKKKKKKKKKKKKK",".....KTTTK..............KTTTK.....",".....KtttK..............KtttK.....",".....KTTTK..............KTTTK.....",".....KtttK..............KtttK.....",".....KTTTK..............KTTTK.....",".....KtttK..............KtttK.....",".....KTTTK..............KTTTK.....",".....KtttK..............KtttK.....",".....KTTTK..............KTTTK.....",".....KtttK..............KtttK.....",".....KTTTK..............KTTTK.....","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","KUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUK","KVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVK","KVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVK","KvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvvK","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK"]],"crib":[["KKK..........................KKK","KtK..........................KtK","KtKKKKKKKKKKKKKKKKKKKKKKKKKKKKtK","KtKTTTTTTTTTTTTTTTTTTTTTTTTTTKtK","KtKKKKKKKKKKKKKKKKKKKKKKKKKKKKtK","KtK...tt..tt..tt..tt..tt..tt.KtK","KtK...tt..tt..tt..tt..tt..tt.KtK","KtK...tt..tt..tt..tt..tt..tt.KtK","KtKKKKttKKttKKttKKttKKttKKttKKtK","KtKKPPttPPttPPttPPttPPttPPttKKtK","KtKKPPttPPttPPttPPttPPttPPttKKtK","KtKKPPttPPttPPttPPttPPttPPttKKtK","KtKKPPttPPttPPttPPttPPttPPttKKtK","KtKKPPttPPttPPttPPttPPttPPttKKtK","KtKKPPttPPttPPttPPttPPttPPttKKtK","KtKKKKKKKKKKKKKKKKKKKKKKKKKKKKtK","KtKTTTTTTTTTTTTTTTTTTTTTTTTTTKtK","KtKTTTTTTTTTTTTTTTTTTTTTTTTTTKtK","KtKKKKKKKKKKKKKKKKKKKKKKKKKKKKtK","KtK..........................KtK","KtK..........................KtK","KtK..........................KtK","KtK..........................KtK","KtK..........................KtK","KtK..........................KtK","KKK..........................KKK"]],"sofa":[["..KKKKKKKKKKKKKKKKKKKKKK..","..KOOOOOOOOOOoOOOOOOOOOK..","..KOOOOOOOOOOoOOOOOOOOOK..","..KOOOOOOOOOOoOOOOOOOOOK..","..KOOOOOOOOOOoOOOOOOOOOK..","KKKKKOOOOOOOOoOOOOOOOKKKKK","KOOOKOOOOOOOOoOOOOOOOKOOOK","KOOOKKKKKKKKKKKKKKKKKKOOOK","KOOOKOOOOOOOOOOOOOOOOKOOOK","KOOOKOOOOOOOOOOOOOOOOKOOOK","KOOOKOOOOOOOOOOOOOOOOKOOOK","KOOOKKKKKKKKKKKKKKKKKKOOOK","KKKKKKKKKKKKKKKKKKKKKKKKKK","KKooooooooooooooooooooooKK",".KKKKKKKKKKKKKKKKKKKKKKKK.","..DD..................DD.."]],"lamp":[[".KKKKKKKK.",".KYYYYYYK.",".KYYYYYYK.",".KYYYYYYK.",".KYYYYYYK.",".KYYYYYYK.",".KyyyyyyK.",".KKKKKKKK.","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","....DD....","..KKKKKK..","..KttttK..","..KttttK..","..KKKKKK.."]],"cushion":[["KKKKKKKKKKKKKKKKKK","KSSSSSSSSSSSSSSSSK","KSSKKKKKKKKKKKKSSK","KSSKWWWWWWWWWWKSSK","KSSKKKKKKKKKKKKSSK","KSSSSSSSSSSSSSSSSK","KKKKKKKKKKKKKKKKKK"]],"plant":[[".....KK.....","....KEEK....",".KK.KEeK.KK.","KEEKKEeKKEEK","KEeEKEeKEeEK",".KEeEEeEEeK.","..KKEEeEKK..","....KeEK....","..KKKKKKKK..","..KOOOOOOK..","..KKKKKKKK..","...KOOOOK...","...KOooOK...","...KOooOK...","....KKKK...."]],"food_bowl":[["..tDtTDt..","KKKKKKKKKK","KRRRRRRRRK",".KRRWRRRK.","..KKKKKK.."],["..........","KKKKKKKKKK","KRRRRRRRRK",".KRRWRRRK.","..KKKKKK.."]],"rug":[["............KKKKKKKKKKKKKKKKKKKK............","......KKKKWWWWPPPPPPPPPPPPPPPPWWWWKKKK......","...KKKWWWPPPPPPPPRRRRRRRRRRPPPPPPPPWWWKKK...",".KKWWWPPPPPPRRRRRRRRRRRRRRRRRRRRPPPPPPWWWKK.","KKWWWPPPPPRRRRRRRRRRRRRRRRRRRRRRRRPPPPPWWWKK","KKWWWPPPPPRRRRRRRRRRRRRRRRRRRRRRRRPPPPPWWWKK",".KKWWWPPPPPPRRRRRRRRRRRRRRRRRRRRPPPPPPWWWKK.","...KKKWWWPPPPPPPPRRRRRRRRRRPPPPPPPPWWWKKK...","......KKKKWWWWPPPPPPPPPPPPPPPPWWWWKKKK......","............KKKKKKKKKKKKKKKKKKKK............"]],"house":[[".......KK.......","......KRRK......",".....KRRRRK.....","....KRRRRRRK....","...KRRRRRRRRK...","..KRRRRRRRRRRK..",".KKKKKKKKKKKKKK.","..KWWWWWWWWWWK..","..KWKKKWWKKKWK..","..KWKSKWWKtKWK..","..KWKKKWWKtKWK..","..KWWWWWWKtKWK..","..KWWWWWWKyKWK..","..KKKKKKKKKKKK.."]],"heart":[[".KK.KK.","KRRKRRK","KRWRRRK",".KRRRK.","..KRK..","...K..."]],"arrow":[["KKKKKKK","KYYYYYK",".KYYYK.","..KYK..","...K..."]],"cat_bowl":[["...LGLGL..","KKKKKKKKKK","KPPPPPPPPK",".KPPSWPPK.","..KKKKKK.."],["..........","KKKKKKKKKK","KPPPPPPPPK",".KPPSWPPK.","..KKKKKK.."]],"water_bowl":[["KKKKKKKKKK","KAWAAAWAAK",".KSSSSSSK.","..KKKKKK.."]],"box":[["KKKKKK..............KKKKKK","KTTTTK..............KTTTTK","KTTTTK..............KTTTTK","KTTKKKKKKKKKKKKKKKKKKKKTTK","KTTKttttttttttttttttttKTTK","KKKKttttttttttttttttttKKKK","...KttttttttttttttttttK...",".KKKKKKKKKWWWWWWKKKKKKKKK.",".KTTTTTTTTWWWWWWTTTTTTTTK.",".KTTTTTTTTWWWWWWTTTTTTTTK.",".KTTTTTTTTWWWWWWTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KttttttttttttttttttttttK.",".KKKKKKKKKKKKKKKKKKKKKKKK."]],"box_front":[["..........................","..........................","..........................","..........................","..........................","..........................","..........................",".KKKKKKKKKWWWWWWKKKKKKKKK.",".KTTTTTTTTWWWWWWTTTTTTTTK.",".KTTTTTTTTWWWWWWTTTTTTTTK.",".KTTTTTTTTWWWWWWTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KTTTTTTTTTTTTTTTTTTTTTTK.",".KttttttttttttttttttttttK.",".KKKKKKKKKKKKKKKKKKKKKKKK."]],"dog_bed":[["KKKKKKKKKKKKKKKKKKKKKKKKKKKK","KmmmmmmmmmmmmmmmmmmmmmmmmmmK","KmmKKKKKKKKKKKKKKKKKKKKKKmmK","KmmKLLLLLLLLLLLLLLLLLLLLKmmK","KmmKLLLLLLLLLLLLLLLLLLLLKmmK","KmmKLLLLLLLLLLLLLLLLLLLLKmmK","KmmKLLLLLLLLLLLLLLLLLLLLKmmK","KKKKKKKKKKKKKKKKKKKKKKKKKKKK","KMssssssssssssssssssssssssMK","KMMMMMMMMMMMMMMMMMMMMMMMMMMK","KMMMMMMMMMMMMMMMMMMMMMMMMMMK","KKKKKKKKKKKKKKKKKKKKKKKKKKKK"]],"dog_bed_front":[["............................","............................","............................","............................","............................","............................","............................","KKKKKKKKKKKKKKKKKKKKKKKKKKKK","KMssssssssssssssssssssssssMK","KMMMMMMMMMMMMMMMMMMMMMMMMMMK","KMMMMMMMMMMMMMMMMMMMMMMMMMMK","KKKKKKKKKKKKKKKKKKKKKKKKKKKK"]],"ball":[[".KKKK.","KRRRWK","KYYYYK","KRRRRK","KRRRRK",".KKKK."],[".KKKK.","KRYRWK","KRYRRK","KRYRRK","KRYRRK",".KKKK."]],"teaser":[["................","..DDDDDDDDDDD...","..DDDDDDDDDDD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","..KKKKK....DD...","..KRRRK....DD...","..KRRRK....DD...","..KPPPK....DD...","..KPPPK....DD...","..KKKKK....DD...","...KKK.....DD...","...KKK.....DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","........KKKDDKKK","........KttttttK","........KKKKKKKK"],["................","..DDDDDDDDDDD...","..DDDDDDDDDDD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...","...KKKKK...DD...","...KRRRK...DD...","...KRRRK...DD...","...KPPPK...DD...","...KPPPK...DD...","...KKKKK...DD...","....KKK....DD...","....KKK....DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","........KKKDDKKK","........KttttttK","........KKKKKKKK"],["................","..DDDDDDDDDDD...","..DDDDDDDDDDD...","....K......DD...","....K......DD...","....K......DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...",".....K.....DD...","......K....DD...","......K....DD...","......K....DD...","......K....DD...","......K....DD...","......K....DD...",".......K...DD...",".......K...DD...",".......K...DD...",".....KKKKK.DD...",".....KRRRK.DD...",".....KRRRK.DD...",".....KPPPK.DD...",".....KPPPK.DD...",".....KKKKK.DD...","......KKK..DD...","......KKK..DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","........KKKDDKKK","........KttttttK","........KKKKKKKK"],["................","..DDDDDDDDDDD...","..DDDDDDDDDDD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","....K......DD...","...K.......DD...","...K.......DD...","...K.......DD...","...K.......DD...","...K.......DD...","...K.......DD...","...K.......DD...","..K........DD...","..K........DD...","..K........DD...","..K........DD...","..K........DD...","KKKKK......DD...","KRRRK......DD...","KRRRK......DD...","KPPPK......DD...","KPPPK......DD...","KKKKK......DD...",".KKK.......DD...",".KKK.......DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","...........DD...","........KKKDDKKK","........KttttttK","........KKKKKKKK"]],"startle":[["KK....KK....KK",".KK...KK...KK.","..KK..KK..KK..","...KK.KK.KK..."],["KK....KK....KK",".KK...KK...KK.","..KK..KK..KK..","...KK.KK.KK..."]],"food_bag":[[".KKKKKKKK.",".KTTTTTTK.","KKKKKKKKKK","KttttttttK","KtWWWWWWtK","KtWRWWRWtK","KtWWRRWWtK","KtWRRRRWtK","KtWWRRWWtK","KtWWWWWWtK","KttttttttK","KKKKKKKKKK"]],"jerky":[["..KKKK....",".KDtDDKK..","KDDDtDDDK.",".KDtDDDtDK","..KKDDtDK.","....KKKK.."]],"sofa_big":[["...KOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOK...","..KOssssssssssssssssssssssssssssssssssssssssOK..","..KOOOOOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOOOOOK..","..KOOOOOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOOOOOK..",".KKOOOOOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOOOOOKK.","KOOOOOKOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOKOOOOOK","OsssssOOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOOsssssO","OOOOOOoOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOoOOOOOO","OOOOOOoOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOoOOOOOO","OOOOOOoOOOOOOOOOOOOOOOOooOOOOOOOOOOOOOOOOoOOOOOO","OOOOOOossssssssssssssssssssssssssssssssssoOOOOOO","OOOOOOoyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoOOOOOO","OOOOOOoyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoOOOOOO","OOOOOOoyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoOOOOOO","OOOOOOoyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyoOOOOOO","OoOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOoO","OooooooooooooooooooooooooooooooooooooooooooooooO","OooooooooooooooooooooooooooooooooooooooooooooooO","OooooooooooooooooooooooooooooooooooooooooooooooO","OooooooooooooooooooooooooooooooooooooooooooooooO","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KDDDK..................................KDDDK.."]],"sofa_big_front":[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","OoOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOoO","OooooooooooooooooooooooooooooooooooooooooooooooO","OooooooooooooooooooooooooooooooooooooooooooooooO","OooooooooooooooooooooooooooooooooooooooooooooooO","OooooooooooooooooooooooooooooooooooooooooooooooO","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KDDDK..................................KDDDK.."]],"fireplace":[[".....KRRRKYYK.............................KSSSSSK.....","KKKKKKRRRKYYKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKSSSSSKKKKKK","DttttttttttttttttttttttttttttttttttttttttttttttttttttD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KMmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmMK..","..KMMMMMmMMMMMmMMMMMmKKKKKKKKKKKKMMMMMmMMMMMmMMMMMMK..","..KMMMMMmMMMMMmMMMKKKBBBBBBBBBBBBKKKMMmMMMMMmMMMMMMK..","..KMmmmmmmmmmmmmKKBBBBBBBBBBBBBBBBBBKKmmmmmmmmmmmmMK..","..KMMmMMMMMmMMKKBBBBBBBBBBBBBBBBBBBBBBKKMmMMMMMmMMMK..","..KMMmMMMMMmMKBBBBBBBBBBBBBBBBBBBBBBBBBBKmMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBKBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBBBKyKBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBKBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBKKBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBKBBBKRRKBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBKYKBBKRRKBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBKBBBKRRKBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBKRyyRKBBBBKKBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBKKBBBKRyyRKBBBKRRKBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBKRRKBBKRyyyRKBBKRRKBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBKRRKBKRyYYyRKBKRRRKBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBKRRRRKKRyYYyRRKKRyyRKBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBKRyyRRKRyYYYyRKRyyyRKBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBKRyyyRRWWWWWWRKRyyyRKBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBKRyyyyyRWWWWWWyRyyyyyRKBBKmmmmmmmmMK..",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","KGLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK"],[".....KRRRKYYK.............................KSSSSSK.....","KKKKKKRRRKYYKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKSSSSSKKKKKK","DttttttttttttttttttttttttttttttttttttttttttttttttttttD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KMmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmMK..","..KMMMMMmMMMMMmMMMMMmKKKKKKKKKKKKMMMMMmMMMMMmMMMMMMK..","..KMMMMMmMMMMMmMMMKKKBBBBBBBBBBBBKKKMMmMMMMMmMMMMMMK..","..KMmmmmmmmmmmmmKKBBBBBBBBBBBBBBBBBBKKmmmmmmmmmmmmMK..","..KMMmMMMMMmMMKKBBBBBBBBBBBBBBBBBBBBBBKKMmMMMMMmMMMK..","..KMMmMMMMMmMKBBBBBBBBBBBBBBBBBBBBBBBBBBKmMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBKBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBKYKBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBKBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBKBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBKKBBBKRKBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBKRRKBKRRRKBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBKRRKBKRRRKBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBKRRRKBKRyRRKBBBKKBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBKRyyRKRyyyRKBBKRRKBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBKRyyRKRyYyyRKBKRRRKBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBKRyyyRKRyYYyRRKRRyRKBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBKRyyyyRWWWWWWRKRyyyRKBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBKRyyyyyRWWWWWWyRyyyyyRKBBKmmmmmmmmMK..",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","KGLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK"],[".....KRRRKYYK.............................KSSSSSK.....","KKKKKKRRRKYYKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKSSSSSKKKKKK","DttttttttttttttttttttttttttttttttttttttttttttttttttttD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KMmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmMK..","..KMMMMMmMMMMMmMMMMMmKKKKKKKKKKKKMMMMMmMMMMMmMMMMMMK..","..KMMMMMmMMMMMmMMMKKKBBBBBBBBBBBBKKKMMmMMMMMmMMMMMMK..","..KMmmmmmmmmmmmmKKBBBBBBBBBBBBBBBBBBKKmmmmmmmmmmmmMK..","..KMMmMMMMMmMMKKBBBBBBBBBBBBBBBBBBBBBBKKMmMMMMMmMMMK..","..KMMmMMMMMmMKBBBBBBBBBBBBBBBBBBBBBBBBBBKmMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBKBBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBKyKBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBKBBBBBKBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBKRKBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBKRRKBBBKBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBKRRKBBKYKBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBBKRyRKBBBKBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBKKBBBBKRyyRKBKRKBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBKRRKBBKRRyyRKKRRKBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBKRRKBBKRyYyRKKRRRKBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBKRRRKBKRyYYyRKRyRRKBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBKRyyRKKRyYYYyRKRyyRKBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBKRyyyRKRyYYYyRKyyyRRKBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBKRyyyRKWWWWWWyRyyyyRKBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBKRyyyyyRWWWWWWyRyyyyyRKBBKmmmmmmmmMK..",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","KGLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK"],[".....KRRRKYYK.............................KSSSSSK.....","KKKKKKRRRKYYKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKSSSSSKKKKKK","DttttttttttttttttttttttttttttttttttttttttttttttttttttD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KMmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmMK..","..KMMMMMmMMMMMmMMMMMmKKKKKKKKKKKKMMMMMmMMMMMmMMMMMMK..","..KMMMMMmMMMMMmMMMKKKBBBBBBBBBBBBKKKMMmMMMMMmMMMMMMK..","..KMmmmmmmmmmmmmKKBBBBBBBBBBBBBBBBBBKKmmmmmmmmmmmmMK..","..KMMmMMMMMmMMKKBBBBBBBBBBBBBBBBBBBBBBKKMmMMMMMmMMMK..","..KMMmMMMMMmMKBBBBBBBBBBBBBBBBBBBBBBBBBBKmMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBKBBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBKRKBBBBBKBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBKRRKBBBBKYKBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBKRRKBBBBBKBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBKRyRKBBBBKBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBKRyyRKBBBKRKBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBKRyyRKBBKRRKBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBKRyYyRKBKRRKBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBKKBBBBKyYYyRKBKRyRKBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBKRRKBBKRyYYyRKKRyyRKBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBKRRRKBKRyYYYyRKRyyyRKBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBKRyRRKKRyYYYyRKRyyyRKBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBKRyyyRRRWWWWWWRRyyyyRKBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBKRyyyyRRWWWWWWyRyyyyyRKBBKmmmmmmmmMK..",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","KGLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK"],[".....KRRRKYYK.............................KSSSSSK.....","KKKKKKRRRKYYKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKSSSSSKKKKKK","DttttttttttttttttttttttttttttttttttttttttttttttttttttD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KMmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmMK..","..KMMMMMmMMMMMmMMMMMmKKKKKKKKKKKKMMMMMmMMMMMmMMMMMMK..","..KMMMMMmMMMMMmMMMKKKBBBBBBBBBBBBKKKMMmMMMMMmMMMMMMK..","..KMmmmmmmmmmmmmKKBBBBBBBBBBBBBBBBBBKKmmmmmmmmmmmmMK..","..KMMmMMMMMmMMKKBBBBBBBBBBBBBBBBBBBBBBKKMmMMMMMmMMMK..","..KMMmMMMMMmMKBBBBBBBBBBBBBBBBBBBBBBBBBBKmMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBBKBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBKyKBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBKBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBKKBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBKRYKBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBKRRKBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBKKBBBKRRRKBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBKRRKBBKRyRKBBBBBKKBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBKRRKBKRyyyRKBBBKRRKBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBKRRRKKRyyyRRKBBKRRKBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBKRyyRKKRyYyyRKBKRRRRKBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBKRyyyRKRYYYyRRKRRyyRKBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBKRyyyRRWWWWWWRKRyyyRKBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBKRyyyyyRWWWWWWyRyyyyyRKBBKmmmmmmmmMK..",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","KGLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK"],[".....KRRRKYYK.............................KSSSSSK.....","KKKKKKRRRKYYKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKSSSSSKKKKKK","DttttttttttttttttttttttttttttttttttttttttttttttttttttD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD","KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK","..KMmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmmMK..","..KMMMMMmMMMMMmMMMMMmKKKKKKKKKKKKMMMMMmMMMMMmMMMMMMK..","..KMMMMMmMMMMMmMMMKKKBBBBBBBBBBBBKKKMMmMMMMMmMMMMMMK..","..KMmmmmmmmmmmmmKKBBBBBBBBBBBBBBBBBBKKmmmmmmmmmmmmMK..","..KMMmMMMMMmMMKKBBBBBBBBBBBBBBBBBBBBBBKKMmMMMMMmMMMK..","..KMMmMMMMMmMKBBBBBBBBBBBBBBBBBBBBBBBBBBKmMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBBBBBBBBBBKBBBBBBBBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBBBBBBBBBKKYKBBBBBBBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBBBBBBBBKRRKBBBBBBBBBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBBBBKBBBBKRRKBBBBBBBBBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBBBKRKBBBKRRKBBBBBBBBBBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBBBKRRKBKRyyRKBBBKKBBBBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBBBBKRRKBKRyyRKBBKRRKBBBBBKmmmmmmmmMK..","..KMMMMMmMMMKBBBBBKRyRKBKRyyyRKBKRRKBBBBBKMMmMMMMMMK..","..KMMMMMmMMMKBBBBBKRyyRKRyYYyRKBKRRRKBBBBKMMmMMMMMMK..","..KMmmmmmmmmKBBBBKRyyyRKRyYYyRRKRyyRKBBBBKmmmmmmmmMK..","..KMMmMMMMMmKBBBBKRyyyRKRyYYYyRKRyyyRKBBBKMMMMMmMMMK..","..KMMmMMMMMmKBBBBKRyyyyRWWWWWWRKRyyyRKBBBKMMMMMmMMMK..","..KMmmmmmmmmKBBBKRyyyyyRWWWWWWyRyyyyyRKBBKmmmmmmmmMK..",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","KGLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK","KGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGK"]],"feeding":[["..............","..............","KKKKKKKKKKKKKK","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","WWWWWWWWWWWWWR","WWWWWWWWWWWWWR","RWWWWWWWWWWWWW","RWWWWWWWWWWWWW","KKKKKKKKKKKKKR"]],"bubble_machine":[[".........KhccK..KKKKK.........",".....KKKKKcccK.KPPPPPK........","....KYYYYKcccKKPPcccPPK.......","....KYYYYYKKKKPPchcccPPK......","...KAAAAAAAK.KPchcccUUPK......","..KAWWAAAAAAKKPccccUUcPK......","..KAWAAAAAAAKKPcccUUccPK......","..KAWAAAAAAAKKPPcUUccPPK......","..KAVVVVVVVAK.KPPUccPPK.......","..KAUUUUUUUAK..KPPPPPK........","..KAUUUUUUUAK...KKDKK.........","..KAUUUUUUUAKKKKKKKKKKKKKKKK..",".KSKKKKKKKKKSSSSSSSSSSSSSSSSK.","KSSccccccccccccccccKKKKKcccSSK","KSSSSSSSSWWWSSSSSSKKKAAAKSSSSK","KSSWWWWSSWhWSYSSSKAAaaaKKKSSSK","KSWhcccWSWWWSYSSKKcWaccccAKSSK","KSWccccWSSSSSSSKAKcaccaaWAKKSK","KSWccccWSWWWSSSKAacaDYccaaKKSK","KSWccccWWhccWSSKAaccYYaccaAKSK","KSSWWWWSWcccWSSKKaaccacacaAKSK","KSSSSSSSWcccWSSKKAWaaccacKAKSK","KSSSSSSSSWWWSSSSKAccccaWcKKSSK","KSSSSSSSSSSSSSSSSKKKaaaAAKSSSK","KSaaaaaaaaaaaaaaaaKAAAKKKaaaSK",".KSSSSSSSSSSSSSSSSSKKKKKSSSSK.","..KKKKKKKKKKKKKKKKKKKKKKKKKK..","..KDDDDDK............KDDDDDK..","...KKKKK..............KKKKK..."],[".........KhccK..KKKKK.........",".....KKKKKcccK.KPPPPPK........","....KYYYYKcccKKPPcccPPK.......","....KYYYYYKKKKPPchcccPPK......","...KAAAAAAAK.KPchcccUUPK......","..KAWWAAAAAAKKPccccUUcPK......","..KAWAAAAAAAKKPcccUUccPK......","..KAWAAAAAAAKKPPcUUccPPK......","..KAVVVVVVVAK.KPPUccPPK.......","..KAUUUUUUUAK..KPPPPPK........","..KAUUUUUUUAK...KKDKK.........","..KAUUUUUUUAKKKKKKKKKKKKKKKK..",".KSKKKKKKKKKSSSSSSSSSSSSSSSSK.","KSSccccccccccccccccKKKKKcccSSK","KSSSSSSSSWWWSSSSSSKKKAAAKSSSSK","KSSWWWWSSWhWSYSSSKAAcWaKKKSSSK","KSWhcccWSWWWSYSSKKacWaacaAKSSK","KSWccccWSSSSSSSKAKccaccccAKKSK","KSWccccWSWWWSSSKAaacDYaaWcKKSK","KSWccccWWhccWSSKAWacYYccaWAKSK","KSSWWWWSWcccWSSKKcWaacacaaAKSK","KSSSSSSSWcccWSSKKAccccaccKAKSK","KSSSSSSSSWWWSSSSKAacaaWcaKKSSK","KSSSSSSSSSSSSSSSSKKKaWcAAKSSSK","KSaaaaaaaaaaaaaaaaKAAAKKKaaaSK",".KSSSSSSSSSSSSSSSSSKKKKKSSSSK.","..KKKKKKKKKKKKKKKKKKKKKKKKKK..","..KDDDDDK............KDDDDDK..","...KKKKK..............KKKKK..."],[".........KhccK..KKKKK.........",".....KKKKKcccK.KPPPPPK........","....KYYYYKcccKKPPcccPPK.......","....KYYYYYKKKKPPchcccPPK......","...KAAAAAAAK.KPchcccUUPK......","..KAWWAAAAAAKKPccccUUcPK......","..KAWAAAAAAAKKPcccUUccPK......","..KAWAAAAAAAKKPPcUUccPPK......","..KAVVVVVVVAK.KPPUccPPK.......","..KAUUUUUUUAK..KPPPPPK........","..KAUUUUUUUAK...KKDKK.........","..KAUUUUUUUAKKKKKKKKKKKKKKKK..",".KSKKKKKKKKKSSSSSSSSSSSSSSSSK.","KSSccccccccccccccccKKKKKcccSSK","KSSSSSSSSWWWSSSSSSKKKAAAKSSSSK","KSSWWWWSSWhWSYSSSKAAaccKKKSSSK","KSWhcccWSWWWSYSSKKaaccaaaAKSSK","KSWccccWSSSSSSSKAKaccaacaAKKSK","KSWccccWSWWWSSSKAcaaDYcccaKKSK","KSWccccWWhccWSSKAccaYYcaccAKSK","KSSWWWWSWcccWSSKKacccccaacAKSK","KSSSSSSSWcccWSSKKAacaaccaKAKSK","KSSSSSSSSWWWSSSSKAaaaccaaKKSSK","KSSSSSSSSSSSSSSSSKKKccaAAKSSSK","KSaaaaaaaaaaaaaaaaKAAAKKKaaaSK",".KSSSSSSSSSSSSSSSSSKKKKKSSSSK.","..KKKKKKKKKKKKKKKKKKKKKKKKKK..","..KDDDDDK............KDDDDDK..","...KKKKK..............KKKKK..."]],"bubble":[["...hhhh...",".cc....cc.",".c.h....c.","c.hh.....c","c........c","c........c","P......h.c",".P......c.",".PP....Uc.","...UUUU..."],["h....h....",".....c....","..........","..........","..........","hc.......c","..........","..........","..........",".....c...."]],"bubble_small":[["..hhhc..",".c....c.","c..h...c","c.hh...c","c....h.c","P......c",".P....c.","..UUUU.."]],"bone":[[".KKK....KKK.","KWWWKKKKWWWK",".KWWWWWWWWK.",".KWWWWWWWLK.","KWWLKKKKWLLK",".KKK....KKK."]],"fish":[["...KKKKK.....","..KSSSSSK..KK",".KSWBSSSSKKSK","KSSSSSSSSSSSK",".KSAAASSSKKSK","..KSSSSSK..KK","...KKKKK....."]],"drumstick":[["..KKKKK.",".KMyMMMK","KMyMMMMK","KMMMMMmK","KMMMMmmK",".KMMmmK.","..KKKK..","...KWK..","..KWWWK.","..KWKWK.","...K.K.."]],"biscuit":[["..KKKK..",".KTTTTK.","KTtTTtTK","KTTTTTTK","KTTtTTtK",".KTTTTK.","..KKKK.."]],"chocolate":[["KKKKKKKK","KDmDKDmK","KmDDKmDK","KKKKKKKK","KDmDKDmK","KmDDKmDK","KKKKKKKK","KRRRRRRK","KRWRRWRK","KKKKKKKK"]],"grapes":[[".....K.KK...",".....KtEeK..","......KKK...",".KKK.KKKKKK.","KUVVKUVVKVVK","KVVvKVVvKVvK","KVvvKVvvKvvK",".KKUVVKUVVK.","..KVVvKVVvK.","..KVvvKVvvK.","...KKUVVKK..","....KVVvK...","....KVvvK...",".....KKK...."]],"onion":[["....KK..","...KEK..","..KKEKK.",".KLVLVLK","KLVLLVLK","KLVLLVLK","KLVLLVLK",".KLVVLK.","..KKKK..","...KtK.."]],"chime":[["..KKKKKKKKKKK...",".KDDDDDDDDDDDK..",".KDDDDKDDDDDDDK.","..KKKKKKKKKKDDK.",".....KKK...KDDK.",".....KKK...KDDK.",".....KKK...KDDK.",".....KKK...KDDK.","...KKKKKKKKKDDK.","..KTTTTTTTTKDDK.","...KKKKKKKKKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKKKKDDK.","...KKKAaK..KDDK.",".....KAaK..KDDK.",".....KAaK..KDDK.",".....KKK...KDDK.",".....KKK...KDDK.","....KKKKK..KDDK.","...KPPPPPK.KDDK.","...KPWWWPK.KDDK.","...KPWWWPK.KDDK.","...KPPPPPK.KDDK.","...KPPPPPK.KDDK.","...KPPPPPK.KDDK.","....KKKKK..KDDK.","...........KDDK.","...........KDDK.","........KKKKDDKK",".......KttttDDtt",".......Ktttttttt",".......Ktttttttt"],["..KKKKKKKKKKK...",".KDDDDDDDDDDDK..",".KDDDDKDDDDDDDK.","..KKKKKKKKKKDDK.",".....KKK...KDDK.",".....KKK...KDDK.",".....KKK...KDDK.",".....KKK...KDDK.","...KKKKKKKKKDDK.","..KTTTTTTTTKDDK.","...KKKKKKKKKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKAaKDDK.","..KAaKAaKKKKDDK.","...KKKAaK..KDDK.",".....KAaK..KDDK.",".....KAaK..KDDK.","......KKK..KDDK.","......KKK..KDDK.",".....KKKKK.KDDK.","....KPPPPPKKDDK.","....KPWWWPKKDDK.","....KPWWWPKKDDK.","....KPPPPPKKDDK.","....KPPPPPKKDDK.","....KPPPPPKKDDK.",".....KKKKK.KDDK.","...........KDDK.","...........KDDK.","........KKKKDDKK",".......KttttDDtt",".......Ktttttttt",".......Ktttttttt"],["..KKKKKKKKKKK...",".KDDDDDDDDDDDK..",".KDDDDKDDDDDDDK.","..KKKKKKKKKKDDK.",".....KKK...KDDK.",".....KKK...KDDK.",".....KKK...KDDK.","......KKK..KDDK.","....KKKKKKKKDDK.","...KTTTTTTTTKDK.","....KKKKKKKKDDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKAaKDK.","...KAaKAaKKKDDK.","....KKKAaK.KDDK.","......KAaK.KDDK.","......KAaKKKDDK.",".......KKKKKDDK.","........KKKKDDK.",".......KKKKKDDK.","......KPPPPPKDK.","......KPWWWPKDK.","......KPWWWPKDK.","......KPPPPPKDK.","......KPPPPPKDK.","......KPPPPPKDK.",".......KKKKKDDK.","...........KDDK.","...........KDDK.","........KKKKDDKK",".......KttttDDtt",".......Ktttttttt",".......Ktttttttt"],["..KKKKKKKKKKK...",".KDDDDDDDDDDDK..",".KDDDDKDDDDDDDK.","..KKKKKKKKKKDDK.",".....KKK...KDDK.",".....KKK...KDDK.",".....KKK...KDDK.","....KKK....KDDK.","..KKKKKKKK.KDDK.",".KTTTTTTTTKKDDK.","..KKKKKKKK.KDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKAaKKDDK.",".KAaKAaKKK.KDDK.","..KKKAaK...KDDK.","...KKAaK...KDDK.","...KKAaK...KDDK.","...KKKK....KDDK.","...KKK.....KDDK.","..KKKKK....KDDK.",".KPPPPPK...KDDK.",".KPWWWPK...KDDK.",".KPWWWPK...KDDK.",".KPPPPPK...KDDK.",".KPPPPPK...KDDK.",".KPPPPPK...KDDK.","..KKKKK....KDDK.","...........KDDK.","...........KDDK.","........KKKKDDKK",".......KttttDDtt",".......Ktttttttt",".......Ktttttttt"]],"doghouse":[["......................KRRK......................",".....................KRRRRK.....................","....................KRRRRRRK....................","..................KKRRRRRRRRKK..................",".................KRRRRRRRRRRRRK.................","................KRRRRRRRRRRRRRRK................","...............KRRRRRRRRRRRRRRRRK...............",".............KKRRRoooooooooooooRRKK.............","............KRRRRRRWWWWWWWWWWRRRRRRK............","...........KRRRRRRRWWYYYYYYWWRRRRRRRK...........",".........KKRRRRRRRRWWYYYYYYWWRRRRRRRRKK.........","........KRRRRRoooooWWWWWWWWWWooooooRRRRK........",".......KRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRK.......","......KRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRK......","....KKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRKK....","...KRRRRRRoooooooooooooooooooooooooooooRRRRRK...",".KKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRKK.","KRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRK","KRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRK",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.","...KTTTTTTTTKBBBBBBBBBBBBBBBBBBBBBBKTTTTTTTTK...","...KTTTTTTTKBBBBBBBBBBBBBBBBBBBBBBBBKTTTTTTTK...","...KTtttttKBBBBBBBBBBBBBBBBBBBBBBBBBBKtttttTK...","...KTTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTtttKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKtttTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTtttKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKtttTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTtttKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKtttTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTtttKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKtttTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTtttKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKtttTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTTTTKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKTTTTK...","...KTtttKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKtttTK...","...KTTTKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKTTTK...","...KTTKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKTTK...","...KTtKMMssssssssssssssssssssssssssssssMMKtTK...","...KTTKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKTTK...","...KTTKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKTTK...","...KTTKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKTTK...","....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...."]],"doghouse_front":[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................",".......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......","......KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK......","......KMMssssssssssssssssssssssssssssssMMK......","......KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK......","......KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK......","......KMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMK......",".......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......."]],"swing":[["...KKKKKKKKKKKKKKKKKKKKKKKKKK...","..KTTTTTTTTTTTTTTTTTTTTTTTTTTK..","..KttttttttttttttttttttttttttK..","..KttttttttKttttttttKttttttttK..","...KtttKKKKDKKKKKKKKDKKKKtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","..KttttK..KDK......KDK..KttttK..","..KttttK..KDK......KDK..KttttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..",".KttttK...KDK......KDK...KtttK..",".KttttK...KDK......KDK...KttttK.",".KtttK....KDK......KDK...KttttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KKKKKKKKKKKK....KtttK.",".KtttK...KRRRRRRRRRRRRK...KtttK.",".KtttK...KooooooooooooK...KtttK.","KttttK....KKKKKKKKKKKK....KttttK","KttttK....................KttttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK"],["...KKKKKKKKKKKKKKKKKKKKKKKKKK...","..KTTTTTTTTTTTTTTTTTTTTTTTTTTK..","..KttttttttttttttttttttttttttK..","..KttttttttKttttttttKttttttttK..","...KtttKKKKDKKKKKKKKDKKKKtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","..KttttK...KDK......KDK.KttttK..","..KttttK...KDK......KDK.KttttK..","..KtttK....KDK......KDK..KtttK..","..KtttK....KDK......KDK..KtttK..","..KtttK....KDK......KDK..KtttK..","..KtttK....KDK......KDK..KtttK..","..KtttK....KDK......KDK..KtttK..","..KtttK....KDK......KDK..KtttK..","..KtttK.....KDK......KDK.KtttK..","..KtttK.....KDK......KDK.KtttK..","..KtttK.....KDK......KDK.KtttK..",".KttttK.....KDK......KDK.KtttK..",".KttttK.....KDK......KDK.KttttK.",".KtttK......KDK......KDK.KttttK.",".KtttK......KDK......KDK..KtttK.",".KtttK......KDK......KDK..KtttK.",".KtttK.......KDK......KDK.KtttK.",".KtttK.......KDK......KDK.KtttK.",".KtttK.......KDK......KDK.KtttK.",".KtttK.......KKKKKKKKKKKK.KtttK.",".KtttK......KRRRRRRRRRRRRKKtttK.",".KtttK......KooooooooooooKKtttK.",".KtttK.......KKKKKKKKKKKK.KtttK.","KttttK....................KttttK","KttttK....................KttttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK"],["...KKKKKKKKKKKKKKKKKKKKKKKKKK...","..KTTTTTTTTTTTTTTTTTTTTTTTTTTK..","..KttttttttttttttttttttttttttK..","..KttttttttKttttttttKttttttttK..","...KtttKKKKDKKKKKKKKDKKKKtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","..KttttK..KDK......KDK..KttttK..","..KttttK..KDK......KDK..KttttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..","..KtttK...KDK......KDK...KtttK..",".KttttK...KDK......KDK...KtttK..",".KttttK...KDK......KDK...KttttK.",".KtttK....KDK......KDK...KttttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KDK......KDK....KtttK.",".KtttK....KKKKKKKKKKKK....KtttK.",".KtttK...KRRRRRRRRRRRRK...KtttK.",".KtttK...KooooooooooooK...KtttK.","KttttK....KKKKKKKKKKKK....KttttK","KttttK....................KttttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK"],["...KKKKKKKKKKKKKKKKKKKKKKKKKK...","..KTTTTTTTTTTTTTTTTTTTTTTTTTTK..","..KttttttttttttttttttttttttttK..","..KttttttttKttttttttKttttttttK..","...KtttKKKKDKKKKKKKKDKKKKtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","...KtttK..KDK......KDK..KtttK...","..KttttK.KDK......KDK...KttttK..","..KttttK.KDK......KDK...KttttK..","..KtttK..KDK......KDK....KtttK..","..KtttK..KDK......KDK....KtttK..","..KtttK..KDK......KDK....KtttK..","..KtttK..KDK......KDK....KtttK..","..KtttK..KDK......KDK....KtttK..","..KtttK..KDK......KDK....KtttK..","..KtttK.KDK......KDK.....KtttK..","..KtttK.KDK......KDK.....KtttK..","..KtttK.KDK......KDK.....KtttK..",".KttttK.KDK......KDK.....KtttK..",".KttttK.KDK......KDK.....KttttK.",".KtttK..KDK......KDK.....KttttK.",".KtttK..KDK......KDK......KtttK.",".KtttK..KDK......KDK......KtttK.",".KtttK.KDK......KDK.......KtttK.",".KtttK.KDK......KDK.......KtttK.",".KtttK.KDK......KDK.......KtttK.",".KtttK.KKKKKKKKKKKK.......KtttK.",".KtttKKRRRRRRRRRRRRK......KtttK.",".KtttKKooooooooooooK......KtttK.",".KtttK.KKKKKKKKKKKK.......KtttK.","KttttK....................KttttK","KttttK....................KttttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK","KtttK......................KtttK"]],"pool":[["...............KKKKKKKKKKKKKKKKKK...............","..........KKKKKWWWRRRRRWWWWWRRRRRKKKKK..........","......KKKKRRRWWWKKKKKKKKKKKKKKKKRWWWWWKKKK......","....KKWWRRKKKKKKSSSSSSSSSSSSSSSSKKKKKKRRRRKK....","...KWWWWKKSSSSSSSSSSSSSScccSSSSSSSSSSSKKRRRWK...","..KWWWKKSScccSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRWWK..",".KRWWKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSScccSSSKWWWK.","KRRWKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSKWWWK","KRRWKSSSSSSSSSSSSSSSSSSSSSSSSSScccSSSSSSSSSKWWWK",".KRWWKSSSSSSSSSScccSSSSSSSSSSSSSSSSSSSSSSSKWWWK.","..KWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRWWK..","...KWWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRRRWK...","....KKWWRRKKKKKKSSSSSSSSSSSSSSSSKKKKKKRRRRKK....","......KKKKRRRWWWKKKKKKKKKKKKKKKKRWWWWWKKKK......","..........KKKKKWWWRRRRRWWWWWRRRRRKKKKK..........","...............KKKKKKKKKKKKKKKKKK..............."],["...............KKKKKKKKKKKKKKKKKK...............","..........KKKKKWWWRRRRRWWWWWRRRRRKKKKK..........","......KKKKRRRWWWKKKKKKKKKKKKKKKKRWWWWWKKKK......","....KKWWRRKKKKKKSSSSSSSSSSSSSSSSKKKKKKRRRRKK....","...KWWWWKKSSSSSSSSSSSSSSSScccSSSSSSSSSKKRRRWK...","..KWWWKKSSSScccSSSSSSSSSSSSSSSSSSSSSSSSSKKRWWK..",".KRWWKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSScccSKWWWK.","KRRWKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSKWWWK","KRRWKSSSSSSSSSSSSSSSSSSSSSSSSSSSScccSSSSSSSKWWWK",".KRWWKSSSSSSSSSSSScccSSSSSSSSSSSSSSSSSSSSSKWWWK.","..KWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRWWK..","...KWWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRRRWK...","....KKWWRRKKKKKKSSSSSSSSSSSSSSSSKKKKKKRRRRKK....","......KKKKRRRWWWKKKKKKKKKKKKKKKKRWWWWWKKKK......","..........KKKKKWWWRRRRRWWWWWRRRRRKKKKK..........","...............KKKKKKKKKKKKKKKKKK..............."]],"pool_front":[["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","KRRWKSSSSSSSSSSSSSSSSSSSSSSSSSScccSSSSSSSSSKWWWK",".KRWWKSSSSSSSSSScccSSSSSSSSSSSSSSSSSSSSSSSKWWWK.","..KWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRWWK..","...KWWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRRRWK...","....KKWWRRKKKKKKSSSSSSSSSSSSSSSSKKKKKKRRRRKK....","......KKKKRRRWWWKKKKKKKKKKKKKKKKRWWWWWKKKK......","..........KKKKKWWWRRRRRWWWWWRRRRRKKKKK..........","...............KKKKKKKKKKKKKKKKKK..............."],["................................................","................................................","................................................","................................................","................................................","................................................","................................................","................................................","KRRWKSSSSSSSSSSSSSSSSSSSSSSSSSSSScccSSSSSSSKWWWK",".KRWWKSSSSSSSSSSSScccSSSSSSSSSSSSSSSSSSSSSKWWWK.","..KWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRWWK..","...KWWWWKKSSSSSSSSSSSSSSSSSSSSSSSSSSSSKKRRRWK...","....KKWWRRKKKKKKSSSSSSSSSSSSSSSSKKKKKKRRRRKK....","......KKKKRRRWWWKKKKKKKKKKKKKKKKRWWWWWKKKK......","..........KKKKKWWWRRRRRWWWWWRRRRRKKKKK..........","...............KKKKKKKKKKKKKKKKKK..............."]],"seesaw":[["....................................................","....................................................","....................................................","........KKK..............................KKK........",".......KDDDK............................KDDDK.......","........KDK..............................KDK........",".KKKKKKKKDKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKDKKKKKKKK.","KOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOK","KooooooooooooooooooooooooooooooooooooooooooooooooooK",".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.",".......................KttttK.......................","......................KttttttK......................","......................KttttttK......................","...................KKKttttttttKKK...................","..................KttttttttttttttK..................","...................KttttttttttttK..................."],["....................................................",".........................................KKK........","........................................KDDDK.....K.",".........................................KDKKKKKKKOK","....................................KKKKKKDOOOOOOOoK","........KKK..................KKKKKKKOOOOOOOoooooooK.",".......KDDDK...........KKKKKKOOOOOOOoooooooKKKKKKK..","........KDK.....KKKKKKKOOOOOOoooooooKKKKKKK.........","........KDKKKKKKOOOOOOOooooooKKKKKKK................","..KKKKKKKOOOOOOOoooooooKKKKKK.......................",".KOOOOOOOoooooooKKKKKKKKttttK.......................","KOoooooooKKKKKKK......KttttttK......................","KoKKKKKKK.............KttttttK......................",".K.................KKKttttttttKKK...................","..................KttttttttttttttK..................","...................KttttttttttttK..................."],["....................................................","........KKK.........................................",".K.....KDDDK........................................","KOKKKKKKKDK.........................................","KoOOOOOOODKKKKKK....................................",".KoooooooOOOOOOOKKKKKKK..................KKK........","..KKKKKKKoooooooOOOOOOOKKKKKK...........KDDDK.......",".........KKKKKKKoooooooOOOOOOKKKKKKK.....KDK........","................KKKKKKKooooooOOOOOOOKKKKKKDK........",".......................KKKKKKoooooooOOOOOOOKKKKKKK..",".......................KttttKKKKKKKKoooooooOOOOOOOK.","......................KttttttK......KKKKKKKoooooooOK","......................KttttttK.............KKKKKKKoK","...................KKKttttttttKKK.................K.","..................KttttttttttttttK..................","...................KttttttttttttK..................."]],"slide":[["KaaaaaaK........................................","KaKKKKK.........................................","KaK.............................................","KaK.............................................","KaKKKKKKKKKKKKKK................................","KRRRRRRRRRRRRRRRK...............................","KRRRRRRRRRRRRRRRKK..............................","KoooooooooooooooKsK.............................",".KKKKKKKKKKKKKKKYYsK............................",".KaaK....KaaKYYYYYYsK...........................",".KaaK....KaaKyYYYYYYsK..........................",".KaaKKKKKKaaKKyYYYYYYsK.........................",".KaaAAAAAAaaK.KyYYYYYYsK........................",".KaaKKKKKKaaK..KyYYYYYYsK.......................",".KaaK....KaaK...KyYYYYYYsK......................",".KaaK....KaaK....KyYYYYYYsK.....................",".KaaKKKKKKaaK.....KyYYYYYYsK....................",".KaaAAAAAAaaK......KyYYYYYYsKK..................",".KaaKKKKKKaaK.......KyYYYYYYssK.................",".KaaK....KaaK........KyYYYYYYYsK................",".KaaK....KaaK.........KyYYYYYYYsK...............",".KaaKKKKKKaaK..........KyYYYYYYYsK..............",".KaaAAAAAAaaK...........KyYYYYYYYsK.............",".KaaKKKKKKaaK............KyYYYYYYYsK............",".KaaK....KaaK.............KyyYYYYYYsK...........",".KaaK....KaaK..............KKyYYYYYYsK..........",".KaaKKKKKKaaK................KyYYYYYYsK.........",".KaaAAAAAAaaK................KayYYYYYYsK........",".KaaKKKKKKaaK................KaayYYYYYYsK.......",".KaaK....KaaK................KaaayYYYYYYsK......",".KaaK....KaaK................KaaaKyYYYYYYsK.....",".KaaKKKKKKaaK................KaaaKKyYYYYYYsK....",".KaaAAAAAAaaK................KaaaK.KyYYYYYYsKKK.",".KaaKKKKKKaaK................KaaaK..KyYYYYYYYYYK",".KaaK....KaaK................KaaaK...KyYYYYYYYYK",".KaaK....KaaK................KaaaK....KyYYYYYYYK",".KaaKKKKKKaaK................KaaaK.....KyYYYYYYK",".KaaAAAAAAaaK................KaaaK......KyKKKKK.",".KaaKKKKKKaaK................KaaaK.......K......",".KaaK....KaaK................KaaaK.............."]],"hammock":[["............................................................",".KKKK..................................................KKKK.","KTTTTK................................................KTTTTK","KttttK................................................KttttK","KtttKDK..............................................KDKtttK","KttttKDK............................................KDKttttK","KttttKDK............................................KDKttttK","KttttKKDK..........................................KDKKttttK","KttttKKDK..........................................KDKKttttK","KttttK.KWKK......................................KKRK.KttttK","KttttK.KWRRKK..................................KKWWRK.KttttK","KttttK.KWRRRWKKK............................KKKRWWWRK.KttttK","KttttK.KLRRRWWWRKK........................KKWRRRWWWPK.KttttK","KttttK..KPPRWWWRRRKKK..................KKKWWWRRRWLLK..KttttK","KttttK...KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK...KttttK","KttttK.....KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK.....KttttK","KttttK.......KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK.......KttttK","KttttK..........KKLLLRRRWWWRRRWWWRRRWWWPPPKK..........KttttK","KttttK............KKKPPPLWWRRRWWWRRPLLLKKK............KttttK","KttttK...............KKKKLLPPPLLLPPKKKK...............KttttK","KttttK...................KKKKKKKKKK...................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK"],["............................................................",".KKKK..................................................KKKK.","KTTTTK................................................KTTTTK","KttttK................................................KttttK","KtttKDK..............................................KDKtttK","KttttKDK.............................................KDKtttK","KttttKKDK...........................................KDKttttK","KttttKKDK...........................................KDKttttK","KttttK.KDK.........................................KKKKttttK","KttttK..KWKK......................................KKRKKttttK","KttttK..KWRRKK..................................KKWWRKKttttK","KttttK..KWRRRWKKK............................KKKRWWWRKKttttK","KttttK..KLRRRWWWRKK........................KKWRRRWWWPKKttttK","KttttK...KPPRWWWRRRKKK..................KKKWWWRRRWLLK.KttttK","KttttK....KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK..KttttK","KttttK......KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK....KttttK","KttttK........KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK......KttttK","KttttK...........KKLLLRRRWWWRRRWWWRRRWWWPPPKK.........KttttK","KttttK.............KKKPPPLWWRRRWWWRRPLLLKKK...........KttttK","KttttK................KKKKLLPPPLLLPPKKKK..............KttttK","KttttK....................KKKKKKKKKK..................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK"],["............................................................",".KKKK..................................................KKKK.","KTTTTK................................................KTTTTK","KttttK................................................KttttK","KtttKDK..............................................KDKtttK","KttttKDK............................................KDKttttK","KttttKDK............................................KDKttttK","KttttKKDK..........................................KDKKttttK","KttttKKDK..........................................KDKKttttK","KttttK.KWKK......................................KKRK.KttttK","KttttK.KWRRKK..................................KKWWRK.KttttK","KttttK.KWRRRWKKK............................KKKRWWWRK.KttttK","KttttK.KLRRRWWWRKK........................KKWRRRWWWPK.KttttK","KttttK..KPPRWWWRRRKKK..................KKKWWWRRRWLLK..KttttK","KttttK...KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK...KttttK","KttttK.....KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK.....KttttK","KttttK.......KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK.......KttttK","KttttK..........KKLLLRRRWWWRRRWWWRRRWWWPPPKK..........KttttK","KttttK............KKKPPPLWWRRRWWWRRPLLLKKK............KttttK","KttttK...............KKKKLLPPPLLLPPKKKK...............KttttK","KttttK...................KKKKKKKKKK...................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK"],["............................................................",".KKKK..................................................KKKK.","KTTTTK................................................KTTTTK","KttttK................................................KttttK","KtttKDK..............................................KDKtttK","KtttKDK.............................................KDKttttK","KttttKDK...........................................KDKKttttK","KttttKDK...........................................KDKKttttK","KttttKKKK.........................................KDK.KttttK","KttttKKWKK......................................KKRK..KttttK","KttttKKWRRKK..................................KKWWRK..KttttK","KttttKKWRRRWKKK............................KKKRWWWRK..KttttK","KttttKKLRRRWWWRKK........................KKWRRRWWWPK..KttttK","KttttK.KPPRWWWRRRKKK..................KKKWWWRRRWLLK...KttttK","KttttK..KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK....KttttK","KttttK....KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK......KttttK","KttttK......KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK........KttttK","KttttK.........KKLLLRRRWWWRRRWWWRRRWWWPPPKK...........KttttK","KttttK...........KKKPPPLWWRRRWWWRRPLLLKKK.............KttttK","KttttK..............KKKKLLPPPLLLPPKKKK................KttttK","KttttK..................KKKKKKKKKK....................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK","KttttK................................................KttttK"]],"hammock_front":[["............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","........K..........................................K........",".......KWKK......................................KKRK.......",".......KWRRKK..................................KKWWRK.......",".......KWRRRWKKK............................KKKRWWWRK.......",".......KLRRRWWWRKK........................KKWRRRWWWPK.......","........KPPRWWWRRRKKK..................KKKWWWRRRWLLK........",".........KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK.........","...........KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK...........",".............KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK.............","................KKLLLRRRWWWRRRWWWRRRWWWPPPKK................","..................KKKPPPLWWRRRWWWRRPLLLKKK..................",".....................KKKKLLPPPLLLPPKKKK.....................",".........................KKKKKKKKKK.........................","............................................................","............................................................","............................................................","............................................................","............................................................"],["............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................",".........K..........................................K.......","........KWKK......................................KKRK......","........KWRRKK..................................KKWWRK......","........KWRRRWKKK............................KKKRWWWRK......","........KLRRRWWWRKK........................KKWRRRWWWPK......",".........KPPRWWWRRRKKK..................KKKWWWRRRWLLK.......","..........KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK........","............KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK..........","..............KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK............",".................KKLLLRRRWWWRRRWWWRRRWWWPPPKK...............","...................KKKPPPLWWRRRWWWRRPLLLKKK.................","......................KKKKLLPPPLLLPPKKKK....................","..........................KKKKKKKKKK........................","............................................................","............................................................","............................................................","............................................................","............................................................"],["............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","........K..........................................K........",".......KWKK......................................KKRK.......",".......KWRRKK..................................KKWWRK.......",".......KWRRRWKKK............................KKKRWWWRK.......",".......KLRRRWWWRKK........................KKWRRRWWWPK.......","........KPPRWWWRRRKKK..................KKKWWWRRRWLLK........",".........KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK.........","...........KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK...........",".............KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK.............","................KKLLLRRRWWWRRRWWWRRRWWWPPPKK................","..................KKKPPPLWWRRRWWWRRPLLLKKK..................",".....................KKKKLLPPPLLLPPKKKK.....................",".........................KKKKKKKKKK.........................","............................................................","............................................................","............................................................","............................................................","............................................................"],["............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................","............................................................",".......K..........................................K.........","......KWKK......................................KKRK........","......KWRRKK..................................KKWWRK........","......KWRRRWKKK............................KKKRWWWRK........","......KLRRRWWWRKK........................KKWRRRWWWPK........",".......KPPRWWWRRRKKK..................KKKWWWRRRWLLK.........","........KKPLWWRRRWWWKKKK..........KKKKRRRWWWRRPLKK..........","..........KKLLPRRWWWRRRWKKKKKKKKKKRWWWRRRWWLPPKK............","............KKKPPWWWRRRWWWRRRWWWRRRWWWRRRLLKKK..............","...............KKLLLRRRWWWRRRWWWRRRWWWPPPKK.................",".................KKKPPPLWWRRRWWWRRPLLLKKK...................","....................KKKKLLPPPLLLPPKKKK......................","........................KKKKKKKKKK..........................","............................................................","............................................................","............................................................","............................................................","............................................................"]],"treehouse":[[".................KKKEEEEEEEEEEKKK...................","...............KKEEEEEEEEEEEEEEEEKK.................","..............KEEEEEEEEEEEEEEEEEEEEKK...............","..........KKKKEEEEEEEEEEEEEEEEEEgggggKK.............","........KKggggggEEEEEEEEEEEEEEgggggggggK............",".......KggggggggggEEEEEEEEEEEEgggggggggEKK..........",".......KggggggggggEEEEEEEEEEEEEEgggggEEEEEK.........",".......KggggggggggEEEEEEEEEEEEEEEEEEEEEEEEEK........",".......KEEggggggEEEEEEEEEEEEEEEEEEEEEEEEEEEEK.......","......KEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEK......",".....KEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEK.....",".....KEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEKK....","....KEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEK...","....KEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEK..","...KEEEEEEEEEEEEEEKKEEEEEEEEEEEEEEEEEEEEEgggggEEEEK.","..KEEEEEEEEEEEEEEKRRKEEEEEEEEEEEEEEEEEEEgggggggEEEK.",".KEEgggggEEEEEEEKRRRRKEEEEEEEEEEEEEEEEEEgggggggEEEEK","KEEgggggggEEEEEKRRRRRRKEEEEEEEEEEEEEEEEEEgggggEEEEEK","KEEgggggggEEEEKRRRRPRRRKKEEEEEEEEEEEEEEEEEEEEEEEEEEE","KEEEgggggEEEEKRRRRPRRRRRRKEEEEEEEEEEEEEEEEEEEEEEEEEE","EEEEEEEEEEEKKRRRPPRRRRRRRRKEEEEEEEEEEEEEEEEEEEEEEEEE","EEEEEEEEEEKRRRRPRRRRRRRRRRRKEEEEEEEEEEEEEEEEEEEEEEEE","EEEEEEEEEKRRRRPRRRRRRRRRRRRRKEEEEEEEEEEEEEEEEEEEEEEE","EEEEEEEEKRRRRPRRRRRRRRRRRRRRRKKEEEEEEEEEEEEEEEEEEEEE","EEEEEEEKRRRPPRRRRRRRRRRRRRRRRRRKEEEEEEEEEEEEEEEEEEEE","EEEEEEKRRRPRRRRRRRRRRRRRRRRRRRRRKEEEEEEEEEEEEEEEEEEE","KEEEEKRRRPRRRRRRRRRRRRRRRRRRRRRRRKKEEeeeeeeeeEEEEEEK","KEEEKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRKeeeeeeeeeeeEEEEK","KEEEKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRKeeeeeeeeeeeeEEK.",".KEEEKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKeeeeeeeeeeeeeEEK.","..KEEEKMmmmSSSWSSSmmmmmmmmmmmmmMKEEeeeeeeeeeeeeEEK..","...KEEKMMMMSSSWSSSMMMMMMMMMMMMMMKKEEEeeeeeeeeEEEK...","....KEKMMMMWWWWWWWMMMMMMMMMMMMMMK.KKEEEEEEEEEEKK....",".....KKMmmmSSSWSSSmmmmBBBBBBBmmMK...KKEEEEEEKK......","......KMMMMSSSWSSSMMMMBBBBBBBMMMK.....KKKKKK........","......KMMMMSSSWSSSMMMMBBBBBBBMMMK...................","......KMmmmmmmmmmmmmmmBBBBBBBmmMK...................","......KMMMMMMMMMMMMMMMBBBBBBBMMMK...................","......KMMMMMMMMMMMMMMMBBBBBBBMMMK....KKKKKKKKKKK....","......KMmmmmmmmmmmmmmmBBBBBBBmmMK...KTTTTTTTTTTTK...","......KMMMMMMMMMMMMMMMBBBBBBBMMMK....KTKKKTKKKTK....","......KMMMMMMMMMMMMMMMBBBBBBBMMMK....KTK.KTK.KTK....","......KMmmmmmmmmmmmmmmBBBBBBBmmMK....KTK.KTK.KTK....","...KKKKMMMMMMMMMMMMMMMBBBBBBBMMMKKKKKKTKKKTKKKTKK...","..KTTTTKKKKKKKKKKKKKKKKKKKKKKKKKTTTTTTTTTTTTTTTTTK..","..KTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTK..","..KttttttttttttttttttttttttttttttttttttttttttttttK..","...KKKKKKKttKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKttKKKKK...",".........KtttKK.....KtttttttttttK......KKtttK.......","..........KttttK....KtttttttttttK.....KttttK........","...........KttttK...KttDttttttttK....KttttK...KKKK..","............KKtttK..KttDttttttttK...KtttKK..KKEEEEKK","..............KtttK.KttTTTTTTTttK..KtttK...KEEEEEEEE","...............KtttKKttDttttttttKKKtttK....KEEEEEEEE","................KttttKtDttttttttKttttK.....KEEEEEEEE",".................KttttKDtttttttKttttK.......KKEEEEKK","..................KKtttKttttttKtttKK........KKttttK.","....................KttKTTTTTTKttK.......KKKttttttK.","....................KKKtttttDttKK.....KKKtttttttttK.","....................KtttttttDtttK..KKKttttttttttKK..","....................KtttttttDtttKKKtttttttttttKK....","....................KtttttttDtttKttttttttttKKK......","....................KttTTTTTTTttttttttttKKK.........","....................KtttttttDttttttttKKK............","....................KttttttttttttttKK...............","....................KtttttttttttKKK.................","....................KttttDttttttK...................","....................KttTTTTTTTttK...................","....................KttttDttttttK...................","....................KttttDttttttK...................","....................KttttDttttttK...................","....................KttttDttttttK...................","....................KttTTTTTTTttK...................","....................KtttttttttttK...................","....................KtttttttttttK...................","...................KtttttttttttttK..................","..................KtttttttttttttttK.................",".................KtttttTTTTTTTtttttK................","................KtttttttttttttttttttK...............","................KtttttttttttttttttttK...............","...............KtttttttttttttttttttttK..............","..............KtttttttttttttttttttttttK.............",".............KtttttttttttttttttttttttttK............","..............KKKKKKKKKKKKKKKKKKKKKKKKK............."]]},"sky_themes":[{"sky":[[132,208,186],[214,234,184],[255,240,190]],"body":[255,226,112],"stars":0,"cloud":[255,255,244],"far":[128,176,158],"snow":[238,246,228],"near":[92,164,84],"tree":[50,118,70],"tint":null,"ground":[72,142,70],"rain_cloud":[128,136,152]},{"sky":[[236,120,92],[255,176,104],[255,226,150]],"body":[255,240,170],"stars":0,"cloud":[255,214,176],"far":[176,106,104],"snow":[255,220,190],"near":[130,132,62],"tree":[78,88,48],"tint":[255,214,176],"ground":[104,108,52],"rain_cloud":[150,126,132]},{"sky":[[14,22,58],[28,46,88],[54,88,104]],"body":[245,240,210],"stars":90,"cloud":[66,84,122],"far":[36,56,92],"snow":[120,142,170],"near":[28,72,66],"tree":[14,46,50],"tint":[110,130,176],"ground":[20,54,54],"rain_cloud":[46,56,86]}],"pets":[{"id":"erbao","name":"二宝","intro":["爱吃醋的","贵宾"],"name_en":"Erbao","intro_en":["Jealous","poodle"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":true,"starter":true,"image":"pets/erbao"},{"id":"sherry","name":"Sherry","intro":["淡淡的","雪纳瑞"],"name_en":"Sherry","intro_en":["Laid-back","schnauzer"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":true,"starter":false,"image":"pets/sherry"},{"id":"jiuyue","name":"九月","intro":["调皮的","贵宾"],"name_en":"September","intro_en":["Cheeky","poodle"],"flight_head_angle":0,"flight_head_y":4,"link_language":null,"founder":true,"starter":false,"image":"pets/jiuyue"},{"id":"jiaoquan","name":"焦圈","intro":["爱打呼噜","的法斗"],"name_en":"Donut","intro_en":["Snoring","Frenchie"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":true,"starter":false,"image":"pets/jiaoquan"},{"id":"duoli","name":"多莉","intro":["毛茸茸的","贵宾"],"name_en":"Dolly","intro_en":["Fluffy","poodle"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":true,"starter":false,"image":"pets/duoli"},{"id":"celina","name":"Celina","intro":["爱哼唧的","腊肠"],"name_en":"Celina","intro_en":["Whiny","dachshund"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":true,"starter":false,"image":"pets/celina"},{"id":"guaiguai","name":"乖乖","intro":["贪吃","的比熊"],"name_en":"Goodie","intro_en":["Greedy","bichon"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/guaiguai"},{"id":"xunshan","name":"巡山","intro":["傲娇","的暹罗"],"name_en":"Ranger","intro_en":["Sassy","Siamese"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/xunshan"},{"id":"xiaobuding","name":"小布丁","intro":["爱扑人的","拉布拉多"],"name_en":"Pudding","intro_en":["Jumpy","Labrador"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/xiaobuding"},{"id":"wooly","name":"wooly","intro":["活泼的","棉花面纱"],"name_en":"wooly","intro_en":["Playful","Fluffball"],"flight_head_angle":-12,"flight_head_y":4,"link_language":null,"founder":false,"starter":false,"image":"pets/wooly"},{"id":"buding","name":"布丁","intro":["粘人","的布偶猫"],"name_en":"Buding","intro_en":["Clingy","Ragdoll"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/buding"},{"id":"haishen","name":"海参","intro":["爱睡觉","的折耳猫"],"name_en":"Haishen","intro_en":["Sleepy","Fold cat"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/haishen"},{"id":"zaizai","name":"仔仔","intro":["暴食","的比格"],"name_en":"Zaizai","intro_en":["Foodie","Beagle"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/zaizai"},{"id":"heimi","name":"黑米","intro":["爱撒娇","的雪纳瑞"],"name_en":"Heimi","intro_en":["Cuddly","terrier"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/heimi"},{"id":"morris","name":"Morris","intro":["癫癫的","哈瓦那"],"name_en":"Morris","intro_en":["Crazy","fluffball"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/morris"},{"id":"magnum","name":"Magnum","intro":["懒洋洋的","拉布拉多"],"name_en":"Magnum","intro_en":["Lazy","Labrador"],"flight_head_angle":0,"flight_head_y":0,"link_language":"en","founder":false,"starter":false,"image":"pets/magnum"},{"id":"sansan","name":"三三","intro":["腿长的","美短"],"name_en":"Sansan","intro_en":["Leggy","US short"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/sansan"},{"id":"migao","name":"米糕","intro":["呼噜呼噜","的英短"],"name_en":"Migao","intro_en":["Purry","British"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/migao"},{"id":"ruyi","name":"如意","intro":["淘气黏人","的英短"],"name_en":"Ruyi","intro_en":["Cheeky","British"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/ruyi"},{"id":"keli","name":"颗粒","intro":["尖懒馋滑","的边牧"],"name_en":"Keli","intro_en":["Sly","collie"],"flight_head_angle":0,"flight_head_y":0,"link_language":null,"founder":false,"starter":false,"image":"pets/keli"}],"form_url":"https://v.wjx.cn/vm/td6GJBG.aspx","form_url_en":"submit.html?lang=en","font":{"height":16,"letters":{" ":[0,0,6],"!":[6,0,4],"\"":[10,0,6],"#":[16,0,7],"$":[23,0,6],"%":[29,0,8],"&":[37,0,7],"'":[44,0,4],"(":[48,0,6],")":[54,0,6],"*":[60,0,6],"+":[66,0,6],",":[72,0,4],"-":[76,0,6],".":[82,0,4],"/":[86,0,6],"0":[92,0,6],"1":[98,0,6],"2":[104,0,6],"3":[110,0,6],"4":[116,0,6],"5":[122,0,6],"6":[128,0,6],"7":[134,0,6],"8":[140,0,6],"9":[146,0,6],":":[152,0,4],";":[156,0,4],"<":[160,0,5],"=":[165,0,6],">":[171,0,5],"?":[176,0,6],"@":[182,0,8],"A":[190,0,8],"B":[198,0,7],"C":[205,0,7],"D":[212,0,7],"E":[219,0,7],"F":[226,0,7],"G":[233,0,7],"H":[240,0,7],"I":[247,0,4],"J":[251,0,6],"K":[257,0,7],"L":[264,0,6],"M":[270,0,8],"N":[278,0,7],"O":[285,0,8],"P":[293,0,7],"Q":[300,0,8],"R":[308,0,7],"S":[315,0,7],"T":[322,0,8],"U":[330,0,7],"V":[337,0,8],"W":[345,0,10],"X":[355,0,8],"Y":[363,0,8],"Z":[371,0,7],"[":[378,0,6],"\\":[384,0,6],"]":[390,0,6],"^":[396,0,6],"_":[402,0,6],"`":[408,0,5],"a":[413,0,6],"b":[419,0,6],"c":[425,0,6],"d":[431,0,6],"e":[437,0,6],"f":[443,0,5],"g":[448,0,6],"h":[454,0,6],"i":[460,0,4],"j":[464,0,4],"k":[468,0,6],"l":[474,0,4],"m":[478,0,8],"n":[486,0,6],"o":[492,0,6],"p":[498,0,6],"q":[504,0,6],"r":[510,0,5],"s":[515,0,6],"t":[521,0,5],"u":[526,0,6],"v":[532,0,6],"w":[538,0,8],"x":[546,0,6],"y":[552,0,6],"z":[558,0,6],"{":[564,0,7],"|":[571,0,4],"}":[575,0,7],"~":[582,0,6],"·":[588,0,12],"×":[600,0,6],"é":[606,0,6],"—":[612,0,12],"“":[624,0,12],"”":[636,0,12],"…":[648,0,12],"→":[660,0,12],"▶":[672,0,12],"✓":[684,0,12],"、":[696,0,12],"。":[708,0,12],"《":[720,0,12],"》":[732,0,12],"「":[744,0,12],"」":[756,0,12],"㐀":[768,0,12],"一":[780,0,12],"丁":[792,0,12],"万":[804,0,12],"三":[816,0,12],"上":[828,0,12],"下":[840,0,12],"不":[852,0,12],"专":[864,0,12],"东":[876,0,12],"两":[888,0,12],"个":[900,0,12],"中":[912,0,12],"主":[924,0,12],"乐":[936,0,12],"乖":[948,0,12],"九":[960,0,12],"也":[972,0,12],"买":[984,0,12],"乱":[996,0,12],"了":[1008,0,12],"二":[0,16,12],"于":[12,16,12],"云":[24,16,12],"互":[36,16,12],"亚":[48,16,12],"些":[60,16,12],"交":[72,16,12],"享":[84,16,12],"亲":[96,16,12],"人":[108,16,12],"仅":[120,16,12],"今":[132,16,12],"介":[144,16,12],"仍":[156,16,12],"仓":[168,16,12],"仔":[180,16,12],"他":[192,16,12],"以":[204,16,12],"们":[216,16,12],"件":[228,16,12],"份":[240,16,12],"休":[252,16,12],"伙":[264,16,12],"会":[276,16,12],"传":[288,16,12],"伴":[300,16,12],"位":[312,16,12],"住":[324,16,12],"你":[336,16,12],"使":[348,16,12],"侦":[360,16,12],"保":[372,16,12],"倒":[384,16,12],"候":[396,16,12],"停":[408,16,12],"偶":[420,16,12],"傲":[432,16,12],"像":[444,16,12],"先":[456,16,12],"克":[468,16,12],"免":[480,16,12],"兔":[492,16,12],"入":[504,16,12],"全":[516,16,12],"公":[528,16,12],"兰":[540,16,12],"共":[552,16,12],"关":[564,16,12],"其":[576,16,12],"具":[588,16,12],"册":[600,16,12],"再":[612,16,12],"冠":[624,16,12],"冰":[636,16,12],"冷":[648,16,12],"准":[660,16,12],"出":[672,16,12],"击":[684,16,12],"分":[696,16,12],"刚":[708,16,12],"创":[720,16,12],"利":[732,16,12],"别":[744,16,12],"到":[756,16,12],"制":[768,16,12],"刷":[780,16,12],"前":[792,16,12],"力":[804,16,12],"功":[816,16,12],"加":[828,16,12],"务":[840,16,12],"动":[852,16,12],"励":[864,16,12],"劲":[876,16,12],"千":[888,16,12],"升":[900,16,12],"午":[912,16,12],"卡":[924,16,12],"卫":[936,16,12],"印":[948,16,12],"即":[960,16,12],"卷":[972,16,12],"厅":[984,16,12],"原":[996,16,12],"去":[1008,16,12],"参":[0,32,12],"友":[12,32,12],"双":[24,32,12],"发":[36,32,12],"取":[48,32,12],"口":[60,32,12],"另":[72,32,12],"只":[84,32,12],"可":[96,32,12],"台":[108,32,12],"号":[120,32,12],"吃":[132,32,12],"合":[144,32,12],"吊":[156,32,12],"同":[168,32,12],"名":[180,32,12],"后":[192,32,12],"吗":[204,32,12],"吧":[216,32,12],"听":[228,32,12],"呀":[240,32,12],"呆":[252,32,12],"呜":[264,32,12],"呼":[276,32,12],"和":[288,32,12],"品":[300,32,12],"哈":[312,32,12],"哥":[324,32,12],"哦":[336,32,12],"哪":[348,32,12],"哼":[360,32,12],"唧":[372,32,12],"商":[384,32,12],"啦":[396,32,12],"喂":[408,32,12],"喝":[420,32,12],"噜":[432,32,12],"器":[444,32,12],"回":[456,32,12],"园":[468,32,12],"国":[480,32,12],"图":[492,32,12],"圈":[504,32,12],"土":[516,32,12],"在":[528,32,12],"地":[540,32,12],"圾":[552,32,12],"坐":[564,32,12],"块":[576,32,12],"垃":[588,32,12],"境":[600,32,12],"壁":[612,32,12],"处":[624,32,12],"备":[636,32,12],"复":[648,32,12],"外":[660,32,12],"多":[672,32,12],"大":[684,32,12],"天":[696,32,12],"太":[708,32,12],"失":[720,32,12],"头":[732,32,12],"奖":[744,32,12],"好":[756,32,12],"如":[768,32,12],"始":[780,32,12],"娇":[792,32,12],"子":[804,32,12],"字":[816,32,12],"存":[828,32,12],"学":[840,32,12],"它":[852,32,12],"完":[864,32,12],"定":[876,32,12],"宝":[888,32,12],"实":[900,32,12],"宠":[912,32,12],"客":[924,32,12],"家":[936,32,12],"宾":[948,32,12],"密":[960,32,12],"对":[972,32,12],"寻":[984,32,12],"导":[996,32,12],"小":[1008,32,12],"尔":[0,48,12],"尖":[12,48,12],"尚":[24,48,12],"就":[36,48,12],"尾":[48,48,12],"局":[60,48,12],"屋":[72,48,12],"屏":[84,48,12],"属":[96,48,12],"山":[108,48,12],"巡":[120,48,12],"巧":[132,48,12],"差":[144,48,12],"已":[156,48,12],"巴":[168,48,12],"币":[180,48,12],"布":[192,48,12],"帅":[204,48,12],"带":[216,48,12],"帮":[228,48,12],"幕":[240,48,12],"干":[252,48,12],"年":[264,48,12],"并":[276,48,12],"床":[288,48,12],"库":[300,48,12],"店":[312,48,12],"度":[324,48,12],"开":[336,48,12],"式":[348,48,12],"张":[360,48,12],"当":[372,48,12],"录":[384,48,12],"彩":[396,48,12],"往":[408,48,12],"待":[420,48,12],"很":[432,48,12],"得":[444,48,12],"心":[456,48,12],"怕":[468,48,12],"恐":[480,48,12],"息":[492,48,12],"悠":[504,48,12],"想":[516,48,12],"意":[528,48,12],"感":[540,48,12],"慢":[552,48,12],"懒":[564,48,12],"戏":[576,48,12],"成":[588,48,12],"我":[600,48,12],"或":[612,48,12],"战":[624,48,12],"戚":[636,48,12],"戴":[648,48,12],"房":[660,48,12],"所":[672,48,12],"手":[684,48,12],"才":[696,48,12],"扑":[708,48,12],"打":[720,48,12],"扫":[732,48,12],"扮":[744,48,12],"找":[756,48,12],"把":[768,48,12],"投":[780,48,12],"抖":[792,48,12],"折":[804,48,12],"拉":[816,48,12],"拍":[828,48,12],"拎":[840,48,12],"拖":[852,48,12],"拥":[864,48,12],"拧":[876,48,12],"拨":[888,48,12],"择":[900,48,12],"拿":[912,48,12],"指":[924,48,12],"按":[936,48,12],"挑":[948,48,12],"换":[960,48,12],"掉":[972,48,12],"掌":[984,48,12],"排":[996,48,12],"探":[1008,48,12],"接":[0,64,12],"控":[12,64,12],"提":[24,64,12],"搬":[36,64,12],"搭":[48,64,12],"摆":[60,64,12],"撑":[72,64,12],"撒":[84,64,12],"撞":[96,64,12],"操":[108,64,12],"收":[120,64,12],"放":[132,64,12],"效":[144,64,12],"数":[156,64,12],"整":[168,64,12],"文":[180,64,12],"斗":[192,64,12],"新":[204,64,12],"方":[216,64,12],"无":[228,64,12],"旧":[240,64,12],"时":[252,64,12],"明":[264,64,12],"星":[276,64,12],"是":[288,64,12],"昵":[300,64,12],"晃":[312,64,12],"暂":[324,64,12],"暴":[336,64,12],"暹":[348,64,12],"更":[360,64,12],"最":[372,64,12],"月":[384,64,12],"有":[396,64,12],"朋":[408,64,12],"服":[420,64,12],"期":[432,64,12],"未":[444,64,12],"本":[456,64,12],"机":[468,64,12],"束":[480,64,12],"来":[492,64,12],"松":[504,64,12],"板":[516,64,12],"果":[528,64,12],"架":[540,64,12],"查":[552,64,12],"柱":[564,64,12],"标":[576,64,12],"树":[588,64,12],"样":[600,64,12],"根":[612,64,12],"格":[624,64,12],"案":[636,64,12],"档":[648,64,12],"桶":[660,64,12],"梯":[672,64,12],"检":[684,64,12],"棉":[696,64,12],"棒":[708,64,12],"榜":[720,64,12],"模":[732,64,12],"橱":[744,64,12],"次":[756,64,12],"欢":[768,64,12],"正":[780,64,12],"步":[792,64,12],"每":[804,64,12],"毒":[816,64,12],"比":[828,64,12],"毛":[840,64,12],"毯":[852,64,12],"气":[864,64,12],"水":[876,64,12],"池":[888,64,12],"沙":[900,64,12],"没":[912,64,12],"法":[924,64,12],"泡":[936,64,12],"注":[948,64,12],"泼":[960,64,12],"洋":[972,64,12],"活":[984,64,12],"浏":[996,64,12],"浣":[1008,64,12],"海":[0,80,12],"淘":[12,80,12],"淡":[24,80,12],"添":[36,80,12],"清":[48,80,12],"游":[60,80,12],"溜":[72,80,12],"滑":[84,80,12],"满":[96,80,12],"灵":[108,80,12],"炉":[120,80,12],"点":[132,80,12],"热":[144,80,12],"焦":[156,80,12],"然":[168,80,12],"熊":[180,80,12],"爪":[192,80,12],"爬":[204,80,12],"爱":[216,80,12],"片":[228,80,12],"版":[240,80,12],"牌":[252,80,12],"牛":[264,80,12],"牧":[276,80,12],"物":[288,80,12],"犬":[300,80,12],"狗":[312,80,12],"猎":[324,80,12],"猫":[336,80,12],"王":[348,80,12],"玩":[360,80,12],"球":[372,80,12],"瑞":[384,80,12],"瓣":[396,80,12],"瓦":[408,80,12],"用":[420,80,12],"甲":[432,80,12],"画":[444,80,12],"留":[456,80,12],"痕":[468,80,12],"癫":[480,80,12],"登":[492,80,12],"的":[504,80,12],"皇":[516,80,12],"皮":[528,80,12],"盆":[540,80,12],"目":[552,80,12],"相":[564,80,12],"盹":[576,80,12],"看":[588,80,12],"真":[600,80,12],"着":[612,80,12],"睡":[624,80,12],"知":[636,80,12],"短":[648,80,12],"码":[660,80,12],"破":[672,80,12],"碗":[684,80,12],"秋":[696,80,12],"种":[708,80,12],"秒":[720,80,12],"积":[732,80,12],"称":[744,80,12],"稍":[756,80,12],"稳":[768,80,12],"稿":[780,80,12],"空":[792,80,12],"穿":[804,80,12],"窗":[816,80,12],"窝":[828,80,12],"站":[840,80,12],"竞":[852,80,12],"端":[864,80,12],"第":[876,80,12],"等":[888,80,12],"答":[900,80,12],"算":[912,80,12],"管":[924,80,12],"箭":[936,80,12],"箱":[948,80,12],"米":[960,80,12],"粒":[972,80,12],"粘":[984,80,12],"粮":[996,80,12],"糕":[1008,80,12],"素":[0,96,12],"繁":[12,96,12],"红":[24,96,12],"级":[36,96,12],"纪":[48,96,12],"纱":[60,96,12],"纳":[72,96,12],"纸":[84,96,12],"纹":[96,96,12],"线":[108,96,12],"细":[120,96,12],"绍":[132,96,12],"经":[144,96,12],"绑":[156,96,12],"结":[168,96,12],"给":[180,96,12],"络":[192,96,12],"继":[204,96,12],"绩":[216,96,12],"续":[228,96,12],"罐":[240,96,12],"网":[252,96,12],"罗":[264,96,12],"置":[276,96,12],"羊":[288,96,12],"美":[300,96,12],"翻":[312,96,12],"耳":[324,96,12],"肉":[336,96,12],"肠":[348,96,12],"能":[360,96,12],"脚":[372,96,12],"脱":[384,96,12],"腊":[396,96,12],"腿":[408,96,12],"自":[420,96,12],"航":[432,96,12],"色":[444,96,12],"花":[456,96,12],"苏":[468,96,12],"若":[480,96,12],"英":[492,96,12],"茸":[504,96,12],"荡":[516,96,12],"莉":[528,96,12],"获":[540,96,12],"萄":[552,96,12],"落":[564,96,12],"葡":[576,96,12],"葱":[588,96,12],"藏":[600,96,12],"虚":[612,96,12],"虹":[624,96,12],"血":[636,96,12],"行":[648,96,12],"衣":[660,96,12],"表":[672,96,12],"袋":[684,96,12],"被":[696,96,12],"装":[708,96,12],"西":[720,96,12],"要":[732,96,12],"见":[744,96,12],"览":[756,96,12],"觉":[768,96,12],"角":[780,96,12],"解":[792,96,12],"让":[804,96,12],"设":[816,96,12],"证":[828,96,12],"试":[840,96,12],"说":[852,96,12],"请":[864,96,12],"谁":[876,96,12],"调":[888,96,12],"谢":[900,96,12],"象":[912,96,12],"负":[924,96,12],"责":[936,96,12],"败":[948,96,12],"账":[960,96,12],"贪":[972,96,12],"购":[984,96,12],"贴":[996,96,12],"贵":[1008,96,12],"费":[0,112,12],"赞":[12,112,12],"赢":[24,112,12],"走":[36,112,12],"起":[48,112,12],"超":[60,112,12],"越":[72,112,12],"足":[84,112,12],"趾":[96,112,12],"跑":[108,112,12],"路":[120,112,12],"跳":[132,112,12],"跷":[144,112,12],"踩":[156,112,12],"蹄":[168,112,12],"身":[180,112,12],"转":[192,112,12],"轮":[204,112,12],"载":[216,112,12],"输":[228,112,12],"边":[240,112,12],"达":[252,112,12],"过":[264,112,12],"迎":[276,112,12],"运":[288,112,12],"返":[300,112,12],"还":[312,112,12],"这":[324,112,12],"进":[336,112,12],"远":[348,112,12],"连":[360,112,12],"迹":[372,112,12],"追":[384,112,12],"退":[396,112,12],"送":[408,112,12],"选":[420,112,12],"逗":[432,112,12],"速":[444,112,12],"遇":[456,112,12],"道":[468,112,12],"那":[480,112,12],"邮":[492,112,12],"部":[504,112,12],"都":[516,112,12],"配":[528,112,12],"醋":[540,112,12],"里":[552,112,12],"重":[564,112,12],"量":[576,112,12],"金":[588,112,12],"鉴":[600,112,12],"铃":[612,112,12],"铜":[624,112,12],"银":[636,112,12],"链":[648,112,12],"锁":[660,112,12],"键":[672,112,12],"长":[684,112,12],"门":[696,112,12],"闩":[708,112,12],"闭":[720,112,12],"问":[732,112,12],"间":[744,112,12],"闹":[756,112,12],"闻":[768,112,12],"队":[780,112,12],"限":[792,112,12],"院":[804,112,12],"陪":[816,112,12],"集":[828,112,12],"雪":[840,112,12],"零":[852,112,12],"需":[864,112,12],"震":[876,112,12],"霸":[888,112,12],"静":[900,112,12],"面":[912,112,12],"音":[924,112,12],"页":[936,112,12],"顿":[948,112,12],"频":[960,112,12],"颗":[972,112,12],"题":[984,112,12],"额":[996,112,12],"风":[1008,112,12],"飞":[0,128,12],"食":[12,128,12],"饭":[24,128,12],"饰":[36,128,12],"饼":[48,128,12],"饿":[60,128,12],"馋":[72,128,12],"首":[84,128,12],"马":[96,128,12],"验":[108,128,12],"骨":[120,128,12],"高":[132,128,12],"鱼":[144,128,12],"鸡":[156,128,12],"鸭":[168,128,12],"鹿":[180,128,12],"黄":[192,128,12],"黏":[204,128,12],"黑":[216,128,12],"鼠":[228,128,12],"鼻":[240,128,12],"齐":[252,128,12],"龙":[264,128,12],"鿿":[276,128,12],"！":[288,128,12],"（":[300,128,12],"）":[312,128,12],"，":[324,128,12],"：":[336,128,12],"；":[348,128,12],"？":[360,128,12],"～":[372,128,12]}},"asset_versions":{"account.js":"cf94ddc4d2","app-icon-180.png":"a5a5997aba","app-icon-192.png":"30df16ea9e","app-icon-512.png":"567337f030","app.js":"d7d06e85e1","catch/bakery-wide.png":"78445e001c","catch/bakery.png":"654e23d64a","catch/picnic-wide.png":"c39a7d104f","catch/picnic.png":"1f3ac5c8ad","catch/seaside-wide.png":"10df9e0d47","catch/seaside.png":"6257e605be","cloud-save.js":"38d71fdccc","edgeone.json":"f96dfde741","favicon.png":"6c03dfb46e","font-license.txt":"bc518cf64b","font.png":"20bd835f14","fonts/pixel.woff":"386ea2adc7","manifest.webmanifest":"ec53d618b6","page_sky_0.png":"763bf2e432","page_sky_1.png":"64b02bd0d3","page_sky_2.png":"ddde5b3551","park/garden-wide.png":"2abf3f39ed","park/garden.png":"b09bb3767d","park/room-wide.png":"a5a8cb9d0d","park/room.png":"30d1ba1a11","pets/buding.jpg":"1743562145","pets/buding.mask.png":"814ca19a20","pets/buding.park.png":"7b316c9737","pets/celina.jpg":"9559074159","pets/celina.mask.png":"fc0f9c208e","pets/celina.park.png":"4e63a28c06","pets/duoli.jpg":"d5ab6ed185","pets/duoli.mask.png":"31f267fdac","pets/duoli.park.png":"7f74bd2ab7","pets/erbao.jpg":"58333dc8ae","pets/erbao.mask.png":"af91a0e3cc","pets/erbao.park.png":"fd1fca3cb6","pets/guaiguai.jpg":"b7aa7e1e36","pets/guaiguai.mask.png":"64b643813e","pets/guaiguai.park.png":"b65096759a","pets/haishen.jpg":"203edd7475","pets/haishen.mask.png":"ac7f71da55","pets/haishen.park.png":"bab6de426d","pets/heimi.jpg":"b8f9f66f98","pets/heimi.mask.png":"1176354d10","pets/heimi.park.png":"82f14c7d23","pets/jiaoquan.jpg":"7eb516bbe0","pets/jiaoquan.mask.png":"deb8067f90","pets/jiaoquan.park.png":"d46d6954d1","pets/jiuyue.jpg":"3b6018ea73","pets/jiuyue.mask.png":"86ef3a563d","pets/jiuyue.park.png":"21963ede72","pets/keli.jpg":"64905e3ead","pets/keli.mask.png":"a8a63e0b1c","pets/keli.park.png":"d15984d447","pets/magnum.jpg":"47b05f83f6","pets/magnum.mask.png":"9dd2cd41c8","pets/magnum.park.png":"8ed2df4a4a","pets/migao.jpg":"80607248a4","pets/migao.mask.png":"fe44cb6a8b","pets/migao.park.png":"b9c52809c5","pets/morris.jpg":"3ed68d3c64","pets/morris.mask.png":"68e2b92ee3","pets/morris.park.png":"699b1db16a","pets/ruyi.jpg":"ebaa869f56","pets/ruyi.mask.png":"9dd3b73fab","pets/ruyi.park.png":"fc11ef3d7d","pets/sansan.jpg":"5037308b46","pets/sansan.mask.png":"2fb28f9bad","pets/sansan.park.png":"9a5ba3c4f4","pets/sherry.jpg":"401366c35d","pets/sherry.mask.png":"e78ffffa37","pets/sherry.park.png":"95aa3c745a","pets/wooly.jpg":"1791578ba5","pets/wooly.mask.png":"b5d667aa84","pets/wooly.park.png":"055527ef41","pets/xiaobuding.jpg":"50e0ddff7b","pets/xiaobuding.mask.png":"4089d6013d","pets/xiaobuding.park.png":"5fbf29b8ee","pets/xunshan.jpg":"5bf901ead9","pets/xunshan.mask.png":"2c3aa834b6","pets/xunshan.park.png":"f247ad09d8","pets/zaizai.jpg":"8ec26aeb26","pets/zaizai.mask.png":"ee9e884efa","pets/zaizai.park.png":"922ce8b23c","plane.png":"643f8fd907","preview/box-found-scene.png":"4e2aee8bcf","preview/box-garden.png":"97e0f1a486","preview/flip-cards.png":"4e15d52104","preview/flip-cover.png":"4bc6f5a163","preview/flip-heads.png":"2669293465","preview/flip-scene.png":"573e1543a2","preview/home-ground.png":"d673169716","preview/home-house.png":"3f5aca1ba5","preview/home-world-spread.png":"b6fbc47230","preview/home-world-wide.png":"157abd675f","preview/home-world.png":"f5e903fa39","preview/logo-puppy-head.png":"8acbf13036","preview/logo-puppy-paw.png":"9304317904","preview/snack-game-scene.png":"d52f4c7027","quiz/animals.png":"7f2fc98809","quiz/tracks.png":"f3d3e697a8","scenery/autumn.png":"6c883219be","scenery/blossom.png":"d40c8918d5","scenery/body_0.png":"8f111b6d47","scenery/body_1.png":"b737436e27","scenery/body_2.png":"b579823828","scenery/clouds_0.png":"283f7a0e5a","scenery/clouds_1.png":"cc485c56af","scenery/clouds_2.png":"dbfbfd0067","scenery/far_0.png":"db1b730dc0","scenery/far_1.png":"4ecfe0e319","scenery/far_2.png":"b64428c624","scenery/fog.png":"d592da5313","scenery/foreground_0.png":"1ffff460b9","scenery/foreground_1.png":"ee9f39edb2","scenery/foreground_2.png":"13931ea7ac","scenery/near_0.png":"b1e3613ca6","scenery/near_1.png":"9ce6993fda","scenery/near_2.png":"943c927fd6","scenery/osmanthus.png":"c662be4458","scenery/rain_clouds_0.png":"afcc3b1a61","scenery/rain_clouds_1.png":"ca4119ff2b","scenery/rain_clouds_2.png":"0e24c66da0","scenery/sky_0.png":"625ffd77b7","scenery/sky_1.png":"e0dfa85a21","scenery/sky_2.png":"3a072ead8a","scenery/weather.png":"0310bb21c9","share.js":"b089c3e068","skins/airliner.png":"2683baa54e","skins/cargo.png":"5de5fdd579","skins/fighter.png":"c6256ad83b","skins/racer.png":"b663e1d836","skins/shuttle.png":"7b9b033796","skins/supersonic.png":"203d2655d1","submit-sample.jpg":"4f5858a3af","submit.html":"1cb7e98738","sw.js":"a53cb63d96","vendor/README.md":"6bff6e5d76","vendor/supabase-2.119.2.js":"8816af04d9","vendor/supabase-LICENSE.txt":"334dd6820e"}};
// 《飞行搭档》网页版。玩法、数字和像素画都来自 flappybird/main.py：
// tools/build_web.py 把它们放进上面的 GAME_DATA，这个文件只负责在浏览器里画出来。
// Plain older JavaScript on purpose, so old computers and in-app browsers can run it.
(function () {
"use strict";

var D = GAME_DATA;
var S = D.settings;
var VERSION = window.GAME_VERSION || "";
var WIDTH = S.WIDTH, HEIGHT = S.HEIGHT;

var canvas = document.getElementById("canvas");
var screen = canvas.getContext("2d");

var INK = S.INK, CREAM = S.CREAM, SAND = S.SAND, RED = S.RED, DARK_RED = S.DARK_RED;
var SUN = S.SUN, LEAF = S.LEAF, FOREST = S.FOREST, SHADOW = S.SHADOW;

// -------------------------
// Small helpers
// -------------------------
function css(color, alpha) {
    if (alpha === undefined) alpha = color.length > 3 ? color[3] : 255;
    return "rgba(" + color[0] + "," + color[1] + "," + color[2] + "," + (alpha / 255) + ")";
}

// Python's % never gives a negative answer; JavaScript's can.
function pmod(value, size) {
    return ((value % size) + size) % size;
}

// Python rounds halves to the nearest even number; game logic keeps that rule.
function pyRound(value) {
    var rounded = Math.round(value);
    if (Math.abs(value % 1) === 0.5 && rounded % 2 !== 0) rounded -= 1;
    return rounded;
}

function randint(low, high) {
    return low + Math.floor(Math.random() * (high - low + 1));
}

function choice(items) {
    return items[Math.floor(Math.random() * items.length)];
}

function sample(items, count) {
    var copy = items.slice(), picked = [];
    for (var i = 0; i < count; i++) {
        picked.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
    }
    return picked;
}

// A private, repeatable generator: the same seed always draws the same soil block.
function Generator(seed) {
    this.state = (seed * 2654435761 + 1013904223) >>> 0;
}
Generator.prototype.random = function () {
    var t = (this.state = (this.state + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
Generator.prototype.randrange = function (start, stop, step) {
    step = step || 1;
    var count = Math.ceil((stop - start) / step);
    return start + step * Math.floor(this.random() * count);
};
Generator.prototype.choice = function (items) {
    return items[Math.floor(this.random() * items.length)];
};

if (!Math.imul) {
    Math.imul = function (a, b) {
        var high = (a >>> 16) & 0xffff, low = a & 0xffff;
        return ((low * b) + (((high * b) << 16) >>> 0) | 0);
    };
}

function Rect(x, y, w, h) {
    this.x = x; this.y = y; this.w = w; this.h = h;
}
Rect.prototype.right = function () { return this.x + this.w; };
Rect.prototype.bottom = function () { return this.y + this.h; };
Rect.prototype.centerx = function () { return this.x + Math.floor(this.w / 2); };
Rect.prototype.centery = function () { return this.y + Math.floor(this.h / 2); };
Rect.prototype.center = function () { return [this.centerx(), this.centery()]; };
Rect.prototype.move = function (dx, dy) { return new Rect(this.x + dx, this.y + dy, this.w, this.h); };
Rect.prototype.inflate = function (dw, dh) {
    return new Rect(this.x - Math.floor(dw / 2), this.y - Math.floor(dh / 2), this.w + dw, this.h + dh);
};
Rect.prototype.contains = function (x, y) {
    return x >= this.x && x < this.x + this.w && y >= this.y && y < this.y + this.h;
};
Rect.prototype.collides = function (other) {
    return this.x < other.x + other.w && other.x < this.x + this.w &&
           this.y < other.y + other.h && other.y < this.y + this.h;
};

function makeCanvas(width, height) {
    var picture = document.createElement("canvas");
    picture.width = Math.max(1, Math.ceil(width));
    picture.height = Math.max(1, Math.ceil(height));
    return picture;
}

// The game is planned on an 800 x 600 grid, but drawn with as many real screen pixels as
// it is shown with. On a sharp laptop screen that is 2 or more per game pixel, so photos stay clear.
var RES = 1;
// A phone turned sideways is much wider than the 4:3 game. The play area stays 800 x 600 in the
// middle, and the world carries on for SIDE more game pixels on the left and on the right.
var SIDE = 0;
var MAXIMUM_SIDE = 320;
var wideScreen = window.matchMedia ? window.matchMedia("(pointer: coarse) and (max-height: 540px) and (orientation: landscape)") : null;
// A phone held upright: the page (index.html) draws everything turned a quarter clockwise, so the
// game fills the screen and the player turns the phone. WeChat keeps pages upright even when the
// phone is turned, so this is the only way most phone players get the big game.
var turnedScreen = window.matchMedia ? window.matchMedia("(pointer: coarse) and (max-width: 540px) and (orientation: portrait)") : null;
var MAXIMUM_RES = 2.5;  // Higher costs old computers speed and hardly looks sharper.
// Lowered on a device too slow to draw every frame at full sharpness.
var res_cap = MAXIMUM_RES;
var draw_times = [];
var SLOW_DRAW_MILLISECONDS = 9;  // A 60 Hz frame lasts 16.7 ms; drawing must leave room for the rest.

// Sharp pictures remember their size in game pixels; everything else uses its real size.
function W(picture) { return picture.lw || picture.width; }
function H(picture) { return picture.lh || picture.height; }

function drawPicture(picture, x, y) {
    screen.imageSmoothingEnabled = true;
    screen.drawImage(picture, x, y, W(picture), H(picture));
    screen.imageSmoothingEnabled = false;
}

function startTime() { return window.performance && performance.now ? performance.now() : Date.now(); }
var openedAt = startTime();
function ticks() { return startTime() - openedAt; }

// Each picture carries its own version, so a phone keeps every picture that did not change
// in an update and only downloads the new ones.
function asset(name) { return name + "?v=" + ((D.asset_versions || {})[name] || VERSION); }

// Draw a picture turned around its own middle. Positive degrees turn it the way the clock turns.
function drawTurned(picture, centerX, centerY, degrees, alpha) {
    screen.save();
    if (alpha !== undefined) screen.globalAlpha = alpha;
    screen.imageSmoothingEnabled = true;
    screen.translate(centerX, centerY);
    screen.rotate(degrees * Math.PI / 180);
    screen.drawImage(picture, -W(picture) / 2, -H(picture) / 2, W(picture), H(picture));
    screen.restore();
}

// -------------------------
// Pixel text
// -------------------------
var fontSheet = null;
var tintedSheets = {};
var textCache = {};
var textCacheSize = 0;

function getTintedSheet(color) {
    var key = color.join(",");
    if (!tintedSheets[key]) {
        var sheet = makeCanvas(fontSheet.width, fontSheet.height);
        var pen = sheet.getContext("2d");
        pen.drawImage(fontSheet, 0, 0);
        pen.globalCompositeOperation = "source-in";
        pen.fillStyle = css(color, 255);
        pen.fillRect(0, 0, sheet.width, sheet.height);
        tintedSheets[key] = sheet;
    }
    return tintedSheets[key];
}

function letterList(text) {
    return Array.from ? Array.from(text) : text.split("");
}

function isBold() {
    // Every language uses heavy pixel strokes: the thin font is hard to read.
    return true;
}

function getBoldShift(scale) {
    // How many screen pixels thicker bold strokes get. The gap between enlarged letters is
    // `scale` pixels wide, so at least one pixel of it is always left: words stay the same width.
    return scale > 1 ? Math.max(1, Math.round(scale * 0.6)) : 0;
}

function measureText(text, spaced) {
    var width = 0;
    letterList(text).forEach(function (letter) {
        var place = D.font.letters[letter];
        if (place) width += place[2] + (spaced ? 2 : 0);
    });
    return width;
}

function writeLetters(pen, text, color, left, top, spaced) {
    var sheet = getTintedSheet(color), height = D.font.height, x = left;
    letterList(text).forEach(function (letter) {
        var place = D.font.letters[letter];
        if (!place) return;
        if (place[2] > 0) {
            pen.drawImage(sheet, place[0], place[1], place[2], height, x, top, place[2], height);
            // Tiny bold text: a second copy one pixel to the right, with one more pixel of room.
            if (spaced) pen.drawImage(sheet, place[0], place[1], place[2], height, x + 1, top, place[2], height);
        }
        x += place[2] + (spaced ? 2 : 0);
    });
}

// Render small, sharp letters, then enlarge each pixel by a whole number.
function renderGameText(text, scale, color, outline) {
    var bold = isBold(), chinese = /[\u3400-\u9fff]/.test(text), spaced = bold && !chinese;
    var key = text + "|" + scale + "|" + color + "|" + outline + "|" + bold;
    if (textCache[key]) return textCache[key];
    var width = measureText(text, spaced), height = D.font.height;
    var edge = outline ? 2 : 0;
    var layers = [];
    function enlarge(small) {
        var big = makeCanvas(small.width * scale, small.height * scale);
        var pen = big.getContext("2d");
        pen.imageSmoothingEnabled = false;
        pen.drawImage(small, 0, 0, big.width, big.height);
        return big;
    }
    if (outline) {
        var rim = makeCanvas(width + edge, height + edge), rimPen = rim.getContext("2d");
        for (var x = 0; x < 3; x++) {
            for (var y = 0; y < 3; y++) writeLetters(rimPen, text, outline, x, y, spaced);
        }
        layers.push(enlarge(rim));
    }
    var fill = makeCanvas(width + edge, height + edge);
    writeLetters(fill.getContext("2d"), text, color, edge / 2, edge / 2, spaced);
    layers.push(enlarge(fill));
    // Bold: every layer is drawn a second time a little to the right, outline first, so the
    // letters get thicker strokes but the outline never cuts into their color.
    // Chinese's 12px glyphs have one-pixel counters: never thicken that source grid.
    // One output pixel at enlarged sizes adds weight without closing the counters.
    var shift = bold && chinese && scale > 1 ? 1 : 0;
    var label = makeCanvas(layers[0].width + shift, layers[0].height);
    var pen = label.getContext("2d");
    layers.forEach(function (layer) {
        pen.drawImage(layer, 0, 0);
        if (shift) pen.drawImage(layer, shift, 0);
    });
    if (textCacheSize > 400) { textCache = {}; textCacheSize = 0; }
    textCache[key] = label;
    textCacheSize += 1;
    return label;
}

function drawText(text, scale, center, color, outline) {
    var label = renderGameText(String(text), scale, color || INK, outline || null);
    screen.drawImage(label, center[0] - Math.floor(label.width / 2),
                     center[1] - Math.floor(label.height / 2));
}

// Every word the player reads, in Chinese and English, comes from the Python game's TEXTS.
var TEXTS = S.TEXTS, LANGUAGES = S.LANGUAGES;
var language = readSavedLanguage();

function readSavedLanguage() {
    // A shared language link takes priority over this browser's previous choice.
    var linked = getQueryValue("lang");
    if (LANGUAGES.indexOf(linked) >= 0) return linked;
    // Read before anything else loads, so even the loading words use the language chosen last time.
    try {
        var saved = JSON.parse(window.localStorage.getItem(S.WEB_PROGRESS_KEY)
                               || window.localStorage.getItem(S.WEB_PROGRESS_KEY + "_backup") || "{}");
        return saved && LANGUAGES.indexOf(saved.language) >= 0 ? saved.language : getBrowserLanguage();
    } catch (error) {
        return getBrowserLanguage();
    }
}

function getBrowserLanguage() {
    // A first visit with no choice yet: WeChat and browsers that list Chinese open in Chinese,
    // every other browser in English. index.html makes the same choice for the loading words.
    try {
        if (/MicroMessenger/i.test(navigator.userAgent)) return "zh";
        var wanted = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
        var known = false, chinese = false;
        for (var i = 0; i < wanted.length; i++) {
            if (wanted[i]) known = true;
            if (/^zh/i.test(String(wanted[i]))) chinese = true;
        }
        return chinese || !known ? "zh" : "en";
    } catch (error) {
        return "zh";
    }
}

function tr(key, values) {
    // {name}-style gaps are filled in from values, so one line works for every pet.
    var text = TEXTS[key][LANGUAGES.indexOf(language)];
    return text.replace(/\{(\w+)\}/g, function (gap, name) {
        return values && values.hasOwnProperty(name) ? String(values[name]) : gap;
    });
}

// English that is too wide shrinks only as much as it must, and may stand a little taller.
// It keeps a tenth of the room free, so the letters never touch the edges of their button.
var FITTED_TALLER = 1.25, FITTED_ROOM = 0.9;

function drawFittedText(text, center, width, color, scale, outline) {
    // English words are often longer than the Chinese, so text that would not fit gets smaller.
    scale = scale || 2;
    text = String(text);
    color = color || INK;
    outline = outline || null;
    // English keeps a tenth of the room free; Chinese may use all of it.
    var chinese = /[㐀-鿿]/.test(text);
    var fits = renderGameText(text, scale, color, outline).width <= (chinese ? width : width * FITTED_ROOM);
    if (fits || chinese) {
        // Chinese keeps whole sizes: its small characters break up when stretched by part of a pixel.
        while (scale > 1 && renderGameText(text, scale, color, outline).width > width) scale -= 1;
        return drawText(text, scale, center, color, outline);
    }
    // English used to drop a whole size here: from 2 straight to 1, half as big as its neighbours.
    drawStretchedText(text, center, width * FITTED_ROOM, color, scale, outline);
}

function drawStretchedText(text, center, width, color, scale, outline) {
    // Exactly `width` wide (never smaller than size 1), and at most `scale` tall.
    var small = renderGameText(text, 1, color, outline);
    var size = Math.max(1, width / small.width);
    if (size <= 1) return drawText(text, 1, center, color, outline);
    var wide = small.width * size, high = small.height * Math.min(scale, size * FITTED_TALLER);
    var left = Math.round((center[0] - wide / 2) * RES) / RES;
    var top = Math.round((center[1] - high / 2) * RES) / RES;
    screen.imageSmoothingEnabled = false;
    screen.drawImage(small, left, top, wide, high);
}

function splitTextLines(text, scale, width) {
    // English breaks between words, Chinese between any two characters.
    var english = language !== "zh";
    var pieces = english ? text.split(" ") : letterList(text), joiner = english ? " " : "";
    var lines = [""];
    pieces.forEach(function (piece) {
        var last = lines[lines.length - 1];
        var longer = last ? last + joiner + piece : piece;
        // Punctuation never starts a line; it stays with the word before it.
        // Measured the way renderGameText draws it: English letters get bold spacing at every size.
        var spaced = isBold() && !/[㐀-鿿]/.test(longer);
        if (!last || "，。、！？：；".indexOf(piece) >= 0 || measureText(longer, spaced) * scale <= width) lines[lines.length - 1] = longer;
        else lines.push(piece);
    });
    return lines;
}

function drawWrappedText(text, topCenter, width, color, scale, lineHeight) {
    scale = scale || 2;
    lineHeight = lineHeight || 28;
    var lines = splitTextLines(text, scale, width);
    lines.forEach(function (line, number) {
        drawText(line, scale, [topCenter[0], topCenter[1] + number * lineHeight], color);
    });
    return lines.length;
}

function getPetName(pet) {
    // A pet without an English name keeps its own name in English too.
    return language === "zh" ? PETS[pet].name : PETS[pet].name_en || PETS[pet].name;
}

function getPetIntro(pet) {
    return language === "zh" ? PETS[pet].intro : PETS[pet].intro_en || PETS[pet].intro;
}

function getIntroText(pet) {
    // Chinese lines join straight on; English words need a space between them.
    return getPetIntro(pet).join(language === "zh" ? "" : " ");
}

function getNextGoal() {
    if (score < best_score) return tr("next_best", {n: best_score + 1 - score});
    return null;
}

function fillStepped(pen, area, color) {
    // Two overlapping rectangles leave stepped corners, like a block of pixels.
    // One path for both keeps a see-through shadow evenly see-through.
    pen.fillStyle = css(color);
    pen.beginPath();
    pen.rect(area.x + 4, area.y, area.w - 8, area.h);
    pen.rect(area.x, area.y + 4, area.w, area.h - 8);
    pen.fill();
}

function drawPixelPanel(rect, fill, border, shadow) {
    if (shadow === undefined) shadow = 6;
    if (shadow) fillStepped(screen, rect.move(shadow, shadow), SHADOW);
    fillStepped(screen, rect, border || INK);
    fillStepped(screen, rect.inflate(-8, -8), fill || CREAM);
}

function fillRect(color, x, y, w, h) {
    if (w <= 0 || h <= 0) return;
    screen.fillStyle = css(color);
    screen.fillRect(x, y, w, h);
}

function makeBoomImage() {
    var letters = S.BOOM_LETTERS;
    var width = 1;
    letters.forEach(function (letter) { width += letter[0].length + 1; });
    var image = makeCanvas(width, 9), pen = image.getContext("2d");
    var cells = [], left = 1;
    letters.forEach(function (letter) {
        letter.forEach(function (line, row) {
            for (var column = 0; column < line.length; column++) {
                if (line[column] === "#") cells.push([left + column, 1 + row]);
            }
        });
        left += letter[0].length + 1;
    });
    // The dark outline goes first, so the yellow letters end up on top of it.
    pen.fillStyle = css(INK);
    cells.forEach(function (cell) { pen.fillRect(cell[0] - 1, cell[1] - 1, 3, 3); });
    pen.fillStyle = "rgb(255,240,120)";
    cells.forEach(function (cell) { pen.fillRect(cell[0], cell[1], 1, 1); });
    return image;
}

var boomImage = makeBoomImage();

// -------------------------
// Scores and saved progress
// -------------------------
var WEB_SCORE_KEY = S.WEB_SCORE_KEY, WEB_PROGRESS_KEY = S.WEB_PROGRESS_KEY;
// A second copy of the friends save. On 11-13 one player's save was emptied while the best
// score next to it stayed, and the game started them over as a new player. Now the game reads
// this copy when the save is missing or broken, so friends, coins and furniture come back.
var WEB_BACKUP_KEY = WEB_PROGRESS_KEY + "_backup";
var best_score = 0, score_storage_available = true, new_best = false;
var paused = false, paused_plane = null;
var run_quit = false;  // True when the player ended the flight early instead of crashing.
var starter_gift_given = false;  // Saved, so the random starter friends come only once.
var starter_furniture_given = false;  // Saved, so the free first furniture comes only once.
var fed_day = {};  // Saved. Bowl id -> the local date ("2026-11-21") it was last filled.
var park_visited = false;  // Saved. Until the first visit the park's plate wears a red "NEW" tag.
// Saved once the first flight starts. Until then the visitor sees the simple first screen.
var has_played = false;
var account_reload_required = false, account_progress_ready = false;

function loadBestScore() {
    // localStorage can be missing or blocked, for example in some private windows.
    var saved = window.localStorage.getItem(WEB_SCORE_KEY);
    if (!saved) return 0;
    if (!/^\s*-?\d+\s*$/.test(saved)) throw new Error("bad score");
    return parseInt(saved, 10);
}

function saveBestScore(value) {
    if (account_reload_required || dev_mode) return;
    window.localStorage.setItem(WEB_SCORE_KEY, String(value));
    window.dispatchEvent(new CustomEvent("flight-progress-saved"));
}

function updateBestScore() {
    if (score > best_score) {
        best_score = score;
        new_best = true;
        try {
            saveBestScore(best_score);
        } catch (error) {
            score_storage_available = false;
        }
    }
}

// -------------------------
// Pets
// -------------------------
var bird_x = S.bird_x, bird_y = 300, bird_radius = S.bird_radius;
var PETS = D.pets;
var PET_INDEX_BY_ID = {};
PETS.forEach(function (pet, index) { PET_INDEX_BY_ID[pet.id] = index; });
var FOUNDER_PETS = [], STARTER_PETS = [];
PETS.forEach(function (pet, index) {
    if (pet.founder) FOUNDER_PETS.push(index);
    if (pet.starter) STARTER_PETS.push(index);
});

var planeImage = null;
var characterImages = [], characterHeads = [], characterPortraits = [];
// New players fly with 二宝 first: the pets are the point of the game, so she is in the plane.
var selected_character = PET_INDEX_BY_ID.erbao;
var pilot_head = null;

var character_cards = [];
[122, 258].forEach(function (top) {
    for (var column = 0; column < 4; column++) character_cards.push(new Rect(18 + column * 192, top, 188, 128));
});
var album_card = character_cards[7];
// Seven cards show unlocked pets first, then locked ones. With more than seven friends,
// the seventh shows the latest partner chosen from the album. The eighth opens the album.
var partner_slot_pet = FOUNDER_PETS[FOUNDER_PETS.length - 1];  // The last founder (帅哥 was removed, so there are six).
var linked_pet = null;
var linked_pets = [];  // Every pet from the link, in order; they take the first cards.
var album_open = false, album_page = 0;
// The album has the screen to itself, so it spreads from top to bottom: taller cards and
// more room between the rows and the buttons than the friend picker's cards.
var album_cards = [];
[146, 302].forEach(function (top) {
    for (var column = 0; column < 4; column++) album_cards.push(new Rect(18 + column * 192, top, 188, 144));
});
var album_previous_button = new Rect(90, 466, 130, 44);
var album_next_button = new Rect(580, 466, 130, 44);
var album_back_button = new Rect(200, 528, 400, 52);
var start_button = new Rect(200, 448, 400, 52);
var UPLOAD_FORM_URL = D.form_url;
var UPLOAD_FORM_URL_EN = D.form_url_en || "";  // The English questionnaire, once there is one.
var upload_button = new Rect(572, 18, 164, 44);
var next_dog = null;
var album_page_size = S.album_page_size;
var unlocked_pets = {};
STARTER_PETS.forEach(function (pet) { unlocked_pets[pet] = true; });
var pillars_since_dog = 0;
var run_average = S.pet_pace_reference;  // The player's recent pillars per run, saved.
var pet_goal = null;  // Pillars needed for the next friend; it can shrink while waiting, never grow.
var newly_found_dogs = [];
var runs_this_visit = 0, run_started_at = 0;
var welcome_pet = null;
var welcomed_pets = {}, owned_pets = {};
var link_page_pet = null, link_page_is_owner = false, link_page_bonus = [];
var link_page_queue = [];  // More pages waiting, when one link brings several pets.
var link_page_button = new Rect(210, 486, 380, 52);
// Coins float in some openings. They are saved, so they can buy things later on.
var coins = 0, coins_this_run = 0, coin_pops = [];

function countKeys(set) { return Object.keys(set).length; }
function sortedIds(set) {
    return Object.keys(set).map(Number).sort(function (a, b) { return a - b; })
        .map(function (index) { return PETS[index].id; });
}

// Smooth shrinking in halves looks clean even on browsers with rough scaling.
function smoothScale(picture, width, height) {
    // width and height are in game pixels; the picture itself gets RES times as many.
    var realWidth = Math.max(1, Math.round(width * RES)), realHeight = Math.max(1, Math.round(height * RES));
    var current = picture;
    while (current.width / 2 > realWidth && current.height / 2 > realHeight) {
        var half = makeCanvas(Math.round(current.width / 2), Math.round(current.height / 2));
        var halfPen = half.getContext("2d");
        halfPen.imageSmoothingEnabled = true;
        halfPen.drawImage(current, 0, 0, half.width, half.height);
        current = half;
    }
    var result = makeCanvas(realWidth, realHeight), pen = result.getContext("2d");
    pen.imageSmoothingEnabled = true;
    if ("imageSmoothingQuality" in pen) pen.imageSmoothingQuality = "high";
    pen.drawImage(current, 0, 0, realWidth, realHeight);
    result.lw = width;
    result.lh = height;
    return result;
}

function scaleCharacterHead(head, height) {
    return smoothScale(head, pyRound(height * head.width / head.height), height);
}

function fitCharacterPortrait(head, height, maximumWidth) {
    // Wide heads shrink a little more, so every portrait fits inside its card.
    var portrait = scaleCharacterHead(head, height);
    if (W(portrait) > maximumWidth) {
        portrait = scaleCharacterHead(head, Math.floor(maximumWidth * head.height / head.width));
    }
    return portrait;
}

var fittedPortraits = {};
function getFittedPortrait(pet, height, maximumWidth) {
    var key = pet + "," + height + "," + maximumWidth;
    if (!fittedPortraits[key]) fittedPortraits[key] = fitCharacterPortrait(characterImages[pet], height, maximumWidth);
    return fittedPortraits[key];
}

var silhouettes = {};
function getSilhouette(pet, onPillar) {
    // Keep the shape and paint it all dark.
    var key = pet + "," + !!onPillar;
    if (!silhouettes[key]) {
        var source = (onPillar ? characterHeads : characterPortraits)[pet];
        var picture = makeCanvas(source.width, source.height), pen = picture.getContext("2d");
        pen.drawImage(source, 0, 0);
        pen.globalCompositeOperation = "source-in";
        pen.fillStyle = css(INK, 255);
        pen.fillRect(0, 0, picture.width, picture.height);
        picture.lw = W(source);
        picture.lh = H(source);
        silhouettes[key] = picture;
    }
    return silhouettes[key];
}

// -------------------------
// Flight settings
// -------------------------
var head_sway_speed = S.head_sway_speed, head_sway_angle = S.head_sway_angle;
var plane_tilt_per_speed = S.plane_tilt_per_speed;
var bird_velocity = 0;
var gravity = S.gravity, jump_strength = S.jump_strength, maximum_fall_speed = S.maximum_fall_speed;
// True while a finger, the mouse button or Space is held down: the plane keeps climbing.
var fly_held = false, fly_held_frames = 0, hold_start_frames = S.hold_start_frames;
var hold_thrust = S.hold_thrust, hold_climb_speed = S.hold_climb_speed, hold_puff_every = S.hold_puff_every;
// A softer start for beginners, and a short wait on the results page: see the Python game.
var beginner_best_score = S.beginner_best_score, beginner_bounce = S.beginner_bounce;
var results_tap_guard = S.results_tap_guard, results_shown_at = null;
var death_started_at = null, death_duration = S.death_duration;
var shake_duration = S.shake_duration, shake_strength = S.shake_strength;
var explosion_particles = [], death_image = null;

var pipe_width = S.pipe_width;
var pipe_scroll_remainder = 0.0;
var pipe_spacing = S.pipe_spacing;
var pipes = [];
var leaving_pipes = [];  // Already passed and scored, still sliding through the world on the left.
var score = 0, started = false, game_over = false;

var points_per_theme = S.points_per_theme;
var WEATHERS = S.WEATHERS;
var weather = "clear", next_weather = null, weather_amount = 0.0, weather_starts_at = null, weather_ends_at = null;
var last_weather = null;  // So the same weather never comes twice in a row.
var SKY_THEMES = D.sky_themes;
var current_theme = 0, previous_theme = null, theme_fade = 1.0, page_theme = 0;
var world_scroll = 0.0;
var flap_puffs = [];
var score_pop_frames = 0;
var ambient_frames = 0;
// Medal pictures are used on results and the leaderboard, never as in-flight milestones.

// -------------------------
// Pixel animals
// -------------------------
var SPRITES = D.sprites;
var SPRITE_COLORS = S.SPRITE_COLORS;
var GROUND_CREATURES = S.GROUND_CREATURES, HANGING_CREATURES = S.HANGING_CREATURES;
var waiting_ground_creatures = [], waiting_hanging_creatures = [];
var obstacles_until_animal = 0;
var creature_scale = S.creature_scale;
var spriteCache = {};

function getSprite(name, frame, scale, tint) {
    frame = frame || 0;
    if (scale === undefined) scale = creature_scale;
    var key = name + "," + frame + "," + scale + "," + tint;
    if (spriteCache[key]) return spriteCache[key];
    var rows = SPRITES[name][frame];
    var picture = makeCanvas(rows[0].length * scale, rows.length * scale);
    var pen = picture.getContext("2d");
    rows.forEach(function (row, y) {
        for (var x = 0; x < row.length; x++) {
            if (row[x] === ".") continue;
            var color = SPRITE_COLORS[row[x]];
            if (tint) {
                color = [Math.round(color[0] * tint[0] / 255), Math.round(color[1] * tint[1] / 255),
                         Math.round(color[2] * tint[2] / 255)];
            }
            pen.fillStyle = css(color, 255);
            pen.fillRect(x * scale, y * scale, scale, scale);
        }
    });
    spriteCache[key] = picture;
    return picture;
}

function getBlinkFrame(animalId) {
    return (ambient_frames + animalId * 37) % 170 < 9 ? 1 : 0;
}

// -------------------------
// Scenery: drawn by the Python game and saved as pictures when the site is built.
// -------------------------
var sky_body_center = S.sky_body_center;
var scenery = [];
var fogLayer = null, blossomLayer = null, osmanthusLayer = null, weatherSheet = null, autumnLayer = null;

// Hangar skins and trails (flappybird/plane_skins.py draws them). The pictures are small and
// download after the game has started; until a skin's picture is here the red plane flies.
var PLANE_SKINS = S.PLANE_SKINS, PLANE_TRAILS = S.PLANE_TRAILS, PLANE_SKIN_HEADS = S.PLANE_SKIN_HEADS;
var plane_skin = "red", plane_trail = "none";
var owned_skins = {red: true}, owned_trails = {none: true};
var skinImages = {};
function askForSkinPictures(onlyId) {
    // All of them when the hangar opens; at start only the plane in use, to keep startup small.
    PLANE_SKINS.forEach(function (skin) {
        if (skin.id === "red" || skinImages[skin.id] || (onlyId && skin.id !== onlyId)) return;
        var back = new Image();
        back.src = asset("skins/" + skin.id + ".png");
        var front = null;
        if (PLANE_SKIN_HEADS[skin.id].front) {
            front = new Image();
            front.src = asset("skins/" + skin.id + "-front.png");
        }
        skinImages[skin.id] = {back: back, front: front};
    });
}
function imageReady(image) { return !!(image && image.complete && image.naturalWidth); }
function getSkinPictures(skinId) {
    // [back, front or null, head place]; the red plane when a skin's picture is not here yet.
    var pictures = skinImages[skinId];
    if (skinId !== "red" && pictures && imageReady(pictures.back) && (!pictures.front || imageReady(pictures.front))) {
        return [pictures.back, pictures.front, PLANE_SKIN_HEADS[skinId]];
    }
    return [planeImage, null, PLANE_SKIN_HEADS.red];
}

var enlargedPilotHeads = {};
var PLANE_SPRITE_SIZE = 256;     // Room for vehicles bigger than the red plane, which sits as it always did.
function makePlaneSprite(shake, target, displayScale, skinId) {
    // Pop the head above the cockpit, keeping the chin tucked behind the sill.
    var zoom = displayScale || 1, side = PLANE_SPRITE_SIZE;
    var size = Math.round(side * RES * zoom);
    var sprite = target && target.width === size ? target : makeCanvas(size, size);
    sprite.lw = sprite.lh = side;
    var pen = sprite.getContext("2d");
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, size, size);
    pen.setTransform(size / side, 0, 0, size / side, 0, 0);
    var skin = getSkinPictures(skinId || plane_skin);
    // The head's middle and the line its chin is cut at, in the sprite. For the red plane this
    // is where it always was: 7 pixels right of the middle, 3 pixels above it.
    var headX = 135, sill = 125;
    var pet = PETS[selected_character];
    var angle = pet.flight_head_angle || 0;
    if (shake) angle += head_sway_angle * Math.sin(ticks() / 1000 * Math.PI * 2 * head_sway_speed);
    var radians = angle * Math.PI / 180;
    var head = pilot_head;
    if (zoom > 1) {
        var headKey = selected_character + "|" + RES + "|" + zoom;
        if (!enlargedPilotHeads[headKey]) enlargedPilotHeads[headKey] = scaleCharacterHead(characterImages[selected_character], S.head_height * zoom);
        head = enlargedPilotHeads[headKey];
    }
    var headWidth = W(head) / zoom, headHeight = H(head) / zoom;
    var half = headHeight / 2;
    var centerX = Math.round(headX - half * Math.sin(radians));
    var centerY = Math.round(sill + 2 + (pet.flight_head_y || 0) - half * Math.cos(radians));
    var left = headX - skin[2].head_x, top = sill - skin[2].sill;
    // The plane is pixel art: enlarge it with hard edges, like the desktop game.
    pen.imageSmoothingEnabled = false;
    pen.drawImage(skin[0], left, top);
    pen.imageSmoothingEnabled = true;
    pen.save();
    pen.beginPath();
    pen.rect(0, 0, side, sill);
    pen.clip();
    pen.translate(centerX, centerY);
    pen.rotate(-radians);
    pen.drawImage(head, -headWidth / 2, -headHeight / 2, headWidth, headHeight);
    pen.restore();
    if (skin[1]) {
        // The basket rim or the cloud's front puffs, over the bottom of the head.
        pen.imageSmoothingEnabled = false;
        pen.drawImage(skin[1], left, top);
        pen.imageSmoothingEnabled = true;
    }
    return sprite;
}
var framePlane = null;

// Flight trails: little pixel bits the plane leaves behind it. The same code draws the
// trail in the hangar's preview window.
var flight_trail = [];
var RAINBOW_COLORS = [[236, 72, 72], [255, 150, 50], [255, 214, 70], [110, 196, 90], [80, 160, 230], [150, 110, 210]];
function getTailPoint(centerX, centerY, degrees) {
    // The back of the red plane's body (37 pixels behind its middle, 4 below), turned with
    // the plane's tilt, so the trail comes out of the tail itself.
    var angle = degrees * Math.PI / 180, dx = -34, dy = 4;
    return [centerX + dx * Math.cos(angle) - dy * Math.sin(angle), centerY + dx * Math.sin(angle) + dy * Math.cos(angle)];
}
function getFlightTail() {
    return getTailPoint(bird_x, bird_y, bird_velocity * plane_tilt_per_speed);
}
function updateTrail(list, trailId, tailX, tailY, speed) {
    // One step: everything drifts back with the world, and a new bit comes off the tail.
    list.forEach(function (bit) {
        bit.x -= speed + bit.vx;
        bit.y += bit.vy;
        bit.age += 1;
    });
    list = list.filter(function (bit) { return bit.age < bit.life; });
    if (trailId === "rainbow") {
        list.push({x: tailX, y: tailY, vx: 0, vy: 0, age: 0, life: 36, seed: 0});
    } else if (trailId !== "none" && ambient_frames % 4 === 0) {
        var bit = {x: tailX - Math.random() * 6, y: tailY + Math.random() * 18 - 9, age: 0, life: 44, seed: Math.random()};
        bit.vx = {petals: -1.2, bubbles: -1.4, stars: -.4}[trailId] || 0;
        bit.vy = {petals: .55, bubbles: -.6, stars: (bit.seed - .5) * .5}[trailId] || 0;
        list.push(bit);
    }
    return list;
}
function drawRainbow(list, tail) {
    // One unbroken ribbon: from the tail as it is this frame back through every point the
    // tail has been, each stripe filled in two-pixel steps between neighbouring points.
    var points = list.slice().sort(function (a, b) { return a.age - b.age; });
    if (tail) points.unshift({x: tail[0], y: tail[1], age: 0, life: 36});
    for (var i = 0; i + 1 < points.length; i++) {
        var from = points[i], to = points[i + 1];
        screen.globalAlpha = Math.min(1, (1 - to.age / to.life) * 1.6);
        for (var x = Math.round(from.x); x > Math.round(to.x) - 2; x -= 2) {
            var share = from.x === to.x ? 0 : (from.x - x) / (from.x - to.x);
            var y = Math.round((from.y + (to.y - from.y) * share) / 2) * 2;
            RAINBOW_COLORS.forEach(function (color, band) { fillRect(color, x - 2, y - 6 + band * 2, 2, 2); });
        }
    }
}
function drawTrail(list, trailId, tail) {
    screen.save();
    if (trailId === "rainbow") {
        drawRainbow(list, tail);
        screen.restore();
        return;
    }
    list.forEach(function (bit) {
        var x = Math.round(bit.x), y = Math.round(bit.y), fade = 1 - bit.age / bit.life;
        screen.globalAlpha = Math.min(1, fade * 1.6);
        if (trailId === "petals") {
            // A pink petal that flips as it falls.
            var flip = Math.floor(bit.age / 6 + bit.seed * 4) % 2;
            fillRect([214, 92, 128], x - 1, y - 1, 10, 8);
            fillRect([255, 182, 206], x + (flip ? 4 : 0), y, 4, 6);
            fillRect([255, 214, 228], x + (flip ? 0 : 4), y + (flip ? 2 : 0), 4, 4);
            fillRect([255, 236, 242], x + (flip ? 1 : 5), y + (flip ? 3 : 1), 2, 2);
        } else if (trailId === "bubbles") {
            // A ring that grows a little as it rises, with a white shine.
            var r = 4 + Math.floor(bit.age / 12) * 2;
            fillRect([120, 180, 230], x - r + 2, y - r, 2 * r - 4, 2);
            fillRect([120, 180, 230], x - r + 2, y + r - 2, 2 * r - 4, 2);
            fillRect([120, 180, 230], x - r, y - r + 2, 2, 2 * r - 4);
            fillRect([120, 180, 230], x + r - 2, y - r + 2, 2, 2 * r - 4);
            fillRect([255, 255, 255], x - r + 3, y - r + 3, 2, 2);
        } else if (trailId === "stars") {
            // A twinkling yellow star: its arms grow and shrink.
            var arm = (bit.age + Math.floor(bit.seed * 8)) % 10 < 5 ? 6 : 3;
            fillRect([255, 214, 70], x - arm, y - 1, arm * 2 + 2, 4);
            fillRect([255, 214, 70], x - 1, y - arm, 4, arm * 2 + 2);
            fillRect([255, 252, 228], x, y, 2, 2);
        }
    });
    screen.restore();
}

// -------------------------
// Soil blocks
// -------------------------
var obstacleCache = {}, obstacleCacheSize = 0;
var OBSTACLE_LAYERS = [[122, 80, 52], [142, 94, 58], [160, 108, 66], [134, 88, 60]];

function getObstacleImage(width, height, ceiling) {
    var key = width + "," + height + "," + !!ceiling;
    if (obstacleCache[key]) return obstacleCache[key];
    var generator = new Generator(height * 2 + (ceiling ? 1 : 0));
    var obstacle = makeCanvas(width, height), pen = obstacle.getContext("2d");
    function rect(color, x, y, w, h) {
        if (w <= 0 || h <= 0) return;
        pen.fillStyle = css(color, 255);
        pen.fillRect(x, y, w, h);
    }
    rect(INK, 0, 0, width, height);
    // Wavy layers of soil, from dark topsoil to warmer earth.
    var step = 8, offsets = [], x, y, column;
    for (x = 0; x < width; x += step) offsets.push(generator.randrange(-8, 9, 4));
    for (column = 0, x = 0; x < width; x += step, column++) {
        y = 0;
        var band = 0;
        while (y < height) {
            var thickness = 46 + (band * 17 % 24) + offsets[column];
            rect(OBSTACLE_LAYERS[band % OBSTACLE_LAYERS.length], x, y, step, thickness);
            y += thickness;
            band += 1;
        }
    }
    rect(INK, 0, 0, 4, height);
    rect(INK, width - 4, 0, 4, height);
    rect([182, 134, 88], 4, 0, 4, height);
    rect([96, 62, 42], width - 12, 0, 8, height);

    // Pebbles, roots and little buried surprises.
    for (y = 36; y < height - 12; y += 26) {
        x = generator.randrange(12, width - 26);
        var detail = generator.choice(["pebble", "pebble", "dark", "root"]);
        if (detail === "pebble") {
            rect([170, 164, 148], x, y, 12, 8);
            rect([206, 200, 182], x + 2, y, 6, 3);
        } else if (detail === "dark") {
            rect([98, 64, 44], x, y, 8, 4);
        } else {
            rect([206, 170, 120], x, y, 3, 12);
            rect([206, 170, 120], x + 3, y + 8, 7, 3);
        }
    }
    if (height > 130) {
        x = generator.randrange(14, width - 34);
        y = generator.randrange(60, height - 30);
        if (generator.random() < 0.5) {  // A buried bone.
            rect(CREAM, x + 3, y + 3, 14, 4);
            [[x, y], [x, y + 6], [x + 16, y], [x + 16, y + 6]].forEach(function (end) {
                rect(CREAM, end[0], end[1], 4, 4);
            });
        } else {  // A buried acorn.
            rect([196, 130, 62], x + 2, y + 4, 10, 9);
            rect([98, 64, 44], x, y, 14, 5);
        }
    }

    // Grass on the ground blocks, darker moss under the hanging ones.
    var grass = ceiling ? FOREST : LEAF, highlight = ceiling ? LEAF : [128, 196, 92];
    rect(INK, 0, 0, width, 22);
    rect(grass, 0, 4, width, 14);
    rect(highlight, 0, 4, width, 4);
    for (x = 0; x < width; x += 10) {
        var drip = generator.choice([4, 8, 12, ceiling ? 16 : 8]);
        rect(INK, x, 18, 10, drip + 4);
        rect(grass, x + 2, 18, 6, drip);
    }
    for (x = 8; x < width - 8; x += 16) {
        if (generator.random() < 0.55) rect(generator.choice([CREAM, SUN, [240, 130, 150]]), x, 8, 4, 4);
    }

    if (ceiling) {
        var flipped = makeCanvas(width, height), flipPen = flipped.getContext("2d");
        flipPen.translate(0, height);
        flipPen.scale(1, -1);
        flipPen.drawImage(obstacle, 0, 0);
        obstacle = flipped;
    }
    if (obstacleCacheSize > 160) { obstacleCache = {}; obstacleCacheSize = 0; }
    obstacleCache[key] = obstacle;
    obstacleCacheSize += 1;
    return obstacle;
}

function getCreatureHideAmount(rect) {
    // 0 means fully visible and 1 means fully tucked behind the soil block.
    var clearance = Math.max(rect.x - (bird_x + 50), (bird_x - 50) - rect.right(), 0);
    return Math.max(0.0, 1 - clearance / S.creature_hide_distance);
}

function drawCreatures() {
    getShownPipes().forEach(function (pair) {
        var top = pair[0], bottom = pair[1], sprite, visible;
        if (bottom.creature !== null) {
            sprite = getSprite(bottom.creature, getBlinkFrame(bottom.h));
            // A small two-step bounce makes the animals look as if they are breathing.
            var breath = (ambient_frames + bottom.h * 11) % 60 < 30 ? 3 : 0;
            visible = (sprite.height + 4) * (1 - getCreatureHideAmount(bottom));
            var bottomEdge = bottom.y + 5 - Math.round(visible) + sprite.height + breath;
            screen.drawImage(sprite, bottom.centerx() - Math.floor(sprite.width / 2), bottomEdge - sprite.height);
        }
        if (top.creature !== null) {
            sprite = getSprite(top.creature, getBlinkFrame(top.h));
            visible = sprite.height * (1 - getCreatureHideAmount(top));
            screen.drawImage(sprite, top.centerx() - Math.floor(sprite.width / 2),
                             top.bottom() - 6 + Math.round(visible) - sprite.height);
        }
    });
}

function drawWaitingDogs() {
    getShownPipes().forEach(function (pair) {
        var bottom = pair[1];
        if (bottom.dog === null) return;
        // Unlike the wild animals, a new friend stays in sight and waits to be picked up.
        var hop = (ambient_frames + bottom.h * 11) % 40 < 20 ? 3 : 0;
        var picture = getSilhouette(bottom.dog, true);
        var left = bottom.centerx() - Math.floor(W(picture) / 2);
        var top = bottom.y + 4 - hop - H(picture);
        drawPicture(picture, left, top);
        drawText("？？？", 2, [left + Math.floor(W(picture) / 2), top - 14], SUN, INK);
    });
}

// -------------------------
// Difficulty and obstacles
// -------------------------
function getDifficulty(currentScore) {
    var gap = Math.max(S.minimum_pipe_gap, pyRound(S.starting_pipe_gap - currentScore * S.gap_reduction_per_point));
    var speed = Math.min(S.maximum_pipe_speed, S.starting_pipe_speed + currentScore * S.speed_increase_per_point);
    var shiftMargin = Math.min(S.maximum_shift_margin,
                               S.starting_shift_margin + currentScore * S.shift_margin_increase_per_point);
    return [gap, speed, shiftMargin];
}

function movePipes(currentScore) {
    var speed = getDifficulty(currentScore)[1];
    // Positions are whole pixels: carry fractional movement into the next frame.
    pipe_scroll_remainder += speed;
    var movement = Math.floor(pipe_scroll_remainder);
    pipe_scroll_remainder -= movement;
    pipes.concat(leaving_pipes).forEach(function (pair) {
        pair[0].x -= movement;
        pair[1].x -= movement;
    });
    leaving_pipes = leaving_pipes.filter(function (pair) { return pair[0].right() >= -SIDE; });
}

function getShownPipes() {
    // Nothing waits beside the menus; in flight the passed pillars stay in sight on the left.
    return onCharacterScreen() ? [] : leaving_pipes.concat(pipes);
}

function getPipeStartX() {
    // On a wide phone a new pillar starts beyond the world on the right, not in plain sight.
    return WIDTH + (started ? SIDE : 0);
}

function Obstacle(x, y, w, h) {
    Rect.call(this, x, y, w, h);
    this.creature = null;
    this.dog = null;  // The locked pet waiting on this block, if there is one.
    this.coin = null;  // The height of the coin in this opening, if there is one.
}
Obstacle.prototype = Object.create(Rect.prototype);

function getGapCenter(pair) {
    return Math.floor((pair[0].bottom() + pair[1].y) / 2);
}

function getFallDistance(frames) {
    // A fall starts slowly: it speeds up until it reaches the maximum fall speed.
    var framesToTopSpeed = maximum_fall_speed / gravity;
    if (frames <= framesToTopSpeed) return gravity * frames * frames / 2;
    var speedingUp = gravity * framesToTopSpeed * framesToTopSpeed / 2;
    return speedingUp + maximum_fall_speed * (frames - framesToTopSpeed);
}

function getMaximumGapShift(pipeGap, speed, shiftMargin) {
    var roomInGap = pipeGap - bird_radius * 2;
    var clearFrames = (pipe_spacing - pipe_width - bird_radius * 2) / speed;
    return shiftMargin * (roomInGap + getFallDistance(clearFrames));
}

function createPipe(currentScore, previousGapY) {
    var difficulty = getDifficulty(currentScore || 0);
    var pipeGap = difficulty[0];
    var lowest = Math.max(150, Math.floor(pipeGap / 2) + 40);
    var highest = Math.min(450, HEIGHT - (pipeGap - Math.floor(pipeGap / 2)) - 40);
    if (previousGapY !== undefined && previousGapY !== null) {
        // Never place an opening farther away than the plane can reach in time.
        var shift = Math.trunc ? Math.trunc(getMaximumGapShift(pipeGap, difficulty[1], difficulty[2]))
                               : Math.floor(getMaximumGapShift(pipeGap, difficulty[1], difficulty[2]));
        lowest = Math.max(lowest, previousGapY - shift);
        highest = Math.min(highest, previousGapY + shift);
    }
    var gapY = randint(lowest, highest);
    var gapTop = gapY - Math.floor(pipeGap / 2);
    var gapBottom = gapTop + pipeGap;
    var x = getPipeStartX();
    return [new Obstacle(x, 0, pipe_width, gapTop),
            new Obstacle(x, gapBottom, pipe_width, HEIGHT - gapBottom)];
}

function chooseNextAnimalDelay() {
    return randint(S.fewest_obstacles_between_animals, S.most_obstacles_between_animals);
}

function takeNextCreature(waiting, allCreatures) {
    // Like drawing from a shuffled deck: every species appears before any repeats.
    if (!waiting.length) Array.prototype.push.apply(waiting, sample(allCreatures, allCreatures.length));
    return waiting.pop();
}

function assignCreature(pair) {
    obstacles_until_animal -= 1;
    if (obstacles_until_animal > 0) return;
    obstacles_until_animal = chooseNextAnimalDelay();
    if (Math.random() < S.hanging_animal_chance) {
        pair[0].creature = takeNextCreature(waiting_hanging_creatures, HANGING_CREATURES);
    } else {
        pair[1].creature = takeNextCreature(waiting_ground_creatures, GROUND_CREATURES);
    }
}

// -------------------------
// Finding new friends
// -------------------------
function assignCoin(pair) {
    // Never next to a waiting friend: the new pet should have the opening to itself.
    if (pair[1].dog !== null || Math.random() >= S.coin_chance) return;
    // A little above or below the middle, but always well inside the opening.
    var room = Math.max(0, Math.floor((pair[1].y - pair[0].bottom()) / 2) - bird_radius - S.coin_radius);
    pair[1].coin = getGapCenter(pair) + randint(-Math.floor(room / 2), Math.floor(room / 2));
}

function collectCoins() {
    var reach = bird_radius + S.coin_radius;
    pipes.forEach(function (pair) {
        var bottom = pair[1];
        if (bottom.coin !== null && Math.abs(bottom.centerx() - bird_x) < reach && Math.abs(bottom.coin - bird_y) < reach) {
            coins += 1;
            coins_this_run += 1;
            coin_pops.push([bottom.centerx(), bottom.coin, 0]);
            playSound("coin");
            bottom.coin = null;
            // Saved at once, so quitting or closing the page mid-flight never loses a coin.
            saveProgress();
        }
    });
}

function drawCoins() {
    getShownPipes().forEach(function (pair) {
        var bottom = pair[1];
        if (bottom.coin === null) return;
        // Each coin spins at its own moment, so a row of them never turns together.
        var frame = S.COIN_SPIN[(Math.floor(ambient_frames / 6) + bottom.h) % S.COIN_SPIN.length];
        var sprite = getSprite("coin", frame, 3);
        screen.drawImage(sprite, bottom.centerx() - Math.floor(sprite.width / 2), bottom.coin - Math.floor(sprite.height / 2));
    });
    coin_pops.forEach(function (pop) { drawText("+1", 2, [pop[0], pop[1] - 20 - pop[2]], SUN, INK); });
}

function updateCoinPops() {
    coin_pops.forEach(function (pop) { pop[2] += 1; });
    coin_pops = coin_pops.filter(function (pop) { return pop[2] < S.coin_pop_frames; });
}

function countFoundDogs() {
    // Friends found in flight (or through links); the two gift friends every player gets don't count.
    return Math.max(0, countKeys(unlocked_pets) - STARTER_PETS.length - S.starter_gift_size);
}

function getPetGoal() {
    // The wait for the next friend at this player's current pace.
    var base = S.PET_GAPS[Math.min(countFoundDogs(), S.PET_GAPS.length - 1)];
    var pace = Math.min(Math.max(run_average / S.pet_pace_reference, S.pet_pace_range[0]), S.pet_pace_range[1]);
    return Math.max(1, pyRound(base * pace));
}

function getPillarsNeeded() {
    // Failed short flights keep their progress; long flights still find at most one pet.
    return pet_goal === null ? getPetGoal() : pet_goal;
}

function noteRun(runScore) {
    // After every run: update the player's pace. A slower pace makes the current wait shorter,
    // but a faster one never makes it longer, so the "pillars left" count never goes up.
    run_average += S.pet_pace_weight * (runScore - run_average);
    var goal = getPetGoal();
    pet_goal = pet_goal === null ? goal : Math.min(pet_goal, goal);
}

function petLimitReached() {
    return newly_found_dogs.length >= S.pets_per_run_limit;
}

function getLockedPets() {
    var locked = [];
    for (var index = 0; index < PETS.length; index++) if (!unlocked_pets[index]) locked.push(index);
    return locked;
}

function chooseNextDog(locked) {
    // Every locked pet has the same chance; newly added pets get no extra boost (user's choice).
    return choice(locked);
}

function assignDog(pair) {
    var locked = getLockedPets();
    var dogOnScreen = pipes.some(function (other) { return other[1].dog !== null; });
    if (petLimitReached() || !locked.length || dogOnScreen || pillars_since_dog < getPillarsNeeded()) return false;
    if (locked.indexOf(next_dog) < 0) next_dog = chooseNextDog(locked);
    pair[1].dog = next_dog;
    return true;
}

function getPillarsLeft() {
    if (petLimitReached() || countKeys(unlocked_pets) >= PETS.length) return null;
    return Math.max(0, getPillarsNeeded() - pillars_since_dog);
}

function collectPassedDogs() {
    // No message here: a new friend stays a secret until the crash screen reveals it.
    pipes.forEach(function (pair) {
        var bottom = pair[1];
        if (bottom.dog !== null && bottom.right() < bird_x - bird_radius) {
            var pet = bottom.dog;
            bottom.dog = null;
            if (petLimitReached() || unlocked_pets[pet]) return;
            unlocked_pets[pet] = true;
            newly_found_dogs.push(pet);
            track("pet_found", {pet: PETS[pet].id, score: score});
            pillars_since_dog = 0;
            pet_goal = null;  // The next wait is worked out after this run, at the player's pace.
            saveProgress();
        }
    });
}

function saveProgress() {
    if (dev_mode || account_reload_required) return;  // Keep an imported save safe until it is loaded.
    // Ids, not list positions: removing one pet later must not shift everyone else's.
    var progress = JSON.stringify({
        unlocked: sortedIds(unlocked_pets),
        home_display_pets: getHomeDisplayPets().map(function (pet) { return PETS[pet].id; }),
        pillars: pillars_since_dog,
        pace: pyRound(run_average * 100) / 100,
        pet_goal: pet_goal,
        selected: PETS[selected_character].id,
        volume: volume_percent,
        welcomed: sortedIds(welcomed_pets),
        owned: sortedIds(owned_pets),
        coins: coins,
        furniture: Object.keys(owned_furniture).sort(),
        language: language,
        park_pets: park_shown_chosen ? park_shown.map(function (pet) { return PETS[pet].id; }) : null,
        garden: garden_owned,
        garden_pets: garden_shown_chosen ? garden_shown.map(function (pet) { return PETS[pet].id; }) : null,
        park_room: park_room,
        hoodie: Object.keys(hoodie_pets).sort(),
        liked: Object.keys(liked_pets).sort(),
        likes_unsent: Object.keys(likes_unsent).sort(),
        starter_gift: starter_gift_given,
        starter_furniture: starter_furniture_given,
        park_visited: park_visited,
        fed_day: fed_day,
        played: has_played,
        plane_skin: plane_skin,
        plane_trail: plane_trail,
        skins: Object.keys(owned_skins).sort(),
        trails: Object.keys(owned_trails).sort()
    });
    try {
        window.localStorage.setItem(WEB_PROGRESS_KEY, progress);
    } catch (error) {}  // The game still works; this visit's dogs just will not be remembered.
    try {
        window.localStorage.setItem(WEB_BACKUP_KEY, progress);
    } catch (error) {}
    window.dispatchEvent(new CustomEvent("flight-progress-saved"));
}

function backupBeforeAccounts() {
    // Keep the exact old save before normal loading upgrades or rewrites any of its fields.
    if (dev_mode) return;
    var key = "flight_friends_pre_account_backup";
    try {
        if (window.localStorage.getItem(key)) return;
        var original = window.flightFriendsOriginalSave || {};
        [WEB_PROGRESS_KEY, WEB_BACKUP_KEY, WEB_SCORE_KEY, "flight_friends_nickname"].forEach(function (name) {
            var text = window.localStorage.getItem(name);
            if (text !== null) original[name] = text;
        });
        if (Object.keys(original).length) window.localStorage.setItem(key, JSON.stringify(original));
    } catch (error) {} // A failed backup is checked again before cloud binding; no save is erased.
}

function accountSnapshot() {
    if (!account_progress_ready || dev_mode) return null;
    var saved = readSavedProgress(WEB_PROGRESS_KEY) || readSavedProgress(WEB_BACKUP_KEY);
    if (!saved) throw new Error("Local save unavailable");
    return {format: 1, progress: saved, best_score: Math.max(0, loadBestScore()),
        nickname: window.localStorage.getItem("flight_friends_nickname") || ""};
}

function cleanAccountSnapshot(snapshot) {
    // A copy of an account save without pets this game no longer has (帅哥 was taken out),
    // the same ones loadProgress drops, so cloud merging does not keep bringing them back.
    var clean = JSON.parse(JSON.stringify(snapshot)), progress = clean && clean.progress;
    if (!progress || typeof progress !== "object" || Array.isArray(progress)) return clean;
    function known(id) { return typeof id === "string" && Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id); }
    ["unlocked", "welcomed", "owned", "hoodie", "liked", "likes_unsent", "park_pets", "garden_pets", "home_display_pets"].forEach(function (key) {
        if (Array.isArray(progress[key])) progress[key] = progress[key].filter(known);
    });
    if (progress.selected !== undefined && !known(progress.selected)) progress.selected = PETS[PET_INDEX_BY_ID.erbao].id;
    return clean;
}

function applyAccountSnapshot(snapshot) {
    if (dev_mode || !snapshot || snapshot.format !== 1 || !snapshot.progress) throw new Error("Invalid account save");
    // All writes are synchronous. Roll back if storage fills, before any game state changes.
    var values = {}, before = {};
    values[WEB_PROGRESS_KEY] = values[WEB_BACKUP_KEY] = JSON.stringify(snapshot.progress);
    values[WEB_SCORE_KEY] = String(snapshot.best_score);
    values["flight_friends_nickname"] = snapshot.nickname || "";
    Object.keys(values).forEach(function (key) { before[key] = window.localStorage.getItem(key); });
    try {
        Object.keys(values).forEach(function (key) { window.localStorage.setItem(key, values[key]); });
    } catch (error) {
        Object.keys(before).forEach(function (key) {
            try { if (before[key] === null) window.localStorage.removeItem(key); else window.localStorage.setItem(key, before[key]); } catch (ignored) {}
        });
        throw error;
    }
    // pagehide saves must not overwrite imported progress with the old in-memory game.
    account_reload_required = true;
}

function readSavedProgress(key) {
    // The saved progress under this key, or null when it is missing or not a saved object.
    try {
        var text = window.localStorage.getItem(key);
        var saved = text ? JSON.parse(text) : null;
        return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : null;
    } catch (error) {
        return null;
    }
}

function refundOutfits(saved) {
    // Coins back for every outfit bought for the old "my look" person. Saves from before the
    // person was redrawn (no "avatar_version") used the first price list.
    if (!Array.isArray(saved.outfits)) return false;
    var prices = S.OUTFIT_REFUNDS[saved.avatar_version === 2 ? 2 : 1], paid = {};
    saved.outfits.forEach(function (id) {
        if (typeof id === "string" && prices.hasOwnProperty(id) && !paid[id]) {
            paid[id] = true;
            coins += prices[id];
        }
    });
    return true;
}

function loadProgress() {
    var saved = readSavedProgress(WEB_PROGRESS_KEY);
    if (!saved) {
        // The save is gone or broken: the second copy brings everything back.
        saved = readSavedProgress(WEB_BACKUP_KEY);
        if (saved) track("save_restored", {pets: Array.isArray(saved.unlocked) ? saved.unlocked.length : 0});
    }
    saved = saved || {};
    function addIds(ids, set) {
        if (!Array.isArray(ids)) return;
        ids.forEach(function (id) {
            if (Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id)) set[PET_INDEX_BY_ID[id]] = true;
        });
    }
    addIds(saved.unlocked, unlocked_pets);
    home_display_pets = Array.isArray(saved.home_display_pets) ? saved.home_display_pets.slice(0, 3) : [];
    starter_gift_given = saved.starter_gift === true;
    starter_furniture_given = saved.starter_furniture === true;
    // Saves from before this was kept: picked pets or bought furniture show a visit.
    var bought = Array.isArray(saved.furniture) ? saved.furniture : [];
    park_visited = saved.park_visited === true || Array.isArray(saved.park_pets) || bought.some(function (id) {
        return S.STARTER_FURNITURE.indexOf(id) < 0 && S.FIRST_STARTER_FURNITURE.indexOf(id) < 0;
    });
    fed_day = {};
    if (saved.fed_day && typeof saved.fed_day === "object" && !Array.isArray(saved.fed_day)) {
        Object.keys(saved.fed_day).forEach(function (id) {
            if (FURNITURE_BY_ID[id] && typeof saved.fed_day[id] === "string") fed_day[id] = saved.fed_day[id];
        });
    }
    // Saves from before this was kept: a best score or a coin shows the player has flown.
    has_played = saved.played === true || best_score > 0 || (typeof saved.coins === "number" && saved.coins > 0);
    addIds(saved.welcomed, welcomed_pets);
    addIds(saved.owned, owned_pets);
    var pillars = saved.pillars;
    pillars_since_dog = typeof pillars === "number" && pillars % 1 === 0 ? pillars : 0;
    // A count far past the longest wait was left by the old full-album bug: start over.
    // Progress saved under an older rule is kept, so the next friend may come right away.
    if (pillars_since_dog > 2 * Math.max.apply(null, S.PET_GAPS) * S.pet_pace_range[1]) pillars_since_dog = 0;
    // Saves from before the pace was kept start at the median pace.
    var pace = saved.pace;
    run_average = typeof pace === "number" && pace >= 0 && pace <= 10000 ? pace : S.pet_pace_reference;
    var goal = saved.pet_goal;
    pet_goal = typeof goal === "number" && goal % 1 === 0 && goal > 0 ? goal : null;
    var savedCoins = saved.coins;
    coins = typeof savedCoins === "number" && savedCoins % 1 === 0 && savedCoins >= 0 ? savedCoins : 0;
    if (Array.isArray(saved.furniture)) {
        saved.furniture.forEach(function (id) {
            if (typeof id !== "string") return;
            if (Object.prototype.hasOwnProperty.call(FURNITURE_BY_ID, id)) owned_furniture[id] = true;
            if (Object.prototype.hasOwnProperty.call(S.RETIRED_FURNITURE_SWAPS, id)) owned_furniture[S.RETIRED_FURNITURE_SWAPS[id]] = true;
        });
    }
    S.FREE_FURNITURE.forEach(function (id) { owned_furniture[id] = true; });
    // Furniture stands in fixed places now: old saved places and storage are left behind.
    stored_furniture = {};
    furniture_places = {};
    language = readSavedLanguage();
    if (Array.isArray(saved.park_pets)) {
        park_shown = saved.park_pets.filter(function (id) {
            return Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id);
        }).map(function (id) { return PET_INDEX_BY_ID[id]; }).slice(0, park_most_pets);
        park_shown_chosen = true;
    }
    garden_owned = saved.garden === true;
    if (garden_owned && Array.isArray(saved.garden_pets)) {
        garden_shown = saved.garden_pets.filter(function (id) {
            return Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id);
        }).map(function (id) { return PET_INDEX_BY_ID[id]; }).slice(0, park_most_pets);
        garden_shown_chosen = true;
    }
    park_room = garden_owned && saved.park_room === GARDEN ? GARDEN : 0;
    // The "my look" person was taken out of the park: outfits bought for it are paid back.
    var refunded = refundOutfits(saved);
    // Retired furniture (the plant) is paid back once; the next save no longer lists it.
    (Array.isArray(saved.furniture) ? saved.furniture : []).filter(function (id, index, all) {
        return typeof id === "string" && all.indexOf(id) === index && S.RETIRED_FURNITURE_REFUNDS.hasOwnProperty(id);
    }).forEach(function (id) {
        coins += S.RETIRED_FURNITURE_REFUNDS[id];
        refunded = true;
    });
    [["liked", liked_pets], ["likes_unsent", likes_unsent]].forEach(function (pair) {
        if (!Array.isArray(saved[pair[0]])) return;
        saved[pair[0]].forEach(function (id) {
            if (typeof id === "string" && Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id)) pair[1][id] = true;
        });
    });
    if (Array.isArray(saved.hoodie)) {
        saved.hoodie.forEach(function (id) {
            if (typeof id === "string" && Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id)) hoodie_pets[id] = true;
        });
    }
    // Hangar: only ids the shop still sells; the red plane and "no trail" are always owned.
    [["skins", owned_skins, PLANE_SKINS], ["trails", owned_trails, PLANE_TRAILS]].forEach(function (kind) {
        if (!Array.isArray(saved[kind[0]])) return;
        saved[kind[0]].forEach(function (id) {
            if (kind[2].some(function (item) { return item.id === id; })) kind[1][id] = true;
        });
    });
    // A skin taken out of the shop: its price back, once (the save below drops it).
    if (Array.isArray(saved.skins)) {
        saved.skins.forEach(function (id) {
            if (typeof id === "string" && Object.prototype.hasOwnProperty.call(S.RETIRED_SKIN_REFUNDS, id)) {
                coins += S.RETIRED_SKIN_REFUNDS[id];
                refunded = true;
            }
        });
    }
    plane_skin = owned_skins[saved.plane_skin] ? saved.plane_skin : "red";
    plane_trail = owned_trails[saved.plane_trail] ? saved.plane_trail : "none";
    var selected = PET_INDEX_BY_ID[saved.selected];
    if (selected !== undefined && unlocked_pets[selected]) setPilot(selected);
    // Quiet unless loadVolume finds what this player chose in the settings.
    volume_percent = default_volume_percent;
    last_volume_percent = volume_percent;
    sound_on = true;
    if (refunded) saveProgress();  // Saved without the outfits at once, so the coins are never paid back twice.
}

function track(event, details) {
    if (dev_mode) return;  // The developer's own playing is not counted.
    // The page only defines this when an analytics key was set at build time.
    try {
        if (window.flightFriendsTrack) window.flightFriendsTrack(event, JSON.stringify(details || {}));
    } catch (error) {}  // Statistics must never be able to stop the game.
}

function getPilotId() {
    return PETS[selected_character].id;
}

function getQueryValue(name) {
    var query = window.location.search.replace(/^\?/, "");
    var parts = query ? query.split("&") : [];
    for (var i = 0; i < parts.length; i++) {
        var pair = parts[i].split("=");
        try {
            if (decodeURIComponent(pair[0].replace(/\+/g, " ")) === name) {
                return decodeURIComponent((pair[1] || "").replace(/\+/g, " "));
            }
        } catch (error) {}
    }
    return null;
}

function getLinkedPetId() {
    // A pet's own link looks like: .../fluffy-pilots/?pet=doudou
    return getQueryValue("pet");
}

// The developer's own link: .../fluffy-pilots/?dev=ddd36bc8a1d6
// It gives every pet, piece of furniture and outfit plus lots of coins, sends no statistics,
// and never saves, so the real progress in this browser stays exactly as it was.
var DEV_KEY = "ddd36bc8a1d6";
var dev_mode = false;

// Layout mode (the developer link plus &layout=1): every piece is out at once, so the developer can
// arrange the full room by hand. The arrangement is kept in this browser between visits and
// "Copy layout" puts it on the clipboard, to become the fixed places in main.py.
var layout_mode = false;
var LAYOUT_DRAFT_KEY = "fluffy_pilots_layout_v5";  // v5: starts from the fixed places in main.py.
// Pieces are "fluid", like a web page: each sits at a share of the room's visible width
// (0 = left edge of the screen, 1 = right edge), so a wider screen spreads them out instead of
// leaving bare wall at the sides. Only how high up the floor stays in pixels. Only in layout mode
// can a piece be moved; its share is kept here, and its floor height in furniture_places.
var fluid_places = {};
var park_layout_button = new Rect(596, 72, 176, 40);

function startLayoutMode() {
    starter_furniture_given = starter_gift_given = true;
    FURNITURE.forEach(function (item) { owned_furniture[item.id] = true; });
    stored_furniture = {};
    var draft = {};
    try { draft = JSON.parse(window.localStorage.getItem(LAYOUT_DRAFT_KEY) || "{}") || {}; } catch (error) { draft = {}; }
    var saved = draft.places || {}, savedFluid = draft.fluid || {};
    fluid_places = {};
    FURNITURE.forEach(function (item) {
        var place = saved[item.id];
        if (!Array.isArray(place) || place.length !== 2) return;
        furniture_places[item.id] = place.slice();
        if (typeof savedFluid[item.id] === "number") fluid_places[item.id] = savedFluid[item.id];
    });
}

function getFluidX(share) { return -parkShift + share * (WIDTH + 2 * parkShift); }
function getFluidShare(x) { return Math.round((x + parkShift) / (WIDTH + 2 * parkShift) * 1000) / 1000; }

function saveLayoutDraft() {
    var draft = {places: furniture_places, fluid: fluid_places};
    try { window.localStorage.setItem(LAYOUT_DRAFT_KEY, JSON.stringify(draft)); } catch (error) {}
}

function getLayoutText() {
    var rooms = {living: {}, garden: {}};
    FURNITURE.forEach(function (item) {
        if (!owned_furniture[item.id] || item.board !== undefined) return;
        // As FIXED_PLACES in main.py wants them: [share of the width, floor height].
        var place = getFurniturePlace(item);
        rooms[(item.room || 0) === GARDEN ? "garden" : "living"][item.id] = [getFluidShare(place[0]), place[1]];
    });
    return JSON.stringify(rooms);
}

function copyLayout() {
    var text = getLayoutText();
    function done() { park_message = [language === "zh" ? "布局已复制，粘贴给 Claude 就行" : "Layout copied", park_message_frames * 2]; }
    try {
        navigator.clipboard.writeText(text).then(done, function () { window.prompt("Copy:", text); });
    } catch (error) {
        window.prompt("Copy:", text);
    }
}

function isDevLink() {
    return getQueryValue("dev") === DEV_KEY;
}

function giveEverything() {
    PETS.forEach(function (pet, index) { unlocked_pets[index] = true; });
    // "&furniture=0" starts with nothing bought, to try the dashed furniture.
    var empty = getQueryValue("furniture") === "0";
    owned_furniture = {};
    FURNITURE.forEach(function (item) { if (!empty || item.free) owned_furniture[item.id] = true; });
    garden_owned = true;
    coins = 99999;
}

function isOwnerLink() {
    // The owner's email link adds one more part: .../?pet=doudou&owner=1
    return getQueryValue("owner") === "1";
}

function giveStarterFurniture() {
    // Once per player, new or old: a few pieces, so the park is never an empty room.
    if (starter_furniture_given) return [];
    var gift = S.STARTER_FURNITURE.filter(function (id) { return !owned_furniture[id]; });
    gift.forEach(function (id) { owned_furniture[id] = true; });
    starter_furniture_given = true;
    saveProgress();
    return gift;
}

function giveStarterGift() {
    // Once per player, new or old: two random friends they do not have yet, one dog and one cat,
    // so the park has both from the start. Runs after a pet's link, so the gift is always two
    // others besides the linked pet. If one kind is all unlocked already, the other kind fills in.
    if (starter_gift_given) return [];
    var locked = getLockedPets();
    var gift = [];
    ["dog", "cat"].forEach(function (kind) {
        var choices = locked.filter(function (index) { return getParkKind(index) === kind && gift.indexOf(index) < 0; });
        if (choices.length && gift.length < S.starter_gift_size) gift.push(choice(choices));
    });
    var rest = locked.filter(function (index) { return gift.indexOf(index) < 0; });
    gift = gift.concat(sample(rest, Math.min(S.starter_gift_size - gift.length, rest.length)));
    gift.forEach(function (index) { unlocked_pets[index] = true; });
    home_display_pets = ["erbao"].concat(gift.map(function (pet) { return PETS[pet].id; }));
    starter_gift_given = true;
    saveProgress();
    track("starter_gift", {pets: gift.map(function (index) { return PETS[index].id; })});
    return gift;
}

function giveOwnerReward(pet) {
    // Runs once per pet: the crown, plus a random friend the owner has not met yet.
    owned_pets[pet] = true;
    var locked = getLockedPets();
    var bonus = sample(locked, Math.min(S.owner_bonus_size, locked.length));
    bonus.forEach(function (index) { unlocked_pets[index] = true; });
    return bonus;
}

function getContributorNumber(pet) {
    var count = 0;
    for (var index = 0; index <= pet; index++) if (!PETS[index].founder) count += 1;
    return count;
}

function applyPetLink(petId, isOwner) {
    // One owner's link can bring several pets, with commas: ?pet=haishen,buding&owner=1
    var pets = [];
    (petId === null ? [] : String(petId).split(",")).forEach(function (one) {
        one = one.trim();
        if (!Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, one)) return;
        var pet = PET_INDEX_BY_ID[one];
        if (pets.indexOf(pet) < 0) pets.push(pet);
    });
    if (!pets.length) return false;
    linked_pet = pets[0];
    linked_pets = pets;
    // Unlocked first, so a bonus friend is never one of the pets this link already brings.
    pets.forEach(function (pet) { unlocked_pets[pet] = true; });
    var pages = [];
    pets.forEach(function (pet) {
        var newOwner = !!isOwner && !owned_pets[pet];
        // Opening the same link again goes straight to the game.
        if (newOwner || !welcomed_pets[pet]) {
            var bonus = newOwner ? giveOwnerReward(pet) : [];
            pages.push([pet, newOwner, bonus]);
            welcomed_pets[pet] = true;
            track("pet_link_welcome", {pet: PETS[pet].id, owner: newOwner, bonus: bonus.length});
        }
    });
    setPilot(pets[0]);
    welcome_pet = pets[0];
    useLinkLanguage(pets[0], pages);
    link_page_queue = pages;
    showNextLinkPage();
    saveProgress();
    return true;
}

function useLinkLanguage(pet, pages) {
    if (LANGUAGES.indexOf(getQueryValue("lang")) >= 0) return;
    // A pet sent in through the English form has its links open in English, e.g. Magnum.
    // Every other pet came from the Chinese 问卷星 form, so its links open in Chinese.
    // Only when its page is about to show, so a player who switched back keeps their choice.
    var wanted = PETS[pet].link_language || "zh";
    if (pages.length && LANGUAGES.indexOf(wanted) >= 0 && wanted !== language) {
        language = wanted;
        showPageLanguage();
    }
}

function showNextLinkPage() {
    // Each pet from the link gets its own page, one after another.
    var page = link_page_queue.shift();
    if (page) {
        link_page_pet = page[0];
        link_page_is_owner = page[1];
        link_page_bonus = page[2];
    } else {
        link_page_pet = null;
    }
}

// -------------------------
// Game state
// -------------------------
function resetBird() {
    bird_y = 300;
    bird_velocity = 0;
    fly_held_frames = 0; // Each flight counts the hold from the start (the finger may still be down).
}

function updateBird() {
    bird_velocity = Math.min(bird_velocity + gravity, maximum_fall_speed);
    fly_held_frames = fly_held ? fly_held_frames + 1 : 0;
    if (fly_held_frames > hold_start_frames) {
        // Held longer than a tap: the engine pushes up harder than gravity, up to the fastest
        // climb (a faster rise, like the beginner's bounce, is not slowed down).
        bird_velocity = Math.max(bird_velocity - hold_thrust, Math.min(bird_velocity, -hold_climb_speed));
        // Small puffs while the engine runs, so a held climb leaves a trail like tapping does.
        if (fly_held_frames % hold_puff_every === 0) flap_puffs.push([bird_x - 34, bird_y + 12, 6]);
    }
    bird_y += bird_velocity;
}

function resetGame() {
    homeStage = "home";
    homeTransition = null;
    homeGroundTrail = null;
    resetBoardRun();
    resetBird();
    newly_found_dogs.length = 0;
    pipes = [createPipe()];
    leaving_pipes = [];
    score = 0;
    pipe_scroll_remainder = 0.0;
    started = false;
    game_over = false;
    run_quit = false;
    results_shown_at = null;
    new_best = false;
    paused = false;
    paused_plane = null;
    death_started_at = null;
    explosion_particles = [];
    death_image = null;
    current_theme = 0;
    previous_theme = null;
    theme_fade = 1.0;
    flap_puffs = [];
    flight_trail = [];
    hangar_open = false;
    score_pop_frames = 0;
    obstacles_until_animal = chooseNextAnimalDelay();
    album_open = false;
    park_open = false;
    album_page = 0;
    weather = "clear";
    next_weather = null;
    weather_amount = 0.0;
    weather_starts_at = null;
    weather_ends_at = null;
    last_weather = null;
    welcome_pet = null;
    coins_this_run = 0;
    coin_pops = [];
    if (challenge) { challenge.run_beaten = false; challenge.cheer_at = null; challenge.pop_at = null; }
    // The share window left the challenge link in the address bar (for WeChat's own "…" share);
    // a new run puts the page's own address back.
    if (window.flightFriendsShare) window.flightFriendsShare.restoreAddress();
}

function onCharacterScreen() {
    return !started && !game_over && death_started_at === null;
}

function setPilot(index) {
    selected_character = index;
    pilot_head = characterHeads[index];
    if (getSlotPets().indexOf(index) < 0) partner_slot_pet = index;
}

function selectCharacter(index) {
    if (!onCharacterScreen() || !(index >= 0 && index < PETS.length) || !unlocked_pets[index]) return false;
    setPilot(index);
    return true;
}

function getUploadFormUrl() {
    // Players using the English game get the English questionnaire, when there is one.
    return language === "en" && UPLOAD_FORM_URL_EN ? UPLOAD_FORM_URL_EN : UPLOAD_FORM_URL;
}

function openUploadForm() {
    var address = getUploadFormUrl();
    track("upload_click", {pet: getPilotId(), form_language: address === UPLOAD_FORM_URL_EN ? "en" : "zh"});
    // If the browser blocks the new tab, open the form in this tab instead.
    var opened = null;
    try { opened = window.open(address, "_blank"); } catch (error) {}
    if (!opened) window.location.href = address;
}

function getPetOrder() {
    // Unlocked pets come first, so four friends fill cards 1 to 4 and the locked
    // ones follow. Within each group: the linked pet, then founders, then the rest.
    var base = linked_pets.slice();
    FOUNDER_PETS.forEach(function (pet) { if (base.indexOf(pet) < 0) base.push(pet); });
    for (var pet = 0; pet < PETS.length; pet++) if (base.indexOf(pet) < 0) base.push(pet);
    return base.filter(function (pet) { return unlocked_pets[pet]; })
        .concat(base.filter(function (pet) { return !unlocked_pets[pet]; }));
}

function getSlotPets() {
    var slots = getPetOrder().slice(0, 7);
    // With more than seven friends, the last card shows the one picked from the album.
    if (unlocked_pets[partner_slot_pet] && slots.indexOf(partner_slot_pet) < 0) slots[6] = partner_slot_pet;
    return slots;
}

function useNewDog() {
    // On the crash screen, each press of C moves on to the next dog found in this run.
    if (game_over && newly_found_dogs.length) {
        var position = newly_found_dogs.indexOf(selected_character);
        setPilot(newly_found_dogs[(position + 1) % newly_found_dogs.length]);
        saveProgress();
    }
}


function recordRunStart() {
    runs_this_visit += 1;
    run_started_at = ticks();
    if (!has_played) {
        has_played = true;
        saveProgress();
    }
    track("game_start", {pet: getPilotId(), run: runs_this_visit,
                         pets_unlocked: countKeys(unlocked_pets), collection_limit: S.pets_per_run_limit});
}

function resultsJustShown() {
    // True for a moment after the results appear: taps meant for flying are ignored.
    return game_over && results_shown_at !== null && ticks() - results_shown_at < results_tap_guard;
}

function flapOrStart() {
    if (homeStage === "pick" && onCharacterScreen() && !park_open && !catch_open && !quiz_open && !album_open && !hangar_open) {
        if (!homeTransition) homeTransition = {kind: "fly", since: ticks(), fromY: getPickPlaneY()};
        return;
    }
    if (paused || (death_started_at !== null && !game_over)) return;
    if (resultsJustShown()) return;
    if (game_over) resetGame();
    if (!started) recordRunStart();
    started = true;
    game_over = false;
    bird_velocity = jump_strength;
    flap_puffs.push([bird_x - 34, bird_y + 12, 0]);
    playSound("flap");
}

function getAlbumPagePets() {
    var first = album_page * album_page_size;
    return getPetOrder().slice(first, first + album_page_size);
}

function chooseAlbumPet(position) {
    var pagePets = getAlbumPagePets();
    if (position < pagePets.length && selectCharacter(pagePets[position])) album_open = false;
}

function numberKey(event) {
    // "1" to "8" give 0 to 7; anything else gives -1.
    return event.type === "key" && /^[1-8]$/.test(event.key) ? Number(event.key) - 1 : -1;
}

function handleAlbum(event) {
    var pages = Math.floor((PETS.length - 1) / album_page_size) + 1;
    if (event.type === "key") {
        var number = numberKey(event);
        if (event.key === "Escape" || event.key === "8") {
            album_open = false;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            album_page = pmod(album_page + (event.key === "ArrowLeft" ? -1 : 1), pages);
        } else if (number >= 0 && number < album_page_size) {
            chooseAlbumPet(number);
        }
        return true;  // Keys belong to the album, so space cannot start a game behind it.
    }
    if (event.type === "click") {
        if (album_previous_button.contains(event.x, event.y)) {
            album_page = pmod(album_page - 1, pages);
        } else if (album_next_button.contains(event.x, event.y)) {
            album_page = pmod(album_page + 1, pages);
        } else if (album_back_button.contains(event.x, event.y)) {
            album_open = false;
        } else {
            album_cards.forEach(function (rect, position) {
                if (rect.contains(event.x, event.y)) chooseAlbumPet(position);
            });
        }
        return true;
    }
    return false;
}

function handleLinkPage(event) {
    // The page sits on top of everything until the player accepts the new friend.
    if (link_page_pet === null) return false;
    var closes = (event.type === "key" && (event.key === " " || event.key === "Enter")) ||
                 (event.type === "click" && link_page_button.contains(event.x, event.y));
    if (closes) showNextLinkPage();
    return true;
}

function onFirstScreen() {
    // A visitor who has never flown: the title, one line on how to play and one big button.
    // The friend picker, the album, the park and the rest come after the first flight.
    return homeStage === "home" && !has_played && onCharacterScreen() && link_page_pet === null &&
           !park_open && !quiz_open && !catch_open && !album_open && !hangar_open;
}

function handleFirstScreen(event) {
    if (event.type === "click") {
        if (language_button.contains(event.x, event.y)) switchLanguage();
        else flapOrStart();  // Anywhere else on the screen starts the flight.
        return true;
    }
    if (event.type === "key" && event.key === "l") {
        switchLanguage();
        return true;
    }
    if (event.type === "key" && event.key === "Enter") {
        flapOrStart();
        return true;
    }
    // Space starts the flight below, as on every screen. No other key opens anything yet.
    return event.type === "key" && event.key !== " ";
}

function handleCharacterSelection(event) {
    if (!onCharacterScreen()) return false;
    if (park_open) return handlePark(event);
    if (quiz_open) return handleQuiz(event);
    if (box_open) return handleBoxGame(event);
    if (flip_open) return handleFlipGame(event);
    if (catch_open) return handleCatch(event);
    if (album_open) return handleAlbum(event);
    if (hangar_open) return handleHangar(event);
    if (homeTransition) return true;
    if (homeStage === "home") return handlePreviewHome(event);
    if (homeStage === "games") return handleOtherGames(event);
    if ((event.type === "key" && event.key === "Escape") ||
        (event.type === "click" && homeBack.contains(event.x, event.y))) {
        homeStage = "home";
        return true;
    }
    var pets = getPickPets(), page = getPickPage(), shown = pets.slice(page * PICK_PAGE_SIZE, (page + 1) * PICK_PAGE_SIZE);
    if (event.type === "key") {
        var number = numberKey(event);
        if (number >= 0 && number < shown.length) {
            choosePickPet(shown[number]);
            return true;
        }
        if (event.key === "8") {
            album_open = true;
            return true;
        }
        if (event.key === "l") {
            switchLanguage();
            return true;
        }
        if (event.key === "Enter") {
            flapOrStart();
            return true;
        }
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            turnPickPage(event.key === "ArrowUp" ? -1 : 1);
            return true;
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            // Locked friends are skipped: the arrows only move between pets you own.
            var owned = pets.filter(function (pet) { return unlocked_pets[pet]; });
            var position = owned.indexOf(selected_character);
            choosePickPet(owned[pmod(position + (event.key === "ArrowLeft" ? -1 : 1), owned.length)]);
            pickPage = null;  // The page follows the chosen friend.
            return true;
        }
    }
    if (event.type === "click") {
        for (var i = 0; i < shown.length; i++) {
            if (pickTiles[i].contains(event.x, event.y)) {
                choosePickPet(shown[i]);
                return true;
            }
        }
        if (getPickPageCount() > 1 && pickPrevious.contains(event.x, event.y)) { turnPickPage(-1); return true; }
        if (getPickPageCount() > 1 && pickNext.contains(event.x, event.y)) { turnPickPage(1); return true; }
        if (flightAlbumCard.contains(event.x, event.y)) {
            album_open = true;
            return true;
        }
        if (pickHangarButton.contains(event.x, event.y)) {
            openHangar();
            return true;
        }
        if (language_button.contains(event.x, event.y)) {
            switchLanguage();
            return true;
        }
        if (flightStartButton.contains(event.x, event.y)) {
            flapOrStart();
            return true;
        }
    }
    return false;
}

function isFlying() {
    // In the middle of a flight, paused or not; not before the first flap, not while crashing.
    return started && death_started_at === null && !game_over;
}

function endRunEarly() {
    // R, Esc or the phone's pause screen in the middle of a flight: no crash, but the same
    // results page, and everything saved.
    if (!isFlying()) return false;
    track("game_over", {pet: getPilotId(), run: runs_this_visit, score: score,
                        seconds: Math.round((ticks() - run_started_at) / 1000),
                        dogs_found: newly_found_dogs.length, coins: coins_this_run,
                        pets_unlocked: countKeys(unlocked_pets), collection_limit: S.pets_per_run_limit,
                        ended: "quit"});
    noteRun(score);
    saveProgress();
    started = false;
    paused = false;
    paused_plane = null;
    run_quit = true;
    game_over = true;
    results_shown_at = ticks();
    if (newly_found_dogs.length) playSound("new_friend");  // The results card shows the new friend.
    tellApp("afterRun");
    return true;
}

function handleFlightKey(key) {
    // R and Esc in the middle of a flight end it with the results page. Returns true if used.
    if ((key === "r" || key === "R" || key === "Escape") && isFlying()) return endRunEarly();
    return false;
}

function handleDeath() {
    // A collision can touch both an obstacle and a screen edge in the same frame.
    if (!started) return;
    track("game_over", {pet: getPilotId(), run: runs_this_visit, score: score,
                        seconds: Math.round((ticks() - run_started_at) / 1000),
                        dogs_found: newly_found_dogs.length, coins: coins_this_run,
                        pets_unlocked: countKeys(unlocked_pets), collection_limit: S.pets_per_run_limit,
                        ended: "crash"});
    noteRun(score);
    saveProgress();
    death_image = makePlaneSprite(true);
    started = false;
    death_started_at = ticks();
    playSound("crash");
    explosion_particles = [];
    var colors = [[255, 230, 80], [255, 150, 35], [255, 75, 30]];
    for (var i = 0; i < 64; i++) {
        var angle = Math.PI * 2 * i / 64;
        var speed = 140 + Math.random() * 240;
        explosion_particles.push([Math.cos(angle) * speed, Math.sin(angle) * speed, randint(5, 11), choice(colors)]);
    }
}

function circle(color, alpha, x, y, radius, width) {
    if (radius <= 0) return;
    screen.beginPath();
    if (width) {
        screen.strokeStyle = css(color, alpha);
        screen.lineWidth = width;
        screen.arc(x, y, Math.max(0.5, radius - width / 2), 0, Math.PI * 2);
        screen.stroke();
    } else {
        screen.fillStyle = css(color, alpha);
        screen.arc(x, y, radius, 0, Math.PI * 2);
        screen.fill();
    }
}

function drawDeathEffect() {
    var elapsed = (ticks() - death_started_at) / 1000;
    var progress = Math.min(elapsed / (death_duration / 1000), 1);
    var centerY = Math.max(bird_radius, Math.min(HEIGHT - bird_radius, bird_y));
    var i;

    if (elapsed < 0.9) {
        var remaining = 1 - elapsed / 0.9;
        for (i = 0; i < explosion_particles.length; i += 6) {
            var smoke = explosion_particles[i];
            circle([70, 55, 65], 100 * remaining, Math.floor(bird_x + smoke[0] * elapsed * 0.3),
                   Math.floor(centerY + smoke[1] * elapsed * 0.2 - elapsed * 45), Math.floor(10 + elapsed * 30));
        }
        if (elapsed < 0.55) {
            var waveFade = 1 - elapsed / 0.55;
            [[1, [255, 230, 130]], [0.75, [255, 120, 35]]].forEach(function (wave) {
                circle(wave[1], 220 * waveFade, bird_x, Math.floor(centerY),
                       Math.floor((20 + elapsed * 260) * wave[0]), Math.max(1, Math.floor(7 * waveFade)));
            });
        }
        if (elapsed < 0.35) {
            var radius = 24 + 65 * Math.sin(Math.PI * elapsed / 0.35);
            [[1, [255, 65, 20]], [0.72, [255, 165, 25]], [0.4, [255, 245, 170]]].forEach(function (flame) {
                screen.fillStyle = css(flame[1], 255 * (1 - elapsed / 0.35));
                screen.beginPath();
                for (var point = 0; point < 24; point++) {
                    var angle = Math.PI * 2 * point / 24;
                    var length = radius * flame[0] * (point % 2 === 0 ? 1 : 0.6);
                    screen.lineTo(bird_x + Math.cos(angle) * length, centerY + Math.sin(angle) * length);
                }
                screen.closePath();
                screen.fill();
            });
        }
        explosion_particles.forEach(function (particle) {
            var vx = particle[0], vy = particle[1];
            var x = Math.floor(bird_x + vx * elapsed);
            var y = Math.floor(centerY + vy * elapsed + 150 * elapsed * elapsed);
            screen.strokeStyle = css(particle[3], 220 * remaining);
            screen.lineWidth = 2;
            screen.beginPath();
            screen.moveTo(Math.floor(x - vx * 0.035), Math.floor(y - vy * 0.035));
            screen.lineTo(x, y);
            screen.stroke();
            circle(particle[3], 255 * remaining, x, y, Math.max(1, Math.floor(particle[2] * remaining)));
        });
    }

    var displayY = centerY - 45 * Math.sin(Math.PI * progress) + 50 * progress * progress;
    displayY = Math.max(bird_radius, Math.min(HEIGHT - bird_radius, displayY));
    drawTurned(death_image, bird_x, Math.floor(displayY), 180 * Math.min(elapsed / 0.6, 1));

    if (elapsed < 0.7) {
        var textScale = 5 + Math.floor(2 * Math.min(elapsed / 0.1, 1));
        var width = boomImage.width * textScale, height = boomImage.height * textScale;
        var left = bird_x + 30 - Math.floor(width / 2);
        var top = Math.floor(centerY - 75 - elapsed * 35) - Math.floor(height / 2);
        left = Math.max(6, Math.min(WIDTH - 6 - width, left));
        top = Math.max(6, Math.min(HEIGHT - 6 - height, top));
        screen.save();
        screen.imageSmoothingEnabled = false;
        screen.globalAlpha = Math.max(0, Math.min(1, (0.7 - elapsed) / 0.2));
        screen.drawImage(boomImage, left, top, width, height);
        screen.restore();
    }
}

function getShakeOffset(elapsed) {
    // A hard jolt that dies away quickly, like a phone buzzing in the hand.
    if (elapsed >= shake_duration) return [0, 0];
    var strength = shake_strength * Math.pow(1 - elapsed / shake_duration, 2);
    return [Math.round(Math.sin(elapsed * 120) * strength), Math.round(Math.cos(elapsed * 97) * strength)];
}

var shakeCopy = null;
function shakeScreen() {
    // Shake only the picture; the collision positions never move.
    var elapsed = (ticks() - death_started_at) / 1000;
    var offset = getShakeOffset(elapsed);
    if (offset[0] || offset[1]) {
        if (!shakeCopy || shakeCopy.width !== canvas.width) shakeCopy = makeCanvas(canvas.width, canvas.height);
        var pen = shakeCopy.getContext("2d");
        pen.clearRect(0, 0, shakeCopy.width, shakeCopy.height);
        pen.drawImage(canvas, 0, 0);
        // The unmoved picture stays underneath, so no gap shows at the edges.
        screen.drawImage(shakeCopy, offset[0] - SIDE, offset[1], getFullWidth(), HEIGHT);
    }
    if (elapsed < 0.08) {  // A brief hot flash.
        screen.save();
        screen.globalCompositeOperation = "lighter";
        screen.fillStyle = "rgb(90,40,30)";
        fillWhole();
        screen.restore();
    }
}

// -------------------------
// Weather and scenery
// -------------------------
function weatherAllowed(kind, theme) {
    var themes = S.WEATHER_THEMES[kind] || [0, 1, 2];
    return (kind === "clear" || WEATHERS.includes(kind)) && themes.includes(theme);
}

function updateWeather() {
    // About every 25 obstacles a spell of weather rolls in, lasts weather_lasts points, then clears.
    var target = started ? Math.floor(score / points_per_theme) % SKY_THEMES.length : current_theme;
    if (!weatherAllowed(weather, target) || (next_weather !== null && !weatherAllowed(next_weather, target))) next_weather = "clear";
    if (started) {
        if (weather_starts_at === null) {
            weather_starts_at = score + randint(S.weather_gap[0], S.weather_gap[1]);
        }
        if (weather_ends_at === null && score >= weather_starts_at) {
            // Never the same weather twice in a row.
            next_weather = choice(WEATHERS.filter(function (kind) { return kind !== last_weather && weatherAllowed(kind, target); }));
            last_weather = next_weather;
            weather_ends_at = score + S.weather_lasts;
        } else if (weather_ends_at !== null && score >= weather_ends_at) {
            next_weather = "clear";
            weather_ends_at = null;
            weather_starts_at = score + randint(S.weather_gap[0], S.weather_gap[1]);
        }
    }
    var step = 1 / S.weather_fade_frames;
    if (next_weather === null) {
        weather_amount = Math.min(1.0, weather_amount + step);
    } else {
        weather_amount = Math.max(0.0, weather_amount - step);
        if (weather_amount === 0.0) {
            weather = next_weather;
            next_weather = null;
        }
    }
}

function updateScenery() {
    updatePreviewTransition();
    if (hangar_open && onCharacterScreen()) updateHangar();
    if (!paused) {
        ambient_frames += 1;
        updateWeather();
    }
    if (started && !paused) {
        world_scroll += getDifficulty(score)[1];
        flap_puffs.forEach(function (puff) {
            puff[0] -= 4;
            puff[2] += 1;
        });
        flap_puffs = flap_puffs.filter(function (puff) { return puff[2] < 24; });
        var tail = getFlightTail();
        flight_trail = updateTrail(flight_trail, plane_trail, tail[0], tail[1], getDifficulty(score)[1]);
        score_pop_frames = Math.max(0, score_pop_frames - 1);
        updateCoinPops();
    } else if (onCharacterScreen()) {
        world_scroll += homeTransition && homeTransition.kind === "fly" ? getLaunchScrollSpeed() : 0.8;
        if (park_open) updatePark();
        if (quiz_open) updateQuiz();
        if (box_open) updateBoxGame();
        if (flip_open) updateFlipGame();
        if (catch_open) updateCatch();
    }
    var targetTheme = Math.floor(score / points_per_theme) % SKY_THEMES.length;
    if (targetTheme !== current_theme) {
        previous_theme = current_theme;
        current_theme = targetTheme;
        theme_fade = 0.0;
    } else if (previous_theme !== null && !paused) {
        theme_fade = Math.min(1.0, theme_fade + 1 / S.theme_fade_frames);
        if (theme_fade === 1.0) previous_theme = null;
    }
    syncPageSky();
}

function syncPageSky() {
    // The web page behind the game shows the same sky as the game.
    if (page_theme !== current_theme) {
        page_theme = current_theme;
        document.body.setAttribute("data-theme", String(current_theme));
    }
}

function blitWrapped(layer, y, speedFactor, alpha) {
    // Distant layers move more slowly, which makes the flat scene feel deep.
    if (alpha <= 0) return;
    var offset = pmod(Math.floor(world_scroll * speedFactor), WIDTH);
    screen.globalAlpha = alpha / 255;
    // Two copies cover the play area; a wide phone needs one more on each side.
    for (var copy = SIDE ? -1 : 0; copy <= (SIDE ? 2 : 1); copy++) screen.drawImage(layer, copy * WIDTH - offset, y);
    screen.globalAlpha = 1;
}

function getSceneLayers() {
    if (previous_theme === null) return [[scenery[current_theme], 255]];
    return [[scenery[previous_theme], 255], [scenery[current_theme], Math.round(255 * theme_fade)]];
}

function getSunAndMoonLayers() {
    if (previous_theme === null) return [[scenery[current_theme].body, 255]];
    // The old one leaves during the first half and the new one arrives in the second.
    return [[scenery[previous_theme].body, Math.round(255 * Math.max(0, 1 - theme_fade * 2))],
            [scenery[current_theme].body, Math.round(255 * Math.max(0, theme_fade * 2 - 1))]];
}

function drawBackground() {
    var layers = getSceneLayers();
    layers.forEach(function (layer) {
        screen.globalAlpha = layer[1] / 255;
        screen.drawImage(layer[0].sky, 0, 0);
        if (SIDE) {
            screen.drawImage(layer[0].sky, -WIDTH, 0);
            screen.drawImage(layer[0].sky, WIDTH, 0);
        }
    });
    screen.globalAlpha = 1;
    getSunAndMoonLayers().forEach(function (layer) {
        var alpha = layer[1];
        if (weather === "rain" || weather === "storm") alpha = Math.round(alpha * (1 - 0.6 * weather_amount));
        if (alpha <= 0) return;
        screen.globalAlpha = alpha / 255;
        screen.drawImage(layer[0], sky_body_center[0] - Math.floor(layer[0].width / 2),
                         sky_body_center[1] - Math.floor(layer[0].height / 2));
    });
    screen.globalAlpha = 1;
    layers.forEach(function (layer) { blitWrapped(layer[0].clouds, 10, 0.1, layer[1]); });
    layers.forEach(function (layer) { blitWrapped(layer[0].far, HEIGHT - 260, 0.2, layer[1]); });
    layers.forEach(function (layer) { blitWrapped(layer[0].near, HEIGHT - 190, 0.4, layer[1]); });
    var theme = SKY_THEMES[current_theme];
    drawGroundAnimals(theme.tint);
    if (theme.stars) drawFireflies(); else drawDaytimeAnimals();
}

function multiplyScreen(red, green, blue) {
    screen.save();
    screen.globalCompositeOperation = "multiply";
    screen.fillStyle = "rgb(" + red + "," + green + "," + blue + ")";
    fillWhole();
    screen.restore();
}

function drawWeatherBehind() {
    if (!weatherAllowed(weather, current_theme)) return;
    // Fog and gloom sit behind the obstacles, so the way through always stays clear.
    if (weather === "fog") {
        var strength = SKY_THEMES[current_theme].stars ? 55 : 125;
        var alpha = Math.round(strength * weather_amount);
        blitWrapped(fogLayer, 120, 0.3, alpha);
        blitWrapped(fogLayer, 330, 0.5, alpha);
    } else if (weather === "rain" || weather === "storm") {
        // A cool gray-blue light, like a cloudy afternoon, and heavy clouds drifting over the sun.
        multiplyScreen(255 - Math.round(66 * weather_amount), 255 - Math.round(50 * weather_amount),
                       255 - Math.round(24 * weather_amount));
        getSceneLayers().forEach(function (layer) {
            blitWrapped(layer[0].rain_clouds, 0, 0.15, Math.round(layer[1] * 0.92 * weather_amount));
        });
        if (weather === "storm") drawLightning(weather_amount);
    } else if (weather === "meteors") {
        drawMeteors(ambient_frames, weather_amount);
    } else if (weather === "snow") {
        multiplyScreen(255 - Math.round(23 * weather_amount), 255 - Math.round(13 * weather_amount), 255);
    } else if (weather === "leaves") {
        multiplyScreen(255, 255 - Math.round(14 * weather_amount), 255 - Math.round(26 * weather_amount));
        blitWrapped(autumnLayer, 0, 0.25, Math.round(255 * weather_amount));
    } else if (weather === "osmanthus") {
        blitWrapped(osmanthusLayer, 0, 0.25, Math.round(255 * weather_amount));
    } else if (weather === "petals") {
        // A faint pink wash, and blossom branches drifting past overhead.
        var fade = 22 * weather_amount;
        multiplyScreen(255, Math.round(255 - fade), Math.round(255 - fade * 0.6));
        blitWrapped(blossomLayer, 0, 0.45, Math.round(255 * weather_amount));
    }
}

function drawRain(amount) {
    if (amount <= 0) return;
    var blockWidth = S.RAIN_BLOCK[0], blockHeight = S.RAIN_BLOCK[1];
    screen.save();
    S.RAIN_LAYERS.forEach(function (layer, layerNumber) {
        screen.globalAlpha = layer.opacity * amount / 255;
        for (var number = 0; number < layer.count; number++) {
            var seed = (number * 127 + layerNumber * 311) % 997;
            var x = pmod(seed * 73 - ambient_frames * layer.drift, WIDTH + 40) - 20;
            var y = pmod(seed * 193 + ambient_frames * layer.fall, HEIGHT + 60) - 40;
            for (var block = 0; block < layer.blocks; block++) {
                fillRect(layer.tail, Math.floor(x) + Math.floor(block / 2), Math.floor(y) - block * blockHeight, blockWidth, blockHeight);
            }
        }
    });
    screen.restore();
}

function drawSplash(x, y, age) {
    // Two drops jump up, spread out and fall away.
    var shape = S.SPLASH_SHAPES[Math.floor(age * S.SPLASH_SHAPES.length / S.splash_frames)];
    shape.forEach(function (place) { fillRect(S.SPLASH_COLOR, x + place[0] - 1, y + place[1] - 1, 2, 2); });
}

function drawMeadowSplashes(amount) {
    // Splashes on the meadow: each spot splashes, rests, then moves somewhere new.
    var count = Math.round(10 * amount);
    for (var number = 0; number < count; number++) {
        var time = ambient_frames + number * 11, age = time % 36;
        if (age < S.splash_frames) drawSplash((number * 173 + Math.floor(time / 36) * 311) % WIDTH, HEIGHT - 10, age);
    }
}

function drawBlockSplashes(amount) {
    // And on the grass on top of the ground blocks.
    if (amount < 0.5) return;
    getShownPipes().forEach(function (pair) {
        var bottom = pair[1];
        for (var spot = 0; spot < 2; spot++) {
            var blockTime = ambient_frames + bottom.h * 5 + spot * 17, blockAge = blockTime % 30;
            if (blockAge < S.splash_frames) {
                drawSplash(bottom.x + 10 + (Math.floor(blockTime / 30) * 37 + spot * 29) % (bottom.w - 20),
                           bottom.y + 5, blockAge);
            }
        }
    });
}

function getSnowPosition(number, frame) {
    var depth = number % S.SNOW_FALL_SPEEDS.length;
    var sway = (S.SNOW_SWAY + depth * 2) * Math.sin(frame / (S.SNOW_SWAY_FRAMES + depth * 15) + number);
    var x = 20 + pmod(number * 73, WIDTH - 40) + sway;
    // Re-enter above the sky instead of wrapping in through either side.
    var y = pmod(number * 131 + frame * S.SNOW_FALL_SPEEDS[depth], HEIGHT + 20) - 10;
    return [x, y];
}

function drawWeatherArt(kind, index, x, y, alpha) {
    var rect = S.WEATHER_FRAMES[kind][index];
    screen.save();
    screen.globalAlpha = (alpha === undefined ? 255 : alpha) / 255;
    screen.drawImage(weatherSheet, rect[0], rect[1], rect[2], rect[3], Math.round(x), Math.round(y), rect[2], rect[3]);
    screen.restore();
}

function drawSnow(count) {
    for (var number = 0; number < count; number++) {
        var point = getSnowPosition(number, ambient_frames), size = number % 5 === 0 ? 1 : 0;
        var tilt = [0, 1, 2, 1][(Math.floor(ambient_frames / (38 + number % 5 * 5)) + number) % 4];
        drawWeatherArt("snow", number % 3 * 6 + size * 3 + tilt, point[0], point[1],
                       Math.round((size === 0 ? 225 : 255) * weather_amount));
    }
}

function makePetalFrames(cell) {
    // One petal seen face on, tilted and edge on. Playing them in turn makes it tumble.
    var colors = {s: "rgb(222,104,146)", p: "rgb(246,164,192)", l: "rgb(255,222,232)"};
    var drawings = [[".s.s.", "slpps", "slpps", ".pps.", "..s.."], ["slpps", ".pps.", "..s.."], ["sppps"]];
    var frames = drawings.map(function (drawing) {
        var frame = makeCanvas(drawing[0].length * cell, drawing.length * cell), pen = frame.getContext("2d");
        drawing.forEach(function (line, row) {
            for (var column = 0; column < line.length; column++) {
                if (line[column] === ".") continue;
                pen.fillStyle = colors[line[column]];
                pen.fillRect(column * cell, row * cell, cell, cell);
            }
        });
        return frame;
    });
    frames.push(frames[1]);  // Back through the tilt, so the tumble loops smoothly.
    return [0, 90, 180, 270].map(function (turn) {
        return frames.map(function (frame) {
            var sideways = turn === 90 || turn === 270;
            var turned = makeCanvas(sideways ? frame.height : frame.width, sideways ? frame.width : frame.height);
            var pen = turned.getContext("2d");
            pen.translate(turned.width / 2, turned.height / 2);
            pen.rotate(-turn * Math.PI / 180);
            pen.drawImage(frame, -frame.width / 2, -frame.height / 2);
            return turned;
        });
    });
}

var nearPetalFrames = makePetalFrames(3), farPetalFrames = makePetalFrames(2);

function drawPetals(count) {
    for (var number = 0; number < count; number++) {
        // Every third petal is closer: larger, and falling faster.
        var near = number % 3 === 0;
        var drift = 1.3 + number % 4 * 0.3 + (near ? 0.6 : 0);
        var x = pmod(number * 97 - ambient_frames * drift + 34 * Math.sin(ambient_frames / 45 + number), WIDTH + 40) - 20;
        var y = pmod(number * 113 + ambient_frames * (0.8 + number % 3 * 0.3 + (near ? 0.5 : 0)) +
                     10 * Math.sin(ambient_frames / 22 + number * 2), HEIGHT + 40) - 20;
        var frames = (near ? nearPetalFrames : farPetalFrames)[number % 4];
        screen.drawImage(frames[(Math.floor(ambient_frames / (9 + number % 5 * 2)) + number) % 4], Math.floor(x), Math.floor(y));
    }
}

function drawDandelions(count) {
    for (var number = 0; number < count; number++) {
        var depth = number % 3;
        var phase = ambient_frames / (105 + depth * 22) + number * 2.3;
        var x = pmod(number * 137 - ambient_frames * (0.55 + depth * 0.25) + 24 * Math.sin(phase), WIDTH + 60) - 30;
        var y = pmod(number * 179 - ambient_frames * (0.12 + depth * 0.06) + 15 * Math.sin(phase * 1.3), HEIGHT + 40) - 20;
        var tilt = (Math.floor(ambient_frames / 25) + number) % 4;
        drawWeatherArt("dandelions", depth * 4 + tilt, x, y, Math.round((155 + depth * 35) * weather_amount));
    }
}

function drawOsmanthus(count) {
    for (var number = 0; number < count; number++) {
        var near = number % 3 === 0;
        var x = pmod(number * 97 - ambient_frames * (1.0 + number % 4 * 0.22) + 26 * Math.sin(ambient_frames / 52 + number), WIDTH + 40) - 20;
        var y = pmod(number * 113 + ambient_frames * (1.1 + number % 3 * 0.25) + 7 * Math.sin(ambient_frames / 30 + number * 2), HEIGHT + 40) - 20;
        var tilt = (Math.floor(ambient_frames / 14) + number) % 4;
        drawWeatherArt("osmanthus", (near ? 4 : 0) + tilt, x, y, Math.round(235 * weather_amount));
    }
}

function drawWeatherInFront() {
    if (!weatherAllowed(weather, current_theme)) return;
    // Thin and sparse on purpose: it must never hide an obstacle's edge.
    if (weather === "rain" || weather === "storm") {
        drawAcross(function () {
            drawRain(weather_amount);
            drawMeadowSplashes(weather_amount);
        });
        drawBlockSplashes(weather_amount);
    }
    else if (weather === "leaves") drawAcross(function () { drawLeaves(Math.round(24 * weather_amount)); });
    else if (weather === "snow") drawAcross(function () { drawSnow(Math.round(42 * weather_amount)); });
    else if (weather === "dandelions") drawAcross(function () { drawDandelions(Math.round(32 * weather_amount)); });
    else if (weather === "osmanthus") drawAcross(function () { drawOsmanthus(Math.round(30 * weather_amount)); });
    else if (weather === "petals") drawAcross(function () { drawPetals(Math.round(42 * weather_amount)); });
}



var meteorLayers;
function drawMeteors(frame, amount) {
    if (amount <= 0) return;
    // Paint at game resolution so the pixel edges match the Python version.
    if (!meteorLayers || meteorLayers[0].width !== getFullWidth()) {
        meteorLayers = [makeCanvas(getFullWidth(), 600), makeCanvas(getFullWidth(), 600)];
    }
    var layers = meteorLayers;
    var glow = layers[0].getContext("2d"), light = layers[1].getContext("2d");
    [glow, light].forEach(function (pen) {
        pen.setTransform(1, 0, 0, 1, 0, 0);
        pen.clearRect(0, 0, getFullWidth(), 600);
        pen.setTransform(1, 0, 0, 1, SIDE, 0);
    });
    function color(ctx, rgb, alpha) {
        ctx.strokeStyle = ctx.fillStyle = "rgba(" + rgb + "," + Math.round(alpha) / 255 + ")";
    }
    function line(ctx, rgb, alpha, x, y, ex, ey, width) {
        color(ctx, rgb, alpha); ctx.lineWidth = width;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(ex, ey); ctx.stroke();
    }
    function circle(ctx, rgb, alpha, x, y, radius) {
        color(ctx, rgb, alpha); ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
    }
    for (var n = 0; n < 12; n++) {
        var depth = n % 3, lifetime = [94, 108, 120][depth];
        var age = (frame + n * 27 + (n % 3) * 9) % 320;
        if (age >= lifetime) continue;
        var speed = [4.2, 5.1, 6.2][depth], slope = .46 + (n % 4) * .035;
        var x = 400 + (n * 179 % 400) - age * speed;
        var y = -55 + (n * 67 % 160) + age * speed * slope;
        var fade = Math.min(1, age / 9, (lifetime - age) / 24) * amount;
        var tailLength = [86, 124, 168][depth];
        for (var segment = 47; segment >= 0; segment--) {
            var t = segment / 48, strength = Math.pow(1 - t, 1.7) * fade;
            var px = Math.round((x + t * tailLength) / 2) * 2;
            var py = Math.round((y - t * tailLength * slope) / 2) * 2;
            var next = Math.min(1, t + 1 / 48);
            var ex = Math.round((x + next * tailLength) / 2) * 2;
            var ey = Math.round((y - next * tailLength * slope) / 2) * 2;
            var width = Math.max(1, Math.round((2 + depth) * (1 - t)));
            line(glow, "83,139,225", 58 * strength, px, py, ex, ey, width * 2 + 8);
            line(light, "133,198,255", 210 * strength, px, py, ex, ey, width * 2);
            if (t < .7) line(light, "224,242,255", 245 * strength, px, py, ex, ey, 2);
        }
        var px = Math.round(x / 2) * 2, py = Math.round(y / 2) * 2, radius = 2 + depth;
        circle(glow, "112,171,255", 80 * fade, px, py, radius + 9);
        circle(light, "187,222,255", 240 * fade, px, py, radius + 1);
        circle(light, "255,250,223", 255 * fade, px - 1, py + 1, radius);
        for (var spark = 0; spark < 4; spark++) {
            var distance = 15 + ((age * 1.9 + spark * 23 + n * 11) % (tailLength - 15));
            var spread = Math.sin(spark * 4.1 + n) * (2 + distance * .035);
            var sx = Math.round((x + distance) / 2) * 2;
            var sy = Math.round((y - distance * slope + spread) / 2) * 2;
            color(light, "187,217,255", 150 * fade * (1 - distance / tailLength));
            light.fillRect(sx, sy, 2, 2);
        }
    }
    layers.forEach(function (layer) { screen.drawImage(layer, -SIDE, 0); });
}

function drawLightning(amount) {
    var pulse = Math.max(0, 1 - Math.abs(ambient_frames % 360 - 12) / 12) * amount;
    if (pulse <= 0) return;
    screen.save();
    screen.globalAlpha = Math.round(18 * pulse) / 255;
    screen.fillStyle = "rgb(224,236,255)"; fillWhole();
    screen.globalAlpha = Math.round(210 * pulse) / 255;
    screen.fillStyle = "rgb(236,244,255)";
    screen.beginPath();
    S.LIGHTNING_POINTS.forEach(function (point, index) {
        if (index === 0) screen.moveTo(point[0], point[1]); else screen.lineTo(point[0], point[1]);
    });
    screen.closePath(); screen.fill(); screen.restore();
}

function drawLeaves(count) {
    for (var number = 0; number < count; number++) {
        var near = number % 4 === 0;
        var x = pmod(number * 101 - ambient_frames * (0.55 + number % 3 * 0.15) +
                     (near ? 44 : 28) * Math.sin(ambient_frames / (85 + number % 4 * 12) + number), WIDTH + 80) - 40;
        var y = pmod(number * 127 + ambient_frames * (0.6 + number % 3 * 0.12 + (near ? 0.12 : 0)) +
                     8 * Math.sin(ambient_frames / 65 + number), HEIGHT + 80) - 40;
        var turn = (Math.floor(ambient_frames / (14 + number % 5 * 3)) + number) % 8;
        drawWeatherArt("maple", number % 3 * 16 + (near ? 8 : 0) + turn, x, y,
                       Math.round((near ? 255 : 230) * weather_amount));
    }
}

function drawFireflies() {
    // Each firefly follows its own wave and glows on and off as time passes.
    var time = ambient_frames / 60;
    for (var index = 0; index < 14; index++) {
        var x = pmod(index * 61 - world_scroll * 0.3 + 18 * Math.sin(time + index), getFullWidth()) - SIDE;
        var y = 400 + index * 13 % 150 + 12 * Math.sin(time * 1.4 + index * 2);
        if (Math.sin(time * 2 + index * 1.7) > -0.2) {
            fillRect([150, 170, 70], Math.floor(x) - 2, Math.floor(y) - 2, 8, 8);
            fillRect([246, 250, 140], Math.floor(x), Math.floor(y), 4, 4);
        }
    }
}

function drawDaytimeAnimals() {
    // A small flock crosses the sky, then loops around to the other side.
    [[0, 0], [46, -18], [92, 10]].forEach(function (offset, index) {
        var x = WIDTH + 120 + SIDE - pmod(ambient_frames * 1.5 + offset[0], WIDTH + 320 + 2 * SIDE);
        var y = 76 + offset[1] + 10 * Math.sin(ambient_frames / 40 + index);
        var wingFrame = (Math.floor(ambient_frames / 10) + index) % 2;
        screen.drawImage(getSprite("bird", wingFrame, 2), Math.floor(x), Math.floor(y));
    });
    // Butterflies flap quickly while drifting in loose waves over the meadow.
    for (var index = 0; index < 2; index++) {
        var x = pmod(index * 397 + 40 - world_scroll * 0.6 + 30 * Math.sin(ambient_frames / 45 + index), getFullWidth()) - SIDE;
        var y = 455 + index * 19 % 70 + 14 * Math.sin(ambient_frames / 28 + index * 2);
        var wingFrame = (Math.floor(ambient_frames / 7) + index) % 2;
        screen.drawImage(getSprite("butterfly", wingFrame, 2), Math.floor(x), Math.floor(y));
    }
}

function drawGroundAnimals(tint) {
    // A fox trots slower than the world scrolls, and a rabbit hops along behind it.
    var span = WIDTH + 240 + 2 * SIDE;
    var foxX = pmod(ambient_frames * 1.1 - world_scroll * 0.55 + 330, span) - 120 - SIDE;
    var frame = Math.floor(ambient_frames / 8) % 2;
    screen.drawImage(getSprite("running_fox", frame, 3, tint), Math.floor(foxX), HEIGHT - 58);
    var rabbitX = pmod(ambient_frames * 0.7 - world_scroll * 0.55 + 40, span) - 120 - SIDE;
    var hop = Math.abs(Math.sin(ambient_frames / 14)) * 16;
    screen.drawImage(getSprite("rabbit", getBlinkFrame(2), 2, tint), Math.floor(rabbitX), Math.floor(HEIGHT - 60 - hop));
}

function drawForeground() {
    getSceneLayers().forEach(function (layer) { blitWrapped(layer[0].foreground, HEIGHT - 30, 1.0, layer[1]); });
}

function drawFlyingPlane() {
    var sprite = paused ? paused_plane : (framePlane = makePlaneSprite(started, framePlane));
    // Tilt the picture with the climb or dive; the collision box does not turn.
    screen.save();
    screen.imageSmoothingEnabled = true;
    drawTurned(sprite, bird_x, Math.floor(bird_y), bird_velocity * plane_tilt_per_speed);
    screen.restore();
}

function drawFlapPuffs() {
    flap_puffs.forEach(function (puff) {
        var size = 14 - Math.floor(puff[2] / 2);
        var x = puff[0] - Math.floor(size / 2), y = puff[1] - Math.floor(size / 2);
        fillRect(INK, x - 2, y - 2, size + 4, size + 4);
        fillRect(CREAM, x, y, size, size);
    });
}

// -------------------------
// Score plate and menus
// -------------------------
function drawHud() {
    var plate = new Rect(14, 14, 170, 76);
    drawPixelPanel(plate);
    drawFittedText(tr("score"), [54, 38], 64);
    drawText(String(score), score_pop_frames ? 4 : 3, [128, 36], RED);
    drawFittedText(tr("best_short", {n: best_score}), [plate.centerx(), 69], plate.w - 12, FOREST);
    drawCoinCounter();
    // Always in the same place, so the player can watch the next friend come closer.
    drawNextFriendProgress();
    drawChallengeTarget();
}


function drawCoinCounter() {
    var plate = new Rect(sound_button.x - 140, 14, 128, 52);  // Just left of the settings button.
    drawPixelPanel(plate);
    blitCentered(getSprite("coin", 0, 3), plate.x + 30, plate.centery());
    drawText(String(coins), 3, [plate.x + 84, plate.centery()], DARK_RED);
}

function drawNextFriendProgress(bar, long) {
    // long: the wider bar on the results card, with words that say what the number means.
    if (petLimitReached() && countKeys(unlocked_pets) < PETS.length) {
        bar = bar || new Rect(14, 96, 170, 36);
        drawPixelPanel(bar, LEAF, INK, 3);
        drawFittedText(tr("friend_run_done"), bar.center(), bar.w - 8, CREAM);
        return;
    }
    var left = getPillarsLeft();
    if (left === null) return;
    var needed = getPillarsNeeded();
    bar = bar || new Rect(14, 96, 170, 36);
    drawPixelPanel(bar, CREAM, INK, 3);
    var filled = bar.inflate(-8, -8);
    filled.w = Math.round(filled.w * (needed - left) / needed);
    fillRect(SUN, filled.x, filled.y, filled.w, filled.h);
    var words = long ? (left ? tr("friend_next", {n: left}) : tr("friend_next_here"))
                     : (left ? tr("friend_left", {n: left}) : tr("friend_here"));
    drawFittedText(words, bar.center(), bar.w - 12);
}

var headTops = new Map();
function getHeadTop(picture) {
    // The first row with fur in the middle of the picture: the top of the head,
    // even when ears stick up higher at the sides. Worked out once per picture.
    if (headTops.has(picture)) return headTops.get(picture);
    var row = 0;
    try {
        var copy = makeCanvas(W(picture), H(picture)), pen = copy.getContext("2d");
        pen.drawImage(picture, 0, 0, W(picture), H(picture));  // At its size on screen.
        var middle = Math.floor(W(picture) / 2);
        var data = pen.getImageData(middle - 3, 0, 7, H(picture)).data;
        search: for (var y = 0; y < H(picture); y++) {
            for (var x = 0; x < 7; x++) {
                if (data[(y * 7 + x) * 4 + 3] > 128) { row = y; break search; }
            }
        }
    } catch (error) {}  // If the picture cannot be read, the crown simply sits at the top.
    headTops.set(picture, row);
    return row;
}

function drawCrown(centerX, top, cell) {
    cell = cell || 3;
    var pixels = S.CROWN_PIXELS;
    var left = centerX - Math.floor(pixels[0].length * cell / 2);
    // The dark layer is drawn one cell bigger all round, which makes the outline.
    [[INK, cell], [[255, 200, 62], 0]].forEach(function (layer) {
        screen.fillStyle = css(layer[0], 255);
        pixels.forEach(function (line, row) {
            for (var column = 0; column < line.length; column++) {
                if (line[column] === "#") {
                    screen.fillRect(left + column * cell - layer[1], top + row * cell - layer[1],
                                    cell + layer[1] * 2, cell + layer[1] * 2);
                }
            }
        });
    });
}

function blitCentered(picture, centerX, centerY) {
    drawPicture(picture, centerX - Math.floor(W(picture) / 2), centerY - Math.floor(H(picture) / 2));
}

function drawPetCard(card, pet, number, selected) {
    drawPixelPanel(card, selected ? SUN : CREAM);
    var top = card.y + Math.floor((card.h - 128) / 2);  // The contents are laid out for a 128-high card.
    blitCentered(characterPortraits[pet], card.x + 44, top + 74);
    if (owned_pets[pet]) drawCrown(card.right() - 24, card.y + 6);
    var badge = new Rect(card.x + 8, card.y + 8, 30, 30);
    drawPixelPanel(badge, selected ? LEAF : SAND, INK, 0);
    drawText(String(number), 2, badge.center(), selected ? CREAM : INK);
    var textX = card.x + 133;
    // 98 wide: from just right of the photo to 6 pixels before the card's right edge.
    drawFittedText(getPetName(pet), [textX, top + 32], 98);
    getPetIntro(pet).forEach(function (line, lineNumber) {
        drawFittedText(line, [textX, top + 68 + lineNumber * 26], 108, selected ? INK : FOREST);
    });
}

function drawLockedCard(card, pet, number) {
    drawPixelPanel(card, SAND);
    var top = card.y + Math.floor((card.h - 128) / 2);  // As in drawPetCard.
    blitCentered(getSilhouette(pet), card.x + 44, top + 74);
    var badge = new Rect(card.x + 8, card.y + 8, 30, 30);
    drawPixelPanel(badge, CREAM, INK, 0);
    drawText(String(number), 2, badge.center());
    drawText("？？？", 2, [card.x + 135, top + 50]);
    drawFittedText(tr("locked_1"), [card.x + 135, top + 80], 100, DARK_RED);
    drawFittedText(tr("locked_2"), [card.x + 135, top + 104], 100, DARK_RED);
}

function drawAlbumCard(card) {
    drawPixelPanel(card, LEAF);
    var badge = new Rect(card.x + 8, card.y + 8, 30, 30);
    drawPixelPanel(badge, SAND, INK, 0);
    drawText("8", 2, badge.center());
    drawFittedText(tr("album"), [card.centerx() + 16, card.y + 26], 130, CREAM);
    drawText(countKeys(unlocked_pets) + " / " + PETS.length, 3, [card.centerx(), card.y + 62], SUN, INK);
    if (countKeys(unlocked_pets) >= PETS.length) {
        drawText(tr("album_done"), 2, [card.centerx(), card.y + 104], SUN, INK);
    } else {
        drawNextFriendProgress(new Rect(card.x + 9, card.y + 86, card.w - 18, 34));
    }
}

function drawAlbum() {
    var ribbon = new Rect(236, 22, 328, 62);
    drawPixelPanel(ribbon, LEAF);
    drawText(tr("album"), 3, ribbon.center(), CREAM);
    drawFittedText(tr("album_hint", {n: countKeys(unlocked_pets), total: PETS.length}), [400, 118], 760, CREAM, 2, INK);
    getAlbumPagePets().forEach(function (pet, position) {
        if (unlocked_pets[pet]) drawPetCard(album_cards[position], pet, position + 1, pet === selected_character);
        else drawLockedCard(album_cards[position], pet, position + 1);
    });
    var pages = Math.floor((PETS.length - 1) / album_page_size) + 1;
    [[album_previous_button, tr("previous")], [album_next_button, tr("next")]].forEach(function (item) {
        drawPixelPanel(item[0], CREAM, INK, 4);
        drawText(item[1], 2, item[0].center());
    });
    drawText(tr("page", {n: album_page + 1, total: pages}), 2, [400, 488], CREAM, INK);
    drawPixelPanel(album_back_button, LEAF);
    drawFittedText(tr("album_back"), album_back_button.center(), album_back_button.w - 16, CREAM, 3);
}

var mouseX = -1, mouseY = -1;

function getPickPets() {
    // Friends you have first, then the ones still to meet, the same order as the album.
    return getPetOrder();
}

function getPickPageCount() {
    return Math.max(1, Math.ceil(getPickPets().length / PICK_PAGE_SIZE));
}

function getPickPage() {
    if (pickPage !== null) return pmod(pickPage, getPickPageCount());
    return Math.floor(Math.max(0, getPickPets().indexOf(selected_character)) / PICK_PAGE_SIZE);
}

function turnPickPage(step) {
    pickPage = pmod(getPickPage() + step, getPickPageCount());
}

function choosePickPet(pet) {
    if (unlocked_pets[pet]) {
        if (selectCharacter(pet)) saveProgress();
        pickTip = null;
    } else {
        pickTip = {since: ticks()};
    }
}

function getPickPlaneY() {
    return PICK_PLANE_Y + Math.round(Math.sin(ticks() / 300) * 3);
}

function drawPickArrow(rect, step) {
    var hovered = rect.contains(mouseX, mouseY) && !isTouchScreen;
    drawPixelPanel(rect, hovered ? SUN : CREAM, INK, 2);
    // A stepped pixel triangle pointing left or right.
    var middle = rect.centery(), tip = rect.centerx() + step * 7;
    for (var row = 0; row < 4; row++) {
        var height = 4 + row * 6, x = tip - step * (row * 4) - (step > 0 ? 4 : 0);
        fillRect(INK, x, middle - height / 2, 4, height);
    }
}

function drawPickTile(rect, pet, now) {
    var unlocked = !!unlocked_pets[pet], selected = pet === selected_character;
    var hovered = unlocked && !selected && rect.contains(mouseX, mouseY) && !isTouchScreen;
    var box = rect.move(0, selected ? -6 : hovered ? -3 : 0);
    if (!unlocked) {
        drawPixelPanel(box, [214, 217, 190], [120, 128, 104], 0);
        var silhouette = getSilhouette(pet, false), width = Math.min(80, W(silhouette) * 54 / H(silhouette));
        screen.save(); screen.globalAlpha = .28;
        screen.drawImage(silhouette, box.centerx() - width / 2, box.y + 20, width, 54);
        screen.restore();
        drawText("?", 3, [box.centerx(), box.y + 48], CREAM, [120, 128, 104]);
        drawFittedText(homeWords("还没遇见", "Not met"), [box.centerx(), box.bottom() - 24], box.w - 12, [120, 128, 104], 2);
        return;
    }
    drawPixelPanel(box, selected ? SUN : CREAM, selected ? FOREST : INK, selected ? 5 : 3);
    // The chosen friend's face does a small happy hop now and then.
    var hop = selected && Math.floor(now / 140) % 12 === 0 ? 3 : 0;
    var face = getFittedPortrait(pet, 70, 84);
    drawPicture(face, box.centerx() - W(face) / 2, box.y + 12 - hop);
    var label = new Rect(box.x + 6, box.bottom() - 40, box.w - 12, 32);
    if (selected) fillRect(FOREST, label.x, label.y, label.w, label.h);
    drawPetName(getPetName(pet), label.center(), label.w - 8, selected ? CREAM : INK);
}

// English letters are much smaller than Chinese characters at the same size, and most names are
// too long for whole-number size 2, so they used to drop all the way to size 1. A name in English
// letters now grows to the biggest size that still fits the card, up to the height of the Chinese.
// A long name such as "September" may stand up to half again as tall as it is wide.
var PET_NAME_MOST = 2.5, PET_NAME_TALLER = 1.5, PET_NAME_MARGIN = 4;
function drawPetName(name, center, width, color, most) {
    most = most || PET_NAME_MOST;
    // Three Chinese characters (小布丁) need all of the width to stay at size 2.
    if (/[㐀-鿿]/.test(name)) return drawFittedText(name, center, width, color, Math.min(2, Math.floor(most)));
    width -= PET_NAME_MARGIN;  // Stretched English letters keep a little room from the card edges.
    var key = "name|" + name + "|" + color, small = textCache[key];
    if (!small) {
        small = makeCanvas(measureText(name, false), D.font.height);
        writeLetters(small.getContext("2d"), name, color, 0, 0, false);
        textCache[key] = small;
        textCacheSize += 1;
    }
    // Heavy strokes: the letters are drawn twice, the second copy half a letter pixel to the right.
    var size = Math.min(most, (width - 1) / small.width), bold = Math.max(1 / RES, size / 2);
    size = Math.min(size, (width - bold) / small.width);
    var wide = small.width * size, high = small.height * Math.min(most, size * PET_NAME_TALLER);
    var left = Math.round((center[0] - (wide + bold) / 2) * RES) / RES;
    var top = Math.round((center[1] - high / 2) * RES) / RES;
    screen.imageSmoothingEnabled = false;
    screen.drawImage(small, left, top, wide, high);
    screen.drawImage(small, left + bold, top, wide, high);
}

function drawCharacterSelection() {
    var now = ticks();
    drawLanguageButton();
    drawPixelPanel(homeBack, CREAM, INK, 3);
    drawFittedText(homeWords("首页", "Home"), homeBack.center(), homeBack.w - 12, INK, 2);
    drawPixelPanel(pickTitle, LEAF, INK, 4);
    drawFittedText(homeWords("选择搭档", "Pick a Friend"), pickTitle.center(), pickTitle.w - 24, CREAM, 3);

    // The plane waits in the sky with the chosen friend at the controls; take-off starts here.
    if (!homeTransition || homeTransition.kind !== "fly") {
        framePlane = makePlaneSprite(true, framePlane);
        blitCentered(framePlane, FLIGHT_PREVIEW_X, getPickPlaneY());
    }
    drawPixelPanel(pickNamePlate, CREAM, INK, 4);
    drawFittedText(getPetName(selected_character), [pickNamePlate.centerx(), pickNamePlate.y + 24], pickNamePlate.w - 24, INK, 3);
    var tipShowing = pickTip && now - pickTip.since < 1800;
    var line = tipShowing ? homeWords("飞行中就能遇见它", "Fly on to meet it") : getIntroText(selected_character);
    drawFittedText(line, [pickNamePlate.centerx(), pickNamePlate.y + 54], pickNamePlate.w - 24,
                   tipShowing ? DARK_RED : FOREST, 2);

    // The friends, six to a page.
    drawPixelPanel(pickShelf, [255, 247, 224], INK, 4);
    var pets = getPickPets(), page = getPickPage(), pages = getPickPageCount();
    pets.slice(page * PICK_PAGE_SIZE, (page + 1) * PICK_PAGE_SIZE).forEach(function (pet, index) {
        drawPickTile(pickTiles[index], pet, now);
    });
    if (pages > 1) {
        drawPickArrow(pickPrevious, -1);
        drawPickArrow(pickNext, 1);
        var dots = 400 - (pages - 1) * 9;
        for (var dot = 0; dot < pages; dot++) {
            fillRect(dot === page ? FOREST : SAND, dots + dot * 18 - 4, pickShelf.bottom() - 18, 8, 8);
        }
    }

    // The album on the left, take off in the middle, the next friend on the right.
    var albumHovered = flightAlbumCard.contains(mouseX, mouseY) && !isTouchScreen;
    drawPixelPanel(flightAlbumCard, albumHovered ? LEAF : FOREST, INK, 4);
    drawFittedText(tr("album"), [flightAlbumCard.centerx(), flightAlbumCard.y + 26], flightAlbumCard.w - 20, CREAM, 2);
    drawText(countKeys(unlocked_pets) + " / " + PETS.length, 3, [flightAlbumCard.centerx(), flightAlbumCard.y + 58], SUN);
    var pressed = flightStartButton.contains(mouseX, mouseY) && !isTouchScreen ? 2 : 0;
    var start = flightStartButton.move(0, pressed);
    drawPixelPanel(start, SUN, INK, 6 - pressed);
    drawFittedText(homeWords("开始飞行", "Take off"), [start.centerx() - 14, start.centery()], start.w - 70, INK, 4);
    // A play arrow after the words.
    for (var step = 0; step < 4; step++) fillRect(INK, start.right() - 46 + step * 5, start.centery() - 12 + step * 3, 5, 24 - step * 6);
    drawNextFriendProgress(pickProgress);
    drawPickHangarButton();
}

var first_start_button = new Rect(170, 432, 460, 84);

function drawPickHangarButton() {
    var hovered = pickHangarButton.contains(mouseX, mouseY) && !isTouchScreen;
    drawPixelPanel(pickHangarButton, hovered ? [255, 236, 170] : CREAM, INK, 4);
    drawSkinIcon(plane_skin, new Rect(pickHangarButton.x + 8, pickHangarButton.y + 8, 64, pickHangarButton.h - 16));
    drawFittedText(homeWords("机库", "Hangar"), [pickHangarButton.x + 116, pickHangarButton.centery()], 80, INK, 3);
}

function hangarSellsPlanes() {
    // With only the free red plane on sale the hangar is just the trails, with no tabs.
    return PLANE_SKINS.length > 1;
}

function getHangarItems() {
    return hangar_tab === "skins" ? PLANE_SKINS : PLANE_TRAILS;
}
function hangarItemName(item) {
    return language === "zh" ? item.name : item.name_en;
}

function openHangar() {
    hangar_open = true;
    hangar_tab = hangarSellsPlanes() ? "skins" : "trails";
    hangar_skin = plane_skin;
    hangar_trail = plane_trail;
    showHangarItem(hangar_tab === "skins" ? plane_skin : plane_trail);
    hangar_note = null;
    hangar_bits = [];
    askForSkinPictures();
    track("hangar_open", {coins: coins});
}

var skinBounds = {};
function getSkinBounds(skinId, skin) {
    // The part of a skin's picture that is really drawn: the red plane's picture has empty
    // space round it, the others are cut close, so icons are sized by what is drawn.
    var key = skinId + "|" + skin[0].width + "|" + skin[0].height;
    if (skinBounds[key]) return skinBounds[key];
    var w = skin[0].width, h = skin[0].height, canvas = makeCanvas(w, h), pen = canvas.getContext("2d");
    pen.drawImage(skin[0], 0, 0);
    if (skin[1]) pen.drawImage(skin[1], 0, 0);
    var data = pen.getImageData(0, 0, w, h).data, left = w, top = h, right = 0, bottom = 0;
    for (var y = 0; y < h; y++) {
        for (var x = 0; x < w; x++) {
            if (data[(y * w + x) * 4 + 3] > 8) {
                left = Math.min(left, x); right = Math.max(right, x + 1);
                top = Math.min(top, y); bottom = Math.max(bottom, y + 1);
            }
        }
    }
    if (right <= left) { left = 0; top = 0; right = w; bottom = h; }
    return (skinBounds[key] = {x: left, y: top, w: right - left, h: bottom - top});
}

function drawSkinIcon(skinId, box) {
    // The vehicle on its own (no pilot), its drawn part filling the box the same way for
    // every skin, with hard pixel edges.
    var skin = getSkinPictures(skinId), bounds = getSkinBounds(skinId, skin);
    var scale = Math.min(box.w / bounds.w, box.h / bounds.h);
    var w = bounds.w * scale, h = bounds.h * scale;
    var x = Math.round(box.centerx() - w / 2), y = Math.round(box.centery() - h / 2);
    screen.save();
    screen.imageSmoothingEnabled = false;
    screen.drawImage(skin[0], bounds.x, bounds.y, bounds.w, bounds.h, x, y, w, h);
    if (skin[1]) screen.drawImage(skin[1], bounds.x, bounds.y, bounds.w, bounds.h, x, y, w, h);
    screen.restore();
}

function drawTrailIcon(trailId, box) {
    if (trailId === "none") {
        drawText("—", 3, box.center(), SAND);
        return;
    }
    // A short still sample of the trail, drawn half as big again so it reads on the card.
    var bits = [], zoom = 1.5, w = box.w / zoom, h = box.h / zoom;
    var count = trailId === "rainbow" ? 12 : 3;
    for (var i = 0; i < count; i++) {
        var along = i / (count - 1);
        bits.push({x: 8 + along * (w - 16), y: h / 2 + Math.sin(along * 5) * (trailId === "rainbow" ? 4 : 7),
                   age: Math.round((1 - along) * 8), life: 44, seed: i / count});
    }
    screen.save();
    screen.translate(box.x, box.y);
    screen.scale(zoom, zoom);
    drawTrail(bits, trailId);
    screen.restore();
}

function getHangarPick() {
    var id = hangar_tab === "skins" ? hangar_skin : hangar_trail;
    return getHangarItems().filter(function (item) { return item.id === id; })[0];
}

function isHangarOwned(item) {
    return !!(hangar_tab === "skins" ? owned_skins : owned_trails)[item.id];
}
function isHangarInUse(item) {
    return (hangar_tab === "skins" ? plane_skin : plane_trail) === item.id;
}

function updateHangar() {
    // One step of the preview window: the plane hovers and its trail streams out behind.
    var spot = getHangarPlaneSpot();
    var tail = getTailPoint(spot[0], spot[1], 0);
    hangar_bits = updateTrail(hangar_bits, hangar_trail, tail[0], tail[1], 4);
}

function getHangarPlaneSpot() {
    // The plane's middle in the preview, so the whole vehicle and the head sit in the window.
    var skin = getSkinPictures(hangar_skin);
    var top = -3 - skin[2].sill, bottom = top + skin[0].height;
    var high = Math.min(top, -3 - S.head_height);
    return [hangarPreview.centerx() + 90,
            Math.round(hangarPreview.centery() - (high + bottom) / 2 + Math.sin(ticks() / 300) * 4)];
}

function drawHangar() {
    drawLanguageButton();
    drawPixelPanel(homeBack, CREAM, INK, 3);
    drawFittedText(homeWords("返回", "Back"), homeBack.center(), homeBack.w - 12, INK, 2);
    drawPixelPanel(hangarTitle, LEAF, INK, 4);
    drawFittedText(homeWords("机库", "Hangar"), hangarTitle.center(), hangarTitle.w - 24, CREAM, 3);
    drawCoinCounter();

    // The preview window: the chosen pet flies the chosen vehicle with the chosen trail.
    drawPixelPanel(hangarPreview, [150, 205, 235], INK, 4);
    var inside = hangarPreview.inflate(-8, -8);
    screen.save();
    screen.beginPath();
    screen.rect(inside.x, inside.y, inside.w, inside.h);
    screen.clip();
    var drift = (ticks() / 40) % 240;
    [[60, 40], [300, 120], [480, 30]].forEach(function (cloud) {
        var x = inside.x + pmod(cloud[0] - drift, inside.w + 120) - 60, y = inside.y + cloud[1];
        fillRect([255, 255, 255], x, y, 56, 12);
        fillRect([255, 255, 255], x + 12, y - 8, 28, 8);
    });
    var spot = getHangarPlaneSpot();
    drawTrail(hangar_bits, hangar_trail, getTailPoint(spot[0], spot[1], 0));
    hangarPlane = makePlaneSprite(true, hangarPlane, 1, hangar_skin);
    blitCentered(hangarPlane, spot[0], spot[1]);
    screen.restore();

    // Planes | Trails
    if (!hangarSellsPlanes()) drawFittedText(homeWords("飞行尾迹", "Flight trails"), [400, 320], 400, INK, 3, CREAM);
    if (hangarSellsPlanes()) [["skins", homeWords("飞机", "Planes")], ["trails", homeWords("尾迹", "Trails")]].forEach(function (tab, index) {
        var on = hangar_tab === tab[0];
        drawPixelPanel(hangarTabs[index], on ? SUN : CREAM, INK, on ? 0 : 3);
        drawFittedText(tab[1], hangarTabs[index].center(), hangarTabs[index].w - 20, INK, 3);
    });

    var picked = getHangarPick();
    if (getHangarPageCount() > 1) {
        [[hangarPrevious, "<"], [hangarNext, ">"]].forEach(function (pair) {
            var hovered = pair[0].contains(mouseX, mouseY) && !isTouchScreen;
            drawPixelPanel(pair[0], hovered ? [255, 236, 170] : CREAM, INK, 3);
            drawFittedText(pair[1], pair[0].center(), pair[0].w - 12, INK, 4);
        });
    }
    getHangarItems().forEach(function (item, index) {
        var card = getHangarCards()[index];
        if (!card) return;
        var hovered = card.contains(mouseX, mouseY) && !isTouchScreen;
        drawPixelPanel(card, item === picked ? [196, 230, 164] : hovered ? [255, 236, 170] : CREAM, INK, 4);
        var art = new Rect(card.x + 12, card.y + 12, card.w - 24, 64);
        if (hangar_tab === "skins") drawSkinIcon(item.id, art); else drawTrailIcon(item.id, art);
        drawFittedText(hangarItemName(item), [card.centerx(), card.y + 92], card.w - 20, INK, 2);
        if (isHangarInUse(item)) {
            drawFittedText(homeWords("使用中", "In use"), [card.centerx(), card.y + 116], card.w - 20, FOREST, 2);
        } else if (isHangarOwned(item)) {
            drawFittedText(homeWords("已拥有", "Owned"), [card.centerx(), card.y + 116], card.w - 20, [150, 112, 72], 2);
        } else {
            blitCentered(getSprite("coin", 0, 2), card.centerx() - 22, card.y + 116);
            drawText(String(item.price), 2, [card.centerx() + 12, card.y + 116], DARK_RED);
        }
    });

    // Buy, use, or already in use.
    var label, fill = SUN;
    if (isHangarInUse(picked)) {
        label = homeWords("使用中", "In use");
        fill = SAND;
    } else if (isHangarOwned(picked)) {
        label = homeWords("使用", "Use");
    } else {
        label = homeWords("购买", "Buy") + " " + picked.price;
        if (coins < picked.price) fill = SAND;
    }
    var pressed = hangarButton.contains(mouseX, mouseY) && !isTouchScreen && fill === SUN ? 2 : 0;
    var button = hangarButton.move(0, pressed);
    drawPixelPanel(button, fill, INK, 6 - pressed);
    drawFittedText(label, button.center(), button.w - 40, INK, 3);
    if (hangar_note && ticks() - hangar_note.since < 2200) {
        drawFittedText(hangar_note.text, [400, hangarButton.y - 10], 520, DARK_RED, 2, INK);
    }
}

function useHangarPick() {
    var item = getHangarPick();
    if (isHangarInUse(item)) return;
    var owned = hangar_tab === "skins" ? owned_skins : owned_trails;
    if (!owned[item.id]) {
        if (coins < item.price) {
            hangar_note = {text: homeWords("还差 " + (item.price - coins) + " 个金币", (item.price - coins) + " more coins needed"), since: ticks()};
            return;
        }
        coins -= item.price;
        owned[item.id] = true;
        playSound("buy");
        track("hangar_buy", {kind: hangar_tab, item: item.id, price: item.price, coins_left: coins});
    }
    if (hangar_tab === "skins") plane_skin = item.id; else plane_trail = item.id;
    saveProgress();
}

function handleHangar(event) {
    if ((event.type === "key" && event.key === "Escape") ||
        (event.type === "click" && homeBack.contains(event.x, event.y))) {
        hangar_open = false;
        return true;
    }
    if (event.type === "key") {
        if (event.key === "l") switchLanguage();
        if (event.key === "Enter") useHangarPick();
        return true;  // Keys belong to the hangar, so space cannot start a flight behind it.
    }
    if (event.type !== "click") return false;
    if (language_button.contains(event.x, event.y)) { switchLanguage(); return true; }
    if (hangarSellsPlanes()) hangarTabs.forEach(function (tab, index) {
        if (tab.contains(event.x, event.y)) {
            hangar_tab = index ? "trails" : "skins";
            showHangarItem(hangar_tab === "skins" ? hangar_skin : hangar_trail);
            hangar_note = null;
        }
    });
    if (getHangarPageCount() > 1) {
        if (hangarPrevious.contains(event.x, event.y)) hangar_page = pmod(hangar_page - 1, getHangarPageCount());
        if (hangarNext.contains(event.x, event.y)) hangar_page = pmod(hangar_page + 1, getHangarPageCount());
    }
    getHangarItems().forEach(function (item, index) {
        var card = getHangarCards()[index];
        if (!card || !card.contains(event.x, event.y)) return;
        if (hangar_tab === "skins") hangar_skin = item.id;
        else {
            hangar_trail = item.id;
            hangar_bits = [];
        }
        hangar_note = null;
    });
    if (hangarButton.contains(event.x, event.y)) useHangarPick();
    return true;
}

function drawFirstScreen() {
    var now = ticks();
    var bob = Math.round(Math.sin(now / 300) * 4);
    var ribbon = new Rect(190, 30, 420, 84);
    drawPixelPanel(ribbon, LEAF);
    drawFittedText(tr("title"), ribbon.center(), ribbon.w - 24, CREAM, 5);
    drawLanguageButton();
    framePlane = makePlaneSprite(true, framePlane);
    blitCentered(framePlane, 400, 196 + bob);

    // The friends this visitor already has show their real photos; the rest wait as shadows.
    var order = getPetOrder(), shown = [], hidden = [];
    order.forEach(function (pet) {
        if (pet === selected_character) return;
        if (unlocked_pets[pet]) shown.push(pet); else hidden.push(pet);
    });
    var row = shown.slice(0, 3).concat(hidden.slice(0, 5 - Math.min(3, shown.length)));
    var gap = 112, left = 400 - Math.floor((row.length - 1) * gap / 2);
    row.forEach(function (pet, position) {
        var centerX = left + position * gap;
        var hop = Math.floor(now / 260 + position * 2) % 8 === 0 ? 6 : 0;
        if (unlocked_pets[pet]) {
            blitCentered(getFittedPortrait(pet, 72, 96), centerX, 316 - hop);
        } else {
            blitCentered(getSilhouette(pet, false), centerX, 316);
            drawText("？", 3, [centerX, 316], SUN, INK);
        }
    });
    var waiting = PETS.length - countKeys(unlocked_pets);
    drawFittedText(tr("first_line", {n: waiting}), [400, 388], 780, CREAM, 2, INK);

    var pressed = Math.floor(now / 500) % 2;  // Alternate every half second to invite a press.
    var button = first_start_button.move(0, 2 * pressed);
    drawPixelPanel(button, SUN, INK, 6 - 2 * pressed);
    drawFittedText(tr(isTouchScreen ? "first_start_touch" : "first_start"), button.center(), button.w - 24, INK, 4);
    drawFittedText(tr(isTouchScreen ? "first_hint_touch" : "first_hint"), [400, 544], 780, SUN, 2, INK);
}

var new_dogs_card = new Rect(210, 210, 380, 150);

function drawSunRays(area) {
    // Slowly turning rays, kept inside the area so they never run under other text.
    var turn = ticks() / 1600;
    var center = area.center();
    screen.save();
    screen.beginPath();
    screen.rect(area.x, area.y, area.w, area.h);
    screen.clip();
    screen.fillStyle = "rgb(255,206,90)";
    for (var number = 0; number < 12; number++) {
        var start = turn + Math.PI * 2 * number / 12, end = start + Math.PI * 2 / 24;
        screen.beginPath();
        screen.moveTo(center[0], center[1]);
        screen.lineTo(center[0] + Math.cos(start) * 400, center[1] + Math.sin(start) * 400);
        screen.lineTo(center[0] + Math.cos(end) * 400, center[1] + Math.sin(end) * 400);
        screen.closePath();
        screen.fill();
    }
    screen.restore();
}

function drawOnlyNewDog(area, pet) {
    var portrait = getFittedPortrait(pet, 92, 110);
    var hop = Math.abs(Math.round(Math.sin(ticks() / 180) * 6));
    blitCentered(portrait, area.x + 76, area.centery() - hop);
    drawFittedText(getPetName(pet), [area.x + 242, area.y + 30], 200, INK, 3);
}

function drawOneOfManyNewDogs(cell, pet, large) {
    if (pet === selected_character) {
        var light = cell.inflate(-4, -2);
        fillRect(CREAM, light.x, light.y, light.w, light.h);
    }
    // Large cells have room for the introduction; small ones show only the name.
    var portrait = getFittedPortrait(pet, large ? 56 : cell.h - 18, cell.w - 8);
    drawPicture(portrait, cell.centerx() - Math.floor(W(portrait) / 2), cell.y + 2);
    if (large) {
        drawFittedText(getPetName(pet), [cell.centerx(), cell.y + 70], cell.w - 4);
    } else {
        drawPetName(getPetName(pet), [cell.centerx(), cell.bottom() - 8], cell.w - 4, INK, 1.4);
    }
}

function drawNewDogs() {
    var found = newly_found_dogs, card = new_dogs_card;
    drawPixelPanel(card, SUN, INK, 4);
    drawText(found.length === 1 ? tr("new_one") : tr("new_many", {n: found.length}), 2,
             [card.centerx(), card.y + 22], DARK_RED);
    var area = new Rect(card.x + 8, card.y + 38, card.w - 16, card.h - 46);
    if (found.length === 1) {
        drawOnlyNewDog(area, found[0]);
    } else {
        // A longer list simply makes more, smaller cells, so every dog always fits.
        var rows = found.length <= 3 ? 1 : 2;
        var columns = Math.ceil(found.length / rows);
        var cellWidth = Math.floor(area.w / columns), cellHeight = Math.floor(area.h / rows);
        found.forEach(function (pet, position) {
            var row = Math.floor(position / columns), column = position % columns;
            drawOneOfManyNewDogs(new Rect(area.x + column * cellWidth, area.y + row * cellHeight, cellWidth, cellHeight),
                                 pet, rows === 1);
        });
    }
    if (found.indexOf(selected_character) >= 0) {
        var name = getPetName(selected_character);
        drawFittedText(tr(found.length === 1 ? "swapped_one" : "swapped_many", {name: name}), [400, 384], 440, FOREST);
    } else {
        drawText(tr(found.length === 1 ? "press_c_one" : "press_c_many"), 2, [400, 384], DARK_RED);
    }
    drawCrashButtons();
}

// After a crash: two buttons, each with a little picture (from the Python game's CRASH_ICONS)
// and, on a keyboard, the key that does the same: R flies again, Esc goes back to the friends.
var CRASH_ICONS = S.CRASH_ICONS, CRASH_ICON_COLORS = S.CRASH_ICON_COLORS, CRASH_KEYS = S.CRASH_KEYS;
var crash_icon_scale = S.crash_icon_scale, CRASH_BUTTON_COLORS = S.CRASH_BUTTON_COLORS, KEY_SIDE = S.KEY_SIDE;
var CRASH_WORDS = {again: "again_button", friends: "friends_button"};

function getCrashButtons() {
    // Lower down when the new friends' card fills the middle of the panel. Both stay clear of
    // the fox and the rabbit in the panel's bottom corners.
    // A third, quieter button shares the run: the row of three stays centred on the panel.
    var top = newly_found_dogs.length ? 406 : 350, height = newly_found_dogs.length ? 44 : 48;
    return {again: new Rect(205, top, 174, height), friends: new Rect(391, top, 56, height),
            share: new Rect(459, top, 136, height)};
}

function getCrashButtonAt(x, y) {
    if (!game_over || link_page_pet !== null) return null;
    x -= RESULTS_OFFSET_X;
    var buttons = getCrashButtons();
    if (buttons.again.contains(x, y)) return "again";
    if (buttons.friends.contains(x, y)) return "friends";
    if (buttons.share.contains(x, y)) return "share";
    return null;
}

function drawCrashIcon(name, left, centerY) {
    var rows = CRASH_ICONS[name];
    var top = centerY - Math.floor(rows.length * crash_icon_scale / 2);
    rows.forEach(function (line, row) {
        for (var column = 0; column < line.length; column++) {
            if (line[column] !== ".") {
                fillRect(CRASH_ICON_COLORS[line[column]], left + column * crash_icon_scale,
                         top + row * crash_icon_scale, crash_icon_scale, crash_icon_scale);
            }
        }
    });
}

function drawKeyCap(name, button) {
    // A little keyboard key on the button's top right corner like a sticker, half above its
    // edge: dark outline with cut corners, a light top and a darker front edge.
    var label = renderGameText(CRASH_KEYS[name] || name, 1, INK, null);
    var width = Math.max(20, label.width + 10);
    var cap = new Rect(button.right() - width - 4, button.y - 9, width, 21);
    fillRect(INK, cap.x + 2, cap.y, cap.w - 4, cap.h);
    fillRect(INK, cap.x, cap.y + 2, cap.w, cap.h - 4);
    fillRect(KEY_SIDE, cap.x + 2, cap.y + 2, cap.w - 4, cap.h - 4);
    var top = new Rect(cap.x + 2, cap.y + 2, cap.w - 4, cap.h - 8);
    fillRect(CREAM, top.x, top.y, top.w, top.h);
    screen.drawImage(label, top.centerx() - Math.floor(label.width / 2), top.centery() - Math.floor(label.height / 2));
}

function drawCrashButtons() {
    var hovered = isTouchScreen ? null : getCrashButtonAt(mouseX, mouseY);
    var buttons = getCrashButtons();
    var again = hovered === "again" ? buttons.again.move(0,-2) : buttons.again;
    var colors = CRASH_BUTTON_COLORS.again;
    drawPixelPanel(again, colors[0], INK, 4);
    fillRect(colors[1], again.x+8, again.y+4, again.w-16, 3);
    fillRect(colors[2], again.x+8, again.bottom()-7, again.w-16, 3);
    var label = renderGameText(tr(CRASH_WORDS.again), 2, colors[3], null);
    var iconWidth = CRASH_ICONS.again[0].length * crash_icon_scale;
    // "Fly again" is wider than "再飞一次": it shrinks a little to stay inside the button.
    var room = again.w - 24 - iconWidth - 8, labelWidth = Math.min(label.width, room);
    var left = again.centerx()-Math.floor((iconWidth+8+labelWidth)/2);
    drawCrashIcon("again",left,again.centery());
    var labelCenter = [left + iconWidth + 8 + labelWidth / 2, again.centery()];
    if (label.width <= room) drawText(tr(CRASH_WORDS.again), 2, labelCenter, colors[3]);
    else drawStretchedText(tr(CRASH_WORDS.again), labelCenter, room, colors[3], 2);
    if (!isTouchScreen) drawKeyCap("again",again);
    var home = hovered === "friends" ? buttons.friends.move(0,-2) : buttons.friends;
    drawPixelPanel(home, CREAM, INK, 4);
    // One clean pixel house; the whole button returns to the homepage.
    var x=home.centerx(), y=home.centery();
    fillRect(INK,x-17,y-3,34,5);
    fillRect(INK,x-13,y-10,26,7);
    fillRect(INK,x-8,y-16,16,7);
    fillRect(INK,x-14,y+2,28,15);
    fillRect(CREAM,x-10,y+2,20,11);
    fillRect(LEAF,x-3,y+7,6,10);
    // Esc does the same as this button: straight back to the home page.
    if (!isTouchScreen) drawKeyCap("friends", home);
    drawShareButton(hovered === "share" ? buttons.share.move(0, -2) : buttons.share);
}

// -------------------------
// Sharing a run, and a friend's challenge link
// -------------------------
// The share window (the card picture, its QR code, saving and copying) is in share.js, which
// only downloads the first time Share is tapped, so the game's own download stays small.
var share_open = false, share_loading = false;

function drawShareButton(button) {
    // Cream like the house button: a quiet extra, next to the yellow Fly again. After a new best,
    // or a friend's score beaten, it gives a gentle hop now and then.
    if ((new_best || (challenge && challenge.run_beaten)) && Math.sin(ticks() / 320) > .93) button = button.move(0, -2);
    drawPixelPanel(button, CREAM, INK, 4);
    // The icon and the word sit together in the middle of the button, a 12-pixel gap between them.
    var label = homeWords("分享", "Share"), words = share_loading ? "…" : label;
    var wordWidth = renderGameText(words, 2, INK).width, group = 20 + 12 + wordWidth;
    var iconX = Math.round(button.centerx() - group / 2);
    // A pixel tray with an arrow leaving it: the share sign phones use.
    var y = button.centery();
    fillRect(INK, iconX, y - 2, 4, 12); fillRect(INK, iconX + 16, y - 2, 4, 12); fillRect(INK, iconX, y + 6, 20, 4);
    fillRect(RED, iconX + 8, y - 10, 4, 14); fillRect(RED, iconX + 4, y - 6, 12, 4); fillRect(RED, iconX + 6, y - 8, 8, 2);
    // "Share" is 80 pixels wide at size 2: it fits whole, never squeezed.
    drawWholeText([words], [iconX + 32 + wordWidth / 2, y], button.w - 50, INK, [2]);
    if (!isTouchScreen) drawKeyCap("S", button);
}

function isSharedPet(pet) {
    // Only the game's own pets go into a link by name; a pet that is not one of them is "me".
    return pet !== null && pet !== undefined && !!PETS[pet] && !PETS[pet].custom &&
           PET_INDEX_BY_ID[PETS[pet].id] === pet;
}

function getChallengeLink(points) {
    // The game's own address with the score to beat: .../fluffy-pilots/?vs=37&vp=erbao
    // Its own names (vs, vp), so it never unlocks a pet like ?pet= or turns on ?dev=.
    var address = String(window.location.href).split(/[?#]/)[0];
    if (!(points >= 1)) return address;
    var parts = ["vs=" + Math.min(9999, Math.floor(points))];
    if (isSharedPet(selected_character)) parts.push("vp=" + encodeURIComponent(PETS[selected_character].id));
    return address + "?" + parts.join("&");
}

function getShareKit() {
    // Everything share.js needs from the game, so it never reaches into the game's own variables.
    var shared = isSharedPet(selected_character);
    return {
        language: language, score: score, link: getChallengeLink(score),
        name: shared ? getPetName(selected_character) : null, pet: shared ? PETS[selected_character].id : null,
        skin: plane_skin, trail: plane_trail, words: homeWords,
        colors: {ink: INK, cream: CREAM, sun: SUN, red: RED, darkRed: DARK_RED, leaf: LEAF, forest: FOREST,
                 sand: SAND, sky: SKY_THEMES[0].sky, cloud: SKY_THEMES[0].cloud}, theme: SKY_THEMES[0],
        text: renderGameText, pillar: getObstacleImage, plane: makeSharePlane, drawTrail: drawShareTrail,
        head: logoPictureReady(logoPuppyHead) ? logoPuppyHead : null,
        touch: isTouchScreen || !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches),
        track: track, close: function () { share_open = false; }
    };
}

function makeSharePlane(pixels) {
    // The pilot in the plane in use, `pixels` card pixels to one game pixel, the plane's middle
    // at the middle of a 256-game-pixel square.
    askForSkinPictures(plane_skin);
    var sprite = makePlaneSprite(false, null, pixels / RES, plane_skin);
    return {picture: sprite, size: PLANE_SPRITE_SIZE, ready: plane_skin === "red" || getSkinPictures(plane_skin)[0] !== planeImage};
}

function drawShareTrail(pen, pixels, left, top, seed) {
    // The trail in use, as it streams out behind a plane flying a gentle wave. The game's own
    // trail code draws it: `screen`, the frame counter and the dice are lent to it for a moment,
    // the dice loaded from `seed` so the same run always gets the same trail.
    if (plane_trail === "none") return;
    var bits = [], frames = ambient_frames, paper = screen, tail = getTailPoint(128, 128, 0), dice = Math.random;
    var state = (Math.floor(seed) * 2654435761 + 1) >>> 0;
    Math.random = function () { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
    try {
        for (var step = 0; step < 48; step++) {
            ambient_frames = step;
            bits = updateTrail(bits, plane_trail, tail[0], tail[1] + Math.round(Math.sin((step - 47) / 8) * 10), 4);
        }
        screen = pen;
        pen.save();
        pen.setTransform(pixels, 0, 0, pixels, left, top);
        pen.imageSmoothingEnabled = false;
        drawTrail(bits, plane_trail, tail);
        pen.restore();
    } finally {
        ambient_frames = frames;
        screen = paper;
        Math.random = dice;
    }
}

var OWN_CHALLENGE_KEY = "fluffy-pilots-own-challenge";

function getChallengeQuery(points, pet) {
    return "vs=" + points + (pet === null ? "" : "&vp=" + pet);
}

function openShare() {
    if (share_open || !game_over) return;
    share_open = true;
    track("share_open", {score: score});
    // Remember the player's own link: after the share window the address bar shows it, and a
    // reload must not challenge the player with their own score.
    var link = getChallengeLink(score), query = link.split("?")[1];
    try { if (query) window.localStorage.setItem(OWN_CHALLENGE_KEY, query); } catch (error) {}
    if (window.flightFriendsShare) return window.flightFriendsShare.open(getShareKit());
    if (share_loading) return;
    share_loading = true;
    var tag = document.createElement("script");
    tag.src = asset("share.js");
    tag.onload = function () {
        share_loading = false;
        if (share_open && window.flightFriendsShare) window.flightFriendsShare.open(getShareKit());
        else share_open = false;
    };
    tag.onerror = function () {
        // No internet: the results stay as they were, and the button can be tapped again.
        share_loading = false;
        share_open = false;
        if (tag.parentNode) tag.parentNode.removeChild(tag);
    };
    document.head.appendChild(tag);
}

// A friend's challenge link: .../?vs=42&vp=erbao. Only for this visit, never saved.
// The score must be a whole number from 1 to 9999; an unknown pet is left out.
function readChallengeLink() {
    var points = getQueryValue("vs"), pet = getQueryValue("vp");
    if (points === null || !/^[1-9][0-9]{0,3}$/.test(points)) return null;
    // The player's own last shared link (still in the address bar after sharing): no challenge.
    var own = null;
    try { own = window.localStorage.getItem(OWN_CHALLENGE_KEY); } catch (error) {}
    if (own !== null && own === getChallengeQuery(points, pet)) return null;
    return {score: Number(points),
            pet: pet !== null && Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, pet) ? PET_INDEX_BY_ID[pet] : null,
            beaten: false, run_beaten: false, cheer_at: null, pop_at: null, burst: []};
}
var challenge = null;

function getChallengeName() {
    // Who set the score. Most players fly 二宝 too, so the same pet is "your friend's 二宝".
    if (challenge.pet === null) return homeWords("朋友", "your friend");
    var name = getPetName(challenge.pet);
    return challenge.pet === selected_character ? homeWords("朋友的" + name, "your friend's " + name) : name;
}

function spaceLatin(text) {
    // A space between Chinese and Latin letters or digits: 来挑战 Celina 的 42 分.
    return text.replace(/([\u3400-\u9fff])([A-Za-z0-9])/g, "$1 $2").replace(/([A-Za-z0-9])([\u3400-\u9fff])/g, "$1 $2");
}

function capitalize(text) { return text.charAt(0).toUpperCase() + text.slice(1); }

function getChallengeWords() {
    // Ways to say it, best first: the banner takes the first that fits at size 2 without
    // shrinking. A line never starts with a stray word like "的".
    var name = getChallengeName(), points = challenge.score;
    var pet = challenge.pet === null ? "" : getPetName(challenge.pet), shared = challenge.pet === selected_character;
    if (language !== "en") {
        var whose = shared ? "朋友" + pet : name;  // 你超过了朋友二宝的 42 分！
        var choices = challenge.beaten
            ? [["你超过了" + whose + "的 " + points + " 分！"], ["你超过了", whose + "的 " + points + " 分！"],
               ["你超过了" + whose + "！"], ["超过朋友啦！"]]
            : [[name + "飞了 " + points + " 分", "来挑战！"], ["朋友飞了 " + points + " 分", "来挑战！"]];
        return choices.map(function (lines) { return lines.map(spaceLatin); });
    }
    if (challenge.beaten) {
        return [["You beat " + name + "'s " + points + "!"], ["You beat", capitalize(name) + "'s " + points + "!"],
                shared ? ["You beat your", "friend's " + pet + "!"] : ["You beat " + name + "!"],
                ["You beat your", "friend's " + points + "!"], ["Passed " + points + "!"]];
    }
    return [[capitalize("beat " + name + "'s " + points + "!")],
            shared ? ["Your friend's", pet + " flew " + points + "!"] : [capitalize(name) + " flew " + points + "!", "Beat it!"],
            ["Beat your", "friend's " + points + "!"], ["Goal: " + points + "!"]];
}

function drawChallengeBanner() {
    // On the home page, under Start flying and just as wide: whose score to beat (or that it is
    // beaten), in the home page's own callout style, with the friend's pet beside the words.
    // Words never shrink: if no wording fits beside the pet, the pet steps aside.
    if (!challenge) return;
    var choices = getChallengeWords();
    var head = challenge.pet === null ? null : getFittedPortrait(challenge.pet, 32, 38);
    function fits(lines, width) {
        return lines.every(function (line) { return renderGameText(line, 2, INK).width <= width; });
    }
    function pick(width) {
        // The last, shortest wording is kept for when even the whole width is not enough.
        for (var i = 0; i < choices.length - 1; i++) if (fits(choices[i], width)) return choices[i];
        return null;
    }
    var BANNER_W = 264, full = BANNER_W - 48, lines = head ? pick(full - W(head) - 8) : null;
    if (lines === null && pick(full) !== null) {
        head = null;
        lines = pick(full);
    }
    if (lines === null) lines = choices[choices.length - 1];
    var room = head ? W(head) + 8 : 0, inner = full - room;
    // In the open sky at the top left, left of the logo: this home page has the plane above
    // Start flying and the row of pilot chips under it.
    var banner = new Rect(16, 84, BANNER_W, lines.length > 1 ? 64 : 44);
    drawPixelPanel(banner, CREAM, FOREST, 3);
    // The flag (or, once passed, the tick) from the target in flight, so the two read as one.
    drawChallengeIcon(challenge.beaten, banner.x + 10, banner.centery() - 12);
    if (head) blitCentered(head, banner.x + 34 + Math.floor(W(head) / 2), banner.centery());
    var middle = banner.x + 34 + room + inner / 2, top = banner.centery() - (lines.length - 1) * 12;
    lines.forEach(function (line, number) {
        drawText(line, 2, [middle, top + number * 24], challenge.beaten ? FOREST : INK);
    });
}

function checkChallenge() {
    // Called after each point. The first time a friend's score is passed: a little party.
    // In later flights the target only turns green with a small pop.
    if (!challenge || score <= challenge.score || challenge.run_beaten) return;
    challenge.run_beaten = true;
    challenge.pop_at = ticks();
    if (challenge.beaten) return;
    challenge.beaten = true;
    challenge.cheer_at = ticks();
    var colors = [SUN, RED, LEAF, CREAM, [120, 180, 230]];
    challenge.burst = [];
    for (var i = 0; i < 36; i++) {
        var angle = Math.PI * 2 * i / 36 + Math.random() * .2, speed = 70 + Math.random() * 130;
        challenge.burst.push([Math.cos(angle) * speed, Math.sin(angle) * speed - 120, 4 + 2 * randint(0, 2), choice(colors)]);
    }
    playSound("challenge_win");
    track("challenge_beaten", {score: score, target: challenge.score});
}

var CHALLENGE_CHEER_SECONDS = 1.6;

function drawChallengeIcon(passed, left, top) {
    // The challenge's own mark, the same everywhere: a little red flag, or a sun-yellow tick
    // once the friend's score is passed. About 15 by 24 pixels.
    if (passed) {
        [[0, 6], [2, 8], [4, 10], [6, 8], [8, 6], [10, 4], [12, 2]].forEach(function (p) {
            fillRect(SUN, left + p[0], top + p[1], 3, 5);
        });
    } else {
        fillRect(INK, left + 2, top + 2, 3, 20);
        fillRect(RED, left + 5, top + 2, 10, 8);
    }
}

function drawChallengeTarget() {
    // Beside the score plate in flight: the friend's score, green once it is passed.
    if (!challenge) return;
    var passed = score > challenge.score;
    var pop = challenge.pop_at === null ? 1 : (ticks() - challenge.pop_at) / 300;
    var tag = new Rect(192, 26, 152, 40);
    if (pop < 1) tag = tag.inflate(Math.round(8 * Math.sin(pop * Math.PI)), Math.round(6 * Math.sin(pop * Math.PI)));
    drawPixelPanel(tag, passed ? LEAF : CREAM, INK, 4);
    var color = passed ? CREAM : INK;
    drawChallengeIcon(passed, tag.x + 12, tag.y + 8);
    // A score of four digits makes "Goal 9999" too wide at size 2: then the flag alone says it.
    drawWholeText([homeWords("目标 ", "Goal ") + challenge.score, String(challenge.score)],
                  [tag.x + 36 + (tag.w - 42) / 2, tag.centery()], tag.w - 42, color, [2]);
    if (challenge.cheer_at === null) return;
    var age = (ticks() - challenge.cheer_at) / 1000;
    if (age > CHALLENGE_CHEER_SECONDS) return;
    // Pixel confetti bursts out of the tag and falls away...
    var fade = Math.max(0, Math.min(1, (CHALLENGE_CHEER_SECONDS - age) * 2.5));
    challenge.burst.forEach(function (bit) {
        var x = tag.centerx() + bit[0] * age, y = tag.centery() + bit[1] * age + 260 * age * age;
        screen.globalAlpha = fade;
        fillRect(bit[3], Math.round(x / 2) * 2, Math.round(y / 2) * 2, bit[2], bit[2]);
    });
    screen.globalAlpha = 1;
    // ...and a small banner slides out of the tag, in the same row as the score, far above
    // where the pillars' openings are.
    var slide = Math.min(1, age / .18), banner = new Rect(352, 24, 252, 44);
    screen.save();
    screen.globalAlpha = fade;
    screen.beginPath();
    screen.rect(348, 0, 260, 90);
    screen.clip();
    banner = banner.move(Math.round(-280 * (1 - slide) * (1 - slide)), 0);
    drawPixelPanel(banner, SUN, INK, 4);
    var name = getChallengeName();
    drawWholeText(homeWords([spaceLatin("超过" + name + "了！"), "超过朋友了！"],
                            ["You beat it!", "Passed " + challenge.score + "!"]),
                  banner.center(), banner.w - 24, INK, [3, 2]);
    screen.restore();
}

function drawWholeText(choices, center, width, color, scales) {
    // The first wording that fits at the first size that works, never shrunk to part of a size:
    // pixel letters stay crisp. The last wording at the smallest size is the fallback.
    for (var s = 0; s < scales.length; s++) {
        for (var i = 0; i < choices.length; i++) {
            if (renderGameText(choices[i], scales[s], color).width <= width) return drawText(choices[i], scales[s], center, color);
        }
    }
    return drawText(choices[choices.length - 1], scales[scales.length - 1], center, color);
}

function drawChallengeResultsLine(row) {
    // On the results after passing a friend's score: send it back to them. The arrow points
    // down at the Share button.
    drawPixelPanel(row, LEAF, INK, 0);
    var share = getCrashButtons().share, arrowX = Math.min(row.right() - 26, share.centerx());
    drawWholeText(homeWords(["超过朋友啦！分享回去", "分享回去"], ["Dare them back", "Dare back"]),
                  [row.x + (arrowX - 18 - row.x) / 2 + 4, row.centery()], arrowX - 18 - row.x - 8, CREAM, [2]);
    var y = row.centery() - 8;
    fillRect(SUN, arrowX - 3, y, 6, 8);
    fillRect(SUN, arrowX - 9, y + 8, 18, 4);
    fillRect(SUN, arrowX - 6, y + 12, 12, 3);
    fillRect(SUN, arrowX - 3, y + 15, 6, 3);
}

function drawOverlay(alpha) {
    screen.fillStyle = css(INK, alpha);
    fillWhole();
}

function drawLinkPage() {
    var pet = link_page_pet, name = getPetName(pet), owner = link_page_is_owner;
    drawOverlay(150);
    var panel = new Rect(110, 62, 580, 500);
    var ribbon = new Rect(130, 24, 540, 72);
    drawPixelPanel(panel);

    // The pet stands in a little window of sunlight.
    var lightWindow = new Rect(150, 112, 500, 176);
    fillRect([255, 228, 150], lightWindow.x, lightWindow.y, lightWindow.w, lightWindow.h);
    drawSunRays(lightWindow);
    // The owner's pet is a little smaller and lower, to leave room for the crown on its head.
    var portrait = getFittedPortrait(pet, owner ? 136 : 150, 220);
    var hop = Math.abs(Math.round(Math.sin(ticks() / 180) * 8));
    var left = lightWindow.centerx() - Math.floor(W(portrait) / 2);
    var top = lightWindow.centery() + (owner ? 14 : 6) - hop - Math.floor(H(portrait) / 2);
    drawPicture(portrait, left, top);
    if (owner) {
        // The crown sits on top of the head, sinking one block into the fur.
        var crownCell = 6;
        var crownBottom = top + getHeadTop(portrait) + crownCell;
        drawCrown(left + Math.floor(W(portrait) / 2), crownBottom - S.CROWN_PIXELS.length * crownCell, crownCell);
    }

    drawPixelPanel(ribbon, owner ? SUN : LEAF);
    drawFittedText(owner ? tr("link_owner", {name: name}) : tr("link_new"), ribbon.center(), ribbon.w - 16,
                   owner ? INK : CREAM, 3);
    drawText(name, 3, [400, 316]);

    if (owner) {
        drawFittedText(tr("contributor", {n: getContributorNumber(pet)}), [400, 386], 540, DARK_RED);
        drawFittedText(tr("crown", {name: name}), [400, 416], 540);
        if (link_page_bonus.length) {
            var names = link_page_bonus.map(getPetName).join(tr("names_joiner"));
            drawFittedText(tr("bonus", {names: names}), [400, 444], 540);
        }
    } else {
        drawFittedText(tr("joined", {name: name}), [400, 392], 540, DARK_RED);
        if (UPLOAD_FORM_URL) {
            drawText(tr("want_aboard"), 2, [400, 424]);
            drawFittedText(tr("upload_hint"), [400, 452], 540, FOREST);
        }
    }

    var pressed = Math.floor(ticks() / 500) % 2;
    var button = link_page_button.move(0, 2 * pressed);
    drawPixelPanel(button, LEAF, INK, 6 - 2 * pressed);
    drawFittedText(tr("accept"), button.center(), button.w - 16, CREAM, 3);
}

// -------------------------
// Pet park: a cozy room where your pets and your own little person hang out.
// -------------------------
var FURNITURE = S.FURNITURE, FURNITURE_BY_ID = {};
FURNITURE.forEach(function (item) { FURNITURE_BY_ID[item.id] = item; });
var park_scale = S.park_scale, park_pet_scale = S.park_pet_scale;
// Where pets walk: [left, right, top, bottom]. On a wide screen the left and right edges move
// out with the room (layOutPark), so it is a copy of the Python game's floor.
var PARK_FLOOR = S.park_floor, park_floor = PARK_FLOOR.slice();
var park_wall_bottom = S.park_wall_bottom, park_most_pets = S.park_most_pets;
var park_walk_speed = S.park_walk_speed, park_seat_chance = S.park_seat_chance;
var park_spin_chance = S.park_spin_chance, park_play_chance = S.park_play_chance;
var park_play_gap = S.park_play_gap;
var park_hop_frames = S.park_hop_frames, park_message_frames = S.park_message_frames;
var park_climb_frames = S.park_climb_frames, park_climb_pause = S.park_climb_pause, park_climb_arc = S.park_climb_arc;
var park_action_frames = S.park_action_frames, park_choices_per_page = S.park_choices_per_page;
var park_tree_pause = S.park_tree_pause, park_tree_jump_frames = S.park_tree_jump_frames;
var park_toy_chance = S.park_toy_chance, park_run_speed = S.park_run_speed, park_ball_roll_frames = S.park_ball_roll_frames;
var park_meal_gap = S.park_meal_gap, park_eat_rhythm = S.park_eat_rhythm;
var park_drag_start = S.park_drag_start, park_fall_speed = S.park_fall_speed, park_drop_reach = S.park_drop_reach;
var park_shop_per_page = S.park_shop_per_page;
var park_cell_width = S.park_cell_width, park_cell_height = S.park_cell_height, park_ground = S.park_ground;
var PARK_PET_INFO = S.PARK_PET_INFO, ANIMAL_POSES = S.ANIMAL_POSES;
var owned_furniture = {};
var stored_furniture = {};  // Still owned, but hidden until retrieved from the shop.
var park_trashcan = new Rect(700, 128, 84, 80);
var furniture_places = {};  // Furniture id -> [x, y], the middle of its bottom edge on screen.
var park_open = false, park_pets = [], park_message = null;  // park_message: [text, frames left]
var park_panel = null;  // What the side panel shows: null, "pet", "shop" or "pets".
var park_selected = null;  // The pet whose card is open in the side panel.
var park_carrying = null;  // Id of the furniture being moved.
var park_feeding = null;  // Id of the food (FEED_ITEMS) hanging under the pointer.
var park_feed_from = null;  // Where the food was picked up, so a drag can be told from a tap.
var park_pour = null;  // {bowl, frame} while kibble pours into a bowl.
// Feeding: one free meal of kibble per food bowl a day, and treats bought with coins.
var FEED_ITEMS = S.FEED_ITEMS, park_pour_frames = S.park_pour_frames, park_treat_frames = S.park_treat_frames;
var park_feed_reach = S.park_feed_reach;
var FEED_BY_ID = {};
FEED_ITEMS.forEach(function (item) { FEED_BY_ID[item.id] = item; });
var park_grab = [0, 0];  // From the pointer to the furniture's bottom middle, so it does not jump.
var park_holding = false;  // True while the pointer is pressed, so letting go puts the furniture down.
var park_press = null;  // {walker, x, y} right after pressing on a pet, until it is dragged or let go.
var park_held = null;  // The pet hanging from the pointer by the scruff of its neck.
var park_ball_roll = null;  // {from, to, frame} while the ball rolls after a kick.
var park_shop_page = 0;
// The second room: a backyard garden, bought once. Each room has its own furniture and pets.
var GARDEN = S.GARDEN, garden_price = S.garden_price, park_slide_frames = S.park_slide_frames;
var park_slide_jump = S.park_slide_jump;  // The jump at the top onto the chute: frames, and height.
var park_swim_frames = S.park_swim_frames, park_block_margin = S.park_block_margin, park_slide_shift = S.park_slide_shift;
var park_seesaw_beat = S.park_seesaw_beat, park_pair_chance = S.park_pair_chance;
var park_room = 0;  // Which room the park shows: 0 the living room, 1 the garden.
var garden_owned = false;
var garden_confirm = 0;  // Frames left to click the arrow again and buy the garden.
// Furniture not bought yet stands in its place as a faint picture with a dashed edge (a "ghost").
var ghost_item = null, ghost_frames = 0;  // The one clicked, and the frames left to click it again and buy it.
var ghostSprites = {};
var garden_shown = [], garden_shown_chosen = false;  // Like park_shown, for the garden.
var furniture_frames = {};  // Each moving piece's last picture, to play a sound when it changes.
var park_room_left = new Rect(8, 252, 56, 76), park_room_right = new Rect(736, 252, 56, 76);
var gardenPicture = null;
var park_shown = [], park_shown_chosen = false;  // The pets the player chose for the room.
var park_choice_page = 0;
var HOODIE_ENABLED = S.HOODIE_ENABLED;  // The free hoodie try-on is switched off for now; its code is kept for later.
var hoodie_pets = {};  // Ids of the pets trying on the free yellow hoodie.
var hoodieSheets = {};  // Pet number -> its sheet with the hoodie drawn on (null while it downloads).
// On the home screen the park is a little window along the bottom, showing your own pets.
// A click anywhere on it opens the park.
var park_button = new Rect(10, 508, 674, 86);
// The same window under the results, the page players see most: the park after every flight.
var results_park_button = new Rect(172, 480, 624, 86);
var PARK_WINDOW_SKY = S.PARK_WINDOW_SKY, PARK_WINDOW_GRASS = S.PARK_WINDOW_GRASS;
var PARK_WINDOW_GRASS_DARK = S.PARK_WINDOW_GRASS_DARK, PARK_WINDOW_POSES = S.PARK_WINDOW_POSES;
var park_window_pets_left = S.park_window_pets_left, park_window_gap = S.park_window_gap;
var park_back_button = new Rect(14, 14, 150, 48);
var park_shop_button = new Rect(14, 70, 150, 48);
var park_pets_button = new Rect(14, 126, 150, 48);
var park_feed_button = new Rect(14, 182, 150, 48);
var park_side = new Rect(552, 116, 236, 470);
var park_close_button = new Rect(park_side.right() - 48, park_side.y + 10, 36, 36);
var like_button = new Rect(park_side.x + 16, park_side.bottom() - 66, park_side.w - 32, 50);
var like_photo_shrink = S.like_photo_shrink;  // The most the card's photo gets smaller for long lines.
// The hoodie is switched off; if it comes back, its button sits above the likes and the card needs a new layout.
var hoodie_button = new Rect(park_side.x + 16, park_side.bottom() - 126, park_side.w - 32, 50);
var park_choice_previous = new Rect(park_side.x + 14, park_side.bottom() - 52, 60, 40);
var park_choice_next = new Rect(park_side.right() - 74, park_side.bottom() - 52, 60, 40);
var parkRoom = null, parkSheets = [];  // A sheet holds every pose of one pet.

function getParkKind(pet) { return PARK_PET_INFO[pet].kind; }
function getBreedName(pet) { return language === "zh" ? PARK_PET_INFO[pet].breed : PARK_PET_INFO[pet].breed_en; }
function getItemName(item) { return language === "zh" ? item.name : item.name_en; }

function getPetSheet(pet) {
    if (HOODIE_ENABLED && hoodie_pets[PETS[pet].id] && getParkKind(pet) !== "human") {
        if (hoodieSheets[pet] === undefined) {
            // Only downloaded the first time this pet tries the hoodie on; until then it wears its fur.
            hoodieSheets[pet] = null;
            loadImage(PETS[pet].image + ".hoodie.png").then(function (image) {
                hoodieSheets[pet] = image;
                scruffCache = {};
            }).catch(function () { delete hoodieSheets[pet]; });
        }
        if (hoodieSheets[pet]) return hoodieSheets[pet];
    }
    if (parkSheets[pet]) return parkSheets[pet];
    // Still downloading: an empty sheet of the same size stands in, so nothing breaks meanwhile.
    loadParkSheet(pet);
    if (!emptyParkSheet) emptyParkSheet = makeCanvas(park_cell_width * ANIMAL_POSES.length, park_cell_height);
    return emptyParkSheet;
}

// The pets' park pictures are a third of the whole download. Only the ones on the first
// screen are waited for; the others arrive while the player is already flying.
var parkSheetLoads = {}, emptyParkSheet = null;
function loadParkSheet(pet) {
    if (parkSheets[pet]) return Promise.resolve(parkSheets[pet]);
    if (!parkSheetLoads[pet]) {
        parkSheetLoads[pet] = loadImage(PETS[pet].image + ".park.png").then(function (image) {
            parkSheets[pet] = image;
            scruffCache = {};  // Measured from the stand-in.
            return image;
        }, function (error) {
            // Asked for again on the next draw, after a short wait so a broken connection is not hammered.
            setTimeout(function () { delete parkSheetLoads[pet]; }, 10000);
            throw error;
        });
    }
    return parkSheetLoads[pet];
}

function loadOtherParkSheets() {
    // Two at a time, the player's own pets first, so the flight keeps most of the connection.
    var waiting = getPetOrder().filter(function (pet) { return !parkSheets[pet]; });
    function next() {
        if (!waiting.length) return;
        loadParkSheet(waiting.shift()).then(next, next);
    }
    next(); next();
}

// -------------------------
// Likes: how many players think each pet is cute
// -------------------------
// Random starting counts (30 to 50) from the Python game; real likes from all players are added on top.
var PET_LIKE_BASE = S.PET_LIKE_BASE, like_refresh_ms = S.like_refresh_ms;
var pet_like_counts = {};  // Pet id -> real likes from all players, as the server last said.
var liked_pets = {};  // Pet ids this player has liked: each pet can be liked once.
var likes_unsent = {};  // Likes the server has not counted yet; they still show as +1 here.
var likes_busy = false, likes_last_fetch = null;

function getLikeStart(id) {
    if (Object.prototype.hasOwnProperty.call(PET_LIKE_BASE, id)) return PET_LIKE_BASE[id];
    var total = 0;  // A pet added later gets its own steady number between 30 and 50.
    for (var i = 0; i < id.length; i++) total += id.charCodeAt(i);
    return 30 + total % 21;
}

function getLikeCount(pet) {
    var id = PETS[pet].id;
    return getLikeStart(id) + (pet_like_counts[id] || 0) + (likes_unsent[id] ? 1 : 0);
}

function syncLikes() {
    // Sends any new likes, then reads every pet's total. The developer link only reads.
    var waiting = dev_mode ? [] : Object.keys(likes_unsent), sent = [];
    var sends = waiting.map(function (id) {
        return fetch(LEADERBOARD_URL + "/rest/v1/pet_likes", {
            method: "POST",
            headers: {apikey: LEADERBOARD_KEY, "Content-Type": "application/json", Prefer: "return=minimal"},
            body: JSON.stringify({pet_id: id, player_id: getBoardPlayerId()})
        }).then(function (answer) {
            if (answer.ok || answer.status === 409) sent.push(id);  // 409: the server already has it.
        })["catch"](function () {});  // No internet: it is sent next time.
    });
    return Promise.all(sends).then(function () {
        return askBoard("GET", "pet_like_counts?select=pet_id,likes");
    }).then(function (rows) {
        var counts = {};
        rows.forEach(function (row) { counts[row.pet_id] = row.likes; });
        pet_like_counts = counts;
        sent.forEach(function (id) { delete likes_unsent[id]; });  // Now inside the totals.
        if (sent.length) saveProgress();
    })["catch"](function () {}).then(function () { likes_busy = false; });
}

function refreshLikes(now) {
    var time = Date.now();
    if (likes_busy) return;
    if (!now && likes_last_fetch !== null && time - likes_last_fetch < like_refresh_ms) return;
    likes_busy = true;
    likes_last_fetch = time;
    syncLikes();
}

function likePet(pet) {
    var id = PETS[pet].id;
    if (liked_pets[id]) return;  // One like per pet.
    liked_pets[id] = true;
    likes_unsent[id] = true;  // Shows at once, even before the server hears about it.
    track("pet_like", {pet: id});
    saveProgress();
    refreshLikes(true);
}

var greyHeart = null;
function getGreyHeart() {
    // The same heart in shades of grey, made once.
    if (greyHeart) return greyHeart;
    var heart = getSprite("heart", 0, 3);
    greyHeart = makeCanvas(heart.width, heart.height);
    var pen = greyHeart.getContext("2d");
    pen.drawImage(heart, 0, 0);
    var picture = pen.getImageData(0, 0, heart.width, heart.height), data = picture.data;
    for (var i = 0; i < data.length; i += 4) {
        var grey = Math.round(data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11);
        data[i] = data[i + 1] = data[i + 2] = grey;
    }
    pen.putImageData(picture, 0, 0);
    return greyHeart;
}

function drawLikeButton(pet) {
    var liked = !!liked_pets[PETS[pet].id];
    var hovered = like_button.contains(mouseX, mouseY) && !liked;
    drawPixelPanel(like_button, hovered ? SUN : (liked ? CREAM : [255, 205, 210]), INK, 3);
    // A grey heart turns red once liked.
    blitCentered(liked ? getSprite("heart", 0, 3) : getGreyHeart(), like_button.centerx() - 44, like_button.centery());
    drawFittedText(tr(liked ? "liked" : "like"), [like_button.centerx() + 16, like_button.centery()], 110,
                   liked ? DARK_RED : INK);
    tr("like_count", {count: getLikeCount(pet)}).split("\n").forEach(function (line, row) {
        drawFittedText(line, [park_side.centerx(), like_button.y - 46 + row * 25], park_side.w - 20, FOREST);
    });
}

function toggleHoodie(pet) {
    var id = PETS[pet].id;
    if (hoodie_pets[id]) delete hoodie_pets[id];
    else hoodie_pets[id] = true;
    scruffCache = {};  // Remembered from the old sheet.
    saveProgress();
}

function getWalkerBox(pet) { return PARK_PET_INFO[pet].box; }

function getFurniturePlace(item) {
    // Every piece stands in a fixed place, a share of the screen's width (FIXED_PLACES), and a
    // bowl stands on the feeding board, its middle in line with the board's. Only the kicked ball
    // leaves its place, rolling where a dog kicked it, until the park is left; in layout mode the
    // developer drags pieces about. Near the edge of a narrow screen a piece stays just inside.
    if (item.board !== undefined) {
        var board = getFurniturePlace(FURNITURE_BY_ID.feeding);
        return [board[0], board[1] - (S.FEEDING_BOARD_ROWS - 1 - item.board) * park_scale];
    }
    var place = furniture_places[item.id], fixed = S.FIXED_PLACES[item.id];
    var share = fluid_places[item.id];
    if (!place) {
        place = fixed ? [0, fixed[1]] : item.place;
        if (fixed && share === undefined) share = fixed[0];
    }
    if (share !== undefined) place = [snap(getFluidX(share)), place[1]];
    var half = Math.floor(SPRITES[item.id][0][0].length * park_scale / 2);
    var x = Math.min(Math.max(place[0], -parkShift + half + 8), WIDTH + parkShift - half - 8);
    return x === place[0] ? place : [x, place[1]];
}

function getFurnitureRect(item) {
    var rows = SPRITES[item.id][0];
    var width = rows[0].length * park_scale, height = rows.length * park_scale;
    var place = getFurniturePlace(item);
    return new Rect(place[0] - Math.floor(width / 2), place[1] - height, width, height);
}

function getRoomFurniture(room) {
    // The shop sells, and the room shows, only the furniture of the room on screen.
    if (room === undefined) room = park_room;
    return FURNITURE.filter(function (item) { return (item.room || 0) === room; });
}

function isPlaced(item) {
    // Bought (or free), and in the room on screen.
    return (!!owned_furniture[item.id] || !!item.free) && (item.room || 0) === park_room;
}

function getFurnitureDepth(item) {
    // Further back is drawn first. Flat things (the rug, the feeding mat) lie under everything, so
    // the bowls on the mat and a pet eating in front of a bowl are drawn over it.
    if (item.flat) return -1;
    return getFurniturePlace(item)[1];
}

function getPlacedFurniture() {
    // Owned furniture from the back of the room to the front.
    return FURNITURE.filter(isPlaced).sort(function (a, b) { return getFurnitureDepth(a) - getFurnitureDepth(b); });
}

function getGhosts() {
    // What the shop of this room still sells, from the back to the front.
    return getShopFurniture().filter(function (item) { return !owned_furniture[item.id]; })
        .sort(function (a, b) { return getFurniturePlace(a)[1] - getFurniturePlace(b)[1]; });
}

function getGhostAt(x, y) {
    if (park_panel !== null && park_side.contains(x, y)) return null;
    var ghosts = getGhosts();
    for (var i = ghosts.length - 1; i >= 0; i--) {  // The front one first.
        if (getFurnitureRect(ghosts[i]).contains(x, y)) return ghosts[i];
    }
    return null;
}

function tapGhost(item) {
    // The first click tells the price, the second one buys it.
    var again = ghost_item === item.id && ghost_frames > 0;
    if (again && ghost_frames > park_message_frames - S.ghost_wait) return;
    ghost_item = item.id;
    ghost_frames = park_message_frames;
    if (coins < item.price) {
        playSound("pick_up");
        sayInPark("ghost_short", {name: getItemName(item), price: item.price, count: item.price - coins});
    } else if (again) {
        ghost_item = null;
        ghost_frames = 0;
        buyFurniture(item, "room");
    } else {
        playSound("pick_up");
        sayInPark("ghost_confirm", {name: getItemName(item), price: item.price});
    }
}

function getLitGhost() {
    // The ghost that was clicked, or else the one under the pointer.
    if (ghost_frames > 0) return getGhosts().filter(function (item) { return item.id === ghost_item; })[0] || null;
    if (isTouchScreen || park_held !== null || park_feeding !== null || park_carrying !== null) return null;
    return getGhostAt(mouseX, mouseY);
}

function getGhostEdge(rows) {
    // The blocks along the edge of a picture, walked from neighbor to neighbor: {"x,y": its number}.
    var beside = [[1, 0], [0, 1], [-1, 0], [0, -1]], around = beside.concat([[1, 1], [-1, 1], [-1, -1], [1, -1]]);
    function solid(x, y) { return y >= 0 && y < rows.length && x >= 0 && x < rows[y].length && rows[y][x] !== "."; }
    var edge = {}, starts = [], order = {}, count = 0;
    rows.forEach(function (row, y) {
        for (var x = 0; x < row.length; x++) {
            if (solid(x, y) && beside.some(function (step) { return !solid(x + step[0], y + step[1]); })) {
                edge[x + "," + y] = true;
                starts.push([x, y]);
            }
        }
    });
    starts.forEach(function (block) {
        while (block && order[block] === undefined) {
            order[block] = count++;
            block = around.map(function (step) { return [block[0] + step[0], block[1] + step[1]]; })
                .filter(function (next) { return edge[next] && order[next] === undefined; })[0];
        }
    });
    return order;
}

function getGhostSprite(name, lit) {
    var key = name + "," + lit;
    if (ghostSprites[key]) return ghostSprites[key];
    var rows = SPRITES[name][0], edge = getGhostEdge(rows);
    var picture = makeCanvas(rows[0].length * park_scale, rows.length * park_scale), pen = picture.getContext("2d");
    rows.forEach(function (row, y) {
        for (var x = 0; x < row.length; x++) {
            if (row[x] === ".") continue;
            var number = edge[x + "," + y];
            if (number !== undefined && number % (S.ghost_dash + S.ghost_gap) >= S.ghost_dash) continue;
            pen.fillStyle = number === undefined ? css(SPRITE_COLORS[row[x]], lit ? S.ghost_alpha * 2 : S.ghost_alpha)
                                                 : lit ? css(SUN, 255) : css(INK, S.ghost_edge_alpha);
            pen.fillRect(x * park_scale, y * park_scale, park_scale, park_scale);
        }
    });
    ghostSprites[key] = picture;
    return picture;
}

function drawGhostPrice(item) {
    // Over everything in the room: what the ghost under the pointer costs.
    var rect = getFurnitureRect(item), tag = new Rect(rect.centerx() - 52, rect.centery() - 20, 104, 40);
    drawPixelPanel(tag, CREAM, INK, 3);
    blitCentered(getSprite("coin", 0, 2), tag.x + 28, tag.centery());
    drawText(String(item.price), 2, [tag.x + 66, tag.centery()], coins >= item.price ? DARK_RED : [150, 122, 92]);
}

function canUse(item, kind) {
    // Some furniture is only for cats (the cat tree) or only for dogs (the dog bed).
    return !(item.cats_only && kind !== "cat") && !(item.dogs_only && kind !== "dog");
}

function getParkSeats() {
    // Every spot on placed furniture where a pet could sit, as screen positions.
    var seats = [];
    FURNITURE.forEach(function (item) {
        if (!isPlaced(item) || item.id === park_carrying) return;
        var rect = getFurnitureRect(item);
        var shifts = item.seat_shift ? item.seat_shift[getFurnitureFrame(item)] : null;
        item.seats.forEach(function (seat, number) {
            var x = seat[0] + (shifts ? shifts[number][0] : 0), y = seat[1] + (shifts ? shifts[number][1] : 0);
            seats.push({id: item.id + ":" + number, item: item.id, x: rect.x + x * park_scale,
                        y: rect.y + y * park_scale, bottom: rect.bottom()});
        });
    });
    return seats;
}

function getBlockers() {
    // Ground that pets walk round instead of through: a pool, or the base of a dog house.
    var blockers = [];
    getPlacedFurniture().forEach(function (item) {
        if (!item.solid || item.id === park_carrying) return;
        var rect = getFurnitureRect(item);
        if (item.flat) rect.h += 16;  // Not right in front of it either, where it would look like standing in it.
        else rect = new Rect(rect.x, rect.bottom() - 48, rect.w, 48);
        blockers.push(rect.inflate(park_block_margin, 4));
    });
    return blockers;
}

function pickFloorSpot() {
    // Somewhere to go on the open floor: not in a pool or dog house, and not by the feeding mat.
    var spot, blockers = getBlockers(), zone = getFeedingZone();
    for (var tries = 0; tries < 20; tries++) {
        spot = [randint(park_floor[0], park_floor[1]), randint(park_floor[2], park_floor[3])];
        if (!blockers.some(function (box) { return box.contains(spot[0], spot[1]); })
            && !(zone && zone.contains(spot[0], spot[1]))) break;
    }
    return spot;
}

function crosses(box, start, end) {
    // Whether the straight way from start to end goes through the box: looks every 4 pixels.
    var steps = Math.max(1, Math.floor(Math.sqrt(Math.pow(end[0] - start[0], 2) + Math.pow(end[1] - start[1], 2)) / 4));
    for (var step = 0; step <= steps; step++) {
        if (box.contains(start[0] + (end[0] - start[0]) * step / steps, start[1] + (end[1] - start[1]) * step / steps)) return true;
    }
    return false;
}

function getDetour(start, target) {
    // The next corner to head for when a pool or a dog house is in the way, or null.
    // Pets go round behind it if there is room there, otherwise round the front.
    var blockers = getBlockers();
    for (var index = 0; index < blockers.length; index++) {
        var box = blockers[index], corner;
        if (box.contains(start[0], start[1]) || box.contains(target[0], target[1]) || !crosses(box, start, target)) continue;
        var x = start[0], y = start[1];
        var far = target[0] < box.centerx() ? box.x - 1 : box.right() + 1;
        if (box.x <= x && x < box.right()) {
            corner = [far, y];  // Behind or in front of it: along the edge to the corner nearer the target.
        } else {
            var side = x < box.x ? box.x - 1 : box.right() + 1;
            if (target[1] < box.y) corner = [side, box.y - 1];  // Up the side, then straight there.
            else if (target[1] >= box.bottom()) corner = [side, box.bottom() + 1];
            else if (box.y <= y && y < box.bottom()) {
                corner = [side, box.y - 1 >= park_floor[2] ? box.y - 1 : box.bottom() + 1];  // Round behind it (or in front).
            } else corner = [far, y];  // Already at a corner: across to the other side.
        }
        if (corner[0] !== x || corner[1] !== y) return corner;
    }
    return null;
}

function startAction(walker, action, frames) {
    frames = frames || park_action_frames[action];
    walker.action = action;
    walker.timer = randint(frames[0], frames[1]);
}

function startSeatAction(walker) {
    // Each piece of furniture has its own things to do: rest in the dog bed or crib,
    // play on the cat tree. Some of them last longer there than on the floor.
    var item = getSeatItem(walker);
    var action = choice(item.seat_actions || ["sit", "sit", "lie"]);
    startAction(walker, action, (item.stay || {})[action]);
    if (item.faces) walker.left = item.faces[getSeatNumber(walker)];  // Back to back in the hammock, head out of the dog house.
    if (item.splash) playSound("splash");
}

function walkTo(walker, target, plan, seat) {
    walker.action = "walk";
    walker.target = target;
    walker.plan = plan || null;
    walker.seat = seat || null;
    walker.route = [];
    walker.toy = null;
    walker.run = false;
}

function getFurnitureSpot(item, point) {
    // A point in the furniture picture's own pixels, as a position on screen.
    var rect = getFurnitureRect(item);
    return [rect.x + point[0] * park_scale, rect.y + point[1] * park_scale];
}

function getSeatItem(walker) { return FURNITURE_BY_ID[walker.seat.split(":")[0]]; }
function getSeatNumber(walker) { return Number(walker.seat.split(":")[1]); }

function getClimbSpot(walker, step) {
    // Step 0 is the base of the cat tree and step 1, 2, 3 the levels above it.
    // "floor" is the spot on the floor where the cat lands when it gets down.
    if (step === "floor") return walker.floor;
    var item = getSeatItem(walker);
    return getFurnitureSpot(item, step === 0 ? item.climb : item.seats[step - 1]);
}

function getTreeFoot(item, seat) {
    // The floor just in front of the furniture, where a jump up starts and ends:
    // the base of a cat tree, or right below the seat on a crib or sofa.
    var x = getFurnitureSpot(item, item.climb ? item.climb : item.seats[seat || 0])[0];
    var rect = getFurnitureRect(item);
    var y = item.back_foot ? rect.y - 4 : rect.bottom() + 6;  // Into the pool from behind it.
    return [Math.min(Math.max(x, park_floor[0]), park_floor[1]), Math.min(Math.max(y, park_floor[2]), park_floor[3])];
}

function getSeatFoot(walker) { return getTreeFoot(getSeatItem(walker), getSeatNumber(walker)); }

function getJumpFrames(walker) {
    // Jumps on the cat tree are slower, so the cat looks calm instead of in a hurry.
    return getSeatItem(walker).climb ? park_tree_jump_frames : park_climb_frames;
}

function startClimbJump(walker, here) {
    // Crouch on this step, then jump to the next step on the route. On the cat tree the cat
    // first sits a while on each level and looks around.
    var item = getSeatItem(walker);
    var onTree = item.climb && !item.quick && here !== "floor";
    walker.action = "climb";
    walker.here = here;
    walker.timer = (onTree ? randint(park_tree_pause[0], park_tree_pause[1]) : park_climb_pause) + getJumpFrames(walker);
}

function moveLevel(walker, level) {
    // From one level of the cat tree to another, through every level in between.
    var here = getSeatNumber(walker) + 1, there = level + 1, step = there > here ? 1 : -1;
    walker.route = [];
    for (var at = here + step; at !== there + step; at += step) walker.route.push(at);
    walker.seat = getSeatItem(walker).id + ":" + level;
    startClimbJump(walker, here);
}

function climbDown(walker) {
    // Back down the way it came, one level at a time, then a last jump to the floor.
    // From a crib or sofa it is a single jump down.
    var here = getSeatNumber(walker) + 1;
    walker.floor = getSeatFoot(walker);
    walker.route = [];
    if (getSeatItem(walker).climb) for (var step = here - 1; step >= 0; step--) walker.route.push(step);
    walker.route.push("floor");
    startClimbJump(walker, here);
}

function updateClimb(walker) {
    var start = getClimbSpot(walker, walker.here), end = getClimbSpot(walker, walker.route[0]);
    walker.left = end[0] < start[0];
    walker.timer -= 1;
    var frames = getJumpFrames(walker);
    var inAir = frames - walker.timer;  // Below zero while still crouching.
    if (inAir <= 0) {
        walker.x = start[0];
        walker.y = start[1];
        return;
    }
    // Along a straight line from step to step, plus an arc, so it is a real jump.
    var part = inAir / frames;
    walker.x = start[0] + (end[0] - start[0]) * part;
    walker.y = start[1] + (end[1] - start[1]) * part - Math.sin(Math.PI * part) * park_climb_arc;
    if (walker.timer > 0) return;
    var here = walker.route.shift();
    walker.x = end[0];
    walker.y = end[1];
    if (walker.route.length) {
        startClimbJump(walker, here);
    } else if (here === "floor") {
        var item = getSeatItem(walker);
        walker.seat = null;
        walker.just_left = item.id;  // Next time it picks something else.
        if (item.splash) {
            walker.wet = true;  // Out of the pool: a good shake first, water flying off.
            startAction(walker, "landed", S.park_shake_frames);
        } else rest(walker);
    } else {
        walker.target = end;
        startSeatAction(walker);
    }
}

function getParkChoices() {
    // Every unlocked animal can live in the room. The human pet card is left out,
    // because the player's own little person lives there instead.
    return getPetOrder().filter(function (pet) { return unlocked_pets[pet] && getParkKind(pet) !== "human"; });
}

function getShownPets(room) {
    // Each room has its own pets, at most park_most_pets, and a pet lives in one room at a time.
    // Until the player picks, the first pets live inside and the next ones in the garden.
    if (room === undefined) room = park_room;
    var choices = getParkChoices();
    if (room === 0) {
        var inside = park_shown.filter(function (pet) { return choices.indexOf(pet) >= 0; }).slice(0, park_most_pets);
        return inside.length || park_shown_chosen ? inside : choices.slice(0, park_most_pets);
    }
    var living = getShownPets(0);
    var left = choices.filter(function (pet) { return living.indexOf(pet) < 0; });
    var shown = garden_shown.filter(function (pet) { return left.indexOf(pet) >= 0; }).slice(0, park_most_pets);
    return shown.length || garden_shown_chosen ? shown : left.slice(0, park_most_pets);
}

function makeWalker(pet) {
    var spot = pickFloorSpot();
    var walker = {pet: pet, x: spot[0], y: spot[1], left: Math.random() < 0.5, target: spot,
                  plan: null, seat: null, partner: null, hop: 0, route: [], here: null, floor: null,
                  toy: null, run: false, kicks: 0, fall: 0, sway: 0, sway_speed: 0, hold_at: spot.slice(), held_frames: 0, laps: 0, game: "play", circle: [spot, 0], full: 0, treat: 0};
    startAction(walker, "sit");
    walker.timer = randint(30, 200);  // Everyone gets going soon after the door opens.
    return walker;
}

function makeParkPets() {
    park_meal = null;  // New pets: no meal line.
    park_pets = getShownPets().map(makeWalker);
    park_pets.forEach(function (walker) { walker.full = randint(0, park_meal_gap[0]); });  // Not everyone is hungry at once.
}

function rest(walker) {
    var kind = getParkKind(walker.pet);
    var action = Math.random() < S.park_nap_chance[kind] ? "lie" : "sit";
    startAction(walker, action, (kind === "dog" ? S.park_dog_rest : S.park_cat_rest)[action]);
}

function letGo(walker) {
    // Ends a game or a pat for both friends, so neither waits for the other forever.
    var partner = walker.partner;
    walker.partner = null;
    if (!partner || partner.partner !== walker) return;
    partner.partner = null;
    if (partner.action === "walk") {
        partner.plan = null;
    } else if (["ready", "play", "sniff", "circle"].indexOf(partner.action) >= 0) {
        rest(partner);
        partner.timer = 60;
    }
}

function isFreeDog(walker) {
    // A dog resting on the floor, not busy with a friend or waiting for dinner, can be asked to play.
    return getParkKind(walker.pet) === "dog" && !walker.partner && !walker.seat &&
           ["sit", "lie"].indexOf(walker.action) >= 0 && !walker.meal;
}

function startPlay(walker, other, game) {
    game = game || "play";
    var gap = game === "sniff" ? S.park_sniff_gap : game === "circle" ? S.park_circle_size[0] : park_play_gap;
    var depth = game === "circle" ? S.park_circle_size[1] : 0;
    var middle, blockers = getBlockers();
    for (var tries = 0; tries < 20; tries++) {  // Somewhere the game does not run through the pool.
        middle = [randint(park_floor[0] + gap, park_floor[1] - gap), randint(park_floor[2] + depth, park_floor[3] - depth)];
        var area = new Rect(middle[0] - gap, middle[1] - depth, gap * 2 + 1, depth * 2 + 1);
        if (!blockers.some(function (box) { return area.collides(box); })) break;
    }
    walkTo(walker, [middle[0] - gap, middle[1]], "ready");
    walkTo(other, [middle[0] + gap, middle[1]], "ready");
    walker.game = other.game = game;
    walker.partner = other;
    other.partner = walker;
}

function pickFarSpot(walker) {
    var farthest = pickFloorSpot(), distance = -1;
    for (var i = 0; i < 6; i++) {
        var spot = pickFloorSpot(), d = Math.pow(spot[0] - walker.x, 2) + Math.pow(spot[1] - walker.y, 2);
        if (d > distance) { farthest = spot; distance = d; }
    }
    return farthest;
}

function startChase(walker, other) {
    walkTo(walker, pickFarSpot(walker), "flee");
    walkTo(other, [walker.x, walker.y], "chase");
    walker.run = other.run = true;
    walker.laps = randint(2, 4);
    walker.partner = other;
    other.partner = walker;
}

function endChase(walker) {
    var partner = walker.partner;
    letGo(walker);
    [walker, partner].forEach(function (dog) {
        if (dog) { startAction(dog, "proud"); dog.hop = park_hop_frames; }
    });
}

function runInCircle(walker) {
    var middle = walker.circle[0];
    var angle = walker.circle[1] + (walker.circle_duration - walker.timer) * S.park_circle_speed;
    walker.x = middle[0] + Math.cos(angle) * S.park_circle_size[0];
    walker.y = middle[1] + Math.sin(angle) * S.park_circle_size[1];
    walker.left = -Math.sin(angle) < 0;
}

function startTogether(walker, partner) {
    var game = walker.game || "play";
    startAction(walker, game); startAction(partner, game); partner.timer = walker.timer;
    if (game === "circle") {
        var middle = [(walker.x + partner.x) / 2, (walker.y + partner.y) / 2];
        var first = walker.x > partner.x ? 0 : Math.PI;
        walker.circle = [middle, first]; partner.circle = [middle, first + Math.PI];
        walker.circle_duration = partner.circle_duration = walker.timer;
    }
    walker.left = partner.x < walker.x;
    partner.left = walker.x < partner.x;
}

function chooseNext(walker) {
    letGo(walker);
    walker.toy = null;
    if (!walker.seat && walker.y > park_floor[3]) {
        // Done at a bowl by the front edge: step back onto the floor first.
        walkTo(walker, [walker.x, park_floor[3]]);
        return;
    }
    if (walker.seat) {
        var item = getSeatItem(walker);
        if (Math.random() < (item.stay_chance || 0)) {
            // Happy where it is: another nap or game here, or up or down to another free level.
            var taken = {}, levels = [];
            park_pets.forEach(function (other) { if (other !== walker && other.seat) taken[other.seat] = true; });
            if (item.climb) {
                item.seats.forEach(function (seat, level) {
                    if (level !== getSeatNumber(walker) && !taken[item.id + ":" + level]) levels.push(level);
                });
            }
            if (levels.length && Math.random() < 0.35) moveLevel(walker, choice(levels));
            else startSeatAction(walker);
        } else if (item.slide_end) {
            startSlide(walker);  // The way down from the slide is the chute.
        } else {
            climbDown(walker);  // Gets down from the furniture before anything else.
        }
        return;
    }
    var kind = getParkKind(walker.pet);
    var dogs = park_pets.filter(function (other) { return other !== walker && isFreeDog(other); });
    var chance = Math.random();
    if (kind === "dog" && dogs.length && chance < park_play_chance) {
        var game = choice(["play", "circle", "circle", "chase", "sniff"]), other = choice(dogs);
        if (game === "chase") startChase(walker, other); else startPlay(walker, other, game);
    }
    else wander(walker);
}

function getFreeToys(walker) {
    // Bowls and toys this pet may use that nobody else is using right now.
    var kind = getParkKind(walker.pet), busy = {};
    park_pets.forEach(function (other) { if (other !== walker && other.toy) busy[other.toy] = true; });
    return FURNITURE.filter(function (item) {
        // A pet that has just eaten leaves the bowls alone for a while, and while a dinner line is
        // on, the bowls on the feeding mat are only for the line, one at a time.
        var lineOnly = park_meal !== null && item.board !== undefined;
        return ((item.bowl && walker.full <= 0 && !lineOnly) || item.toy) && isPlaced(item) && item.id !== park_carrying &&
               !busy[item.id] && canUse(item, kind);
    });
}

function getToySpot(walker, item, place) {
    // Where a pet stands to use a bowl or toy: beside it, with its mouth or paws over it.
    place = place || getFurniturePlace(item);
    var x = item.spot ? getFurnitureSpot(item, item.spot)[0] : place[0];
    var side = walker.x < x ? -1 : 1;
    var half = Math.floor(getWalkerBox(walker.pet)[2] * park_pet_scale / 2);
    var reach = item.spot ? (item.reach || 20) : half - 16;
    // A pet at a bowl stands just behind it, so the bowl is drawn over its muzzle.
    var y = place[1] + (item.spot ? 2 : -2);
    if (item.bowl) {
        var mouth = S.PET_EATING_MOUTHS[PETS[walker.pet].id] || [40,50];
        reach = Math.abs(mouth[0] - park_cell_width / 2) * park_pet_scale;
        var rim = place[1] - SPRITES[item.id][0].length * park_scale + park_scale;
        y = rim + (S.park_ground + 2 - mouth[1]) * park_pet_scale;
    }
    // A bowl by the front edge still gets the pet's muzzle right in it.
    return [Math.min(Math.max(x + side * reach, park_floor[0]), park_floor[1]),
            Math.min(Math.max(y, park_floor[2]), park_floor[3] + (item.bowl ? 8 : 0))];
}

function goToToy(walker, item) {
    var plan = item.bowl ? "eat" : item.id === "ball" ? "ball" : "bat";
    walkTo(walker, getToySpot(walker, item), plan);
    walker.toy = item.id;
    if (plan === "ball") walker.kicks = randint(2, 4);
}

function faceToy(walker) {
    var item = FURNITURE_BY_ID[walker.toy];
    var x = item.spot ? getFurnitureSpot(item, item.spot)[0] : getFurniturePlace(item)[0];
    walker.left = x < walker.x;
}

function kickBall(walker) {
    // The dog noses the ball away and runs after it, a few times, then is very pleased with itself.
    var item = FURNITURE_BY_ID.ball, place = getFurniturePlace(item);
    var away = place[0] >= walker.x ? 1 : -1;
    var x = place[0] + away * randint(90, 200);
    if (x < park_floor[0] || x > park_floor[1]) x = place[0] - away * randint(90, 200);  // Bounces back off the wall.
    var end = [snap(Math.min(Math.max(x, park_floor[0]), park_floor[1])), snap(randint(park_floor[2], park_floor[3]))];
    park_ball_roll = {from: place.slice(), to: end, frame: 0};
    walker.kicks -= 1;
    if (walker.kicks > 0) {
        walkTo(walker, getToySpot(walker, item, end), "ball");
        walker.toy = "ball";
        walker.run = true;
    } else {
        startAction(walker, "proud");
        walker.hop = park_hop_frames;
    }
}

function getWaitingSeats(walker, free) {
    // Free seats on a seesaw or hammock where a friend already sits and waits.
    var riders = {};
    park_pets.forEach(function (other) {
        if (other !== walker && other.seat && ["walk", "climb"].indexOf(other.action) < 0) riders[getSeatItem(other).id] = true;
    });
    return free.filter(function (seat) { return FURNITURE_BY_ID[seat.item].pair && riders[seat.item]; });
}

function wander(walker) {
    var kind = getParkKind(walker.pet);
    var taken = {};
    park_pets.forEach(function (other) { if (other !== walker && other.seat) taken[other.seat] = true; });
    // The piece it just got down from is left out once, so it does not hop straight back on.
    var justLeft = walker.just_left;
    walker.just_left = null;
    var free = getParkSeats().filter(function (seat) {
        return !taken[seat.id] && seat.item !== justLeft && canUse(FURNITURE_BY_ID[seat.item], kind);
    });
    var waiting = getWaitingSeats(walker, free);
    if (waiting.length && Math.random() < park_pair_chance) {
        var friendSeat = choice(waiting);  // A friend is waiting on the seesaw: go and join it.
        walkTo(walker, getTreeFoot(FURNITURE_BY_ID[friendSeat.item], Number(friendSeat.id.split(":")[1])), "climb", friendSeat.id);
        return;
    }
    var toys = getFreeToys(walker);
    if (toys.length && Math.random() < park_toy_chance) {
        goToToy(walker, choice(toys));  // A snack, a drink or a game.
        return;
    }
    var chance = Math.random();
    if (free.length && chance < park_seat_chance) {
        // Favorite toys ("weight") are picked more often than a plain seat.
        var weighted = [];
        free.forEach(function (one) { for (var i = 0; i < (FURNITURE_BY_ID[one.item].weight || 1); i++) weighted.push(one); });
        var seat = choice(weighted), item = FURNITURE_BY_ID[seat.item];
        // Walks to the furniture first, then jumps up: level by level on a cat tree,
        // in one go onto a crib or sofa or into a box.
        walkTo(walker, getTreeFoot(item, Number(seat.id.split(":")[1])), "climb", seat.id);
    } else if (chance > 1 - park_spin_chance) {
        startAction(walker, "spin");  // Chasing its own tail, round and round on the spot.
    } else if (chance < 0.6) {
        walkTo(walker, pickFloorSpot());
    } else {
        rest(walker);
    }
}

function arrive(walker) {
    var plan = walker.plan;
    walker.plan = null;
    if (plan === "ready") startAction(walker, "ready");
    else if (plan === "seat") startSeatAction(walker);
    else if (plan === "climb") {
        walker.floor = [walker.x, walker.y];
        walker.route = [];
        // The base, then each level up to its own; straight up onto a crib or sofa.
        if (getSeatItem(walker).climb) {
            for (var step = 0; step <= getSeatNumber(walker) + 1; step++) walker.route.push(step);
        } else {
            walker.route.push(getSeatNumber(walker) + 1);
        }
        startClimbJump(walker, "floor");
    } else if (plan === "eat" && walker.toy && !isBowlFull(FURNITURE_BY_ID[walker.toy])) {
        faceToy(walker);
        startAction(walker, "beg");  // The bowl is empty: it sits beside it and waits for dinner.
        walker.full = randint(park_meal_gap[0], park_meal_gap[1]);  // Then it gives up for a while.
    } else if ((plan === "eat" || plan === "bat") && walker.toy) {
        faceToy(walker);
        startAction(walker, plan);
        if (plan === "eat") walker.full = randint(park_meal_gap[0], park_meal_gap[1]);
    } else if (plan === "ball" && walker.toy) {
        kickBall(walker);
    }
    else if (plan === "leave_up") {
        // Fed: from the bowl it went back toward the wall; now along behind the line, out of the way.
        var zone = getFeedingZone();
        walkTo(walker, [zone ? Math.min(zone.right() + 24, park_floor[1]) : walker.x, park_floor[2]], "leave_back");
        walker.run = true;
    }
    else if (plan === "leave_back") walkTo(walker, pickFloorSpot());
    else if (plan === "flee" && walker.partner) {
        walker.laps -= 1;
        if (walker.laps > 0) { walkTo(walker, pickFarSpot(walker), "flee"); walker.run = true; }
        else endChase(walker);
    } else rest(walker);
}

function getSeatSpot(seatId) {
    var seats = getParkSeats();
    for (var i = 0; i < seats.length; i++) {
        if (seats[i].id === seatId) return [seats[i].x, seats[i].y];
    }
    return null;
}

function rollBall() {
    // The kicked ball rolls fast, then slows down before it stops.
    if (park_ball_roll === null) return;
    if (!owned_furniture.ball || park_carrying === "ball") {
        park_ball_roll = null;
        return;
    }
    park_ball_roll.frame += 1;
    var part = park_ball_roll.frame / park_ball_roll_frames, eased = 1 - (1 - part) * (1 - part);
    var from = park_ball_roll.from, to = park_ball_roll.to;
    furniture_places.ball = [snap(from[0] + (to[0] - from[0]) * eased), snap(from[1] + (to[1] - from[1]) * eased)];
    if (park_ball_roll.frame >= park_ball_roll_frames) {
        furniture_places.ball = to.slice();
        park_ball_roll = null;
    }
}

function startSlide(walker) {
    // A jump up into the sky from the top of the ladder, down onto the chute, then on its tummy
    // down the chute to the grass at its end.
    var item = getSeatItem(walker), land = getFurnitureSpot(item, item.slide_end);
    land = [Math.min(Math.max(land[0], park_floor[0]), park_floor[1]), Math.min(Math.max(land[1], park_floor[2]), park_floor[3])];
    var top = getFurnitureSpot(item, item.chute[0]), bottom = getFurnitureSpot(item, item.chute[1]);
    walker.slide = [[walker.x, walker.y], top, bottom, land];
    walker.left = bottom[0] < top[0];
    var frames = park_slide_jump[0] + park_slide_frames;
    startAction(walker, "slide", [frames, frames]);
    playSound("boing");
}

function isSlideJumping(walker) {
    // Still in the air above the slide, before touching the chute.
    return walker.action === "slide" && walker.timer > park_slide_frames;
}

function updateSlide(walker) {
    walker.timer -= 1;
    var jumpFrom = walker.slide[0], from = walker.slide[1], to = walker.slide[2], part;
    if (walker.timer >= park_slide_frames) {
        // Up into the sky and down again onto the top of the chute.
        part = 1 - (walker.timer - park_slide_frames) / park_slide_jump[0];
        walker.x = jumpFrom[0] + (from[0] - jumpFrom[0]) * part;
        walker.y = jumpFrom[1] + (from[1] - jumpFrom[1]) * part - Math.sin(Math.PI * part) * park_slide_jump[1];
        if (walker.timer === park_slide_frames) playSound("slide");  // Touching the chute: on its tummy and away.
        return;
    }
    // Slow at the top and faster and faster on the way down.
    part = 1 - walker.timer / park_slide_frames;
    walker.x = from[0] + (to[0] - from[0]) * part * part;
    walker.y = from[1] + (to[1] - from[1]) * part * part;
    if (walker.timer <= 0) {
        var land = walker.slide[3];  // Off the end and onto the grass.
        walker.seat = null;
        walker.x = land[0];
        walker.y = land[1];
        walker.target = land.slice();
        startAction(walker, "proud");  // So much fun.
        walker.hop = park_hop_frames;
    }
}

function swimAcross(walker) {
    // Paddling slowly from one side of the pool to the other, turning round at each end.
    var reach = getSeatItem(walker).swim * park_scale;
    var turn = (ambient_frames + walker.pet * 37) * 2 * Math.PI / park_swim_frames;
    walker.x += snap(reach * Math.sin(turn), park_pet_scale);
    walker.y += snap(2 * Math.sin(turn * 4), park_pet_scale);  // Bobbing in the water.
    walker.left = Math.cos(turn) < 0;
}

function getRiders(item) {
    // Pets sitting or lying on this piece now (not still walking there or jumping on).
    return park_pets.filter(function (walker) {
        return walker.seat && walker.seat.split(":")[0] === item.id && walker !== park_held &&
               ["walk", "climb", "slide"].indexOf(walker.action) < 0;
    });
}

function isPaired(walker) {
    // Two friends together on a seesaw or a hammock.
    if (!walker.seat || walker.action === "walk" || walker.action === "climb") return false;
    var item = getSeatItem(walker);
    return !!item.pair && getRiders(item).length >= 2;
}

function playFurnitureSounds() {
    // The swing creaks at one end of each swing, and the seesaw boings as it goes down.
    getPlacedFurniture().forEach(function (item) {
        if (item.motion !== "swing" && item.motion !== "seesaw") return;
        var frame = getFurnitureFrame(item), before = furniture_frames[item.id];
        furniture_frames[item.id] = frame;
        if (before === undefined || before === frame) return;
        if (item.motion === "swing" && frame === 1) playSound("creak");
        else if (item.motion === "seesaw" && getRiders(item).length >= 2) playSound("boing");
    });
}

function updateHeld(walker) {
    walker.held_frames += 1;
    // The held pet swings like a pendulum under the pointer and slowly comes to rest.
    walker.sway_speed = (walker.sway_speed - walker.sway * 0.08) * 0.92;
    walker.sway = Math.min(Math.max(walker.sway + walker.sway_speed, -30), 30);
}

// The bubble machine: tapped, or now and then by itself, it blows bubbles for a while. One dog runs
// under a low bubble, crouches and leaps; a bubble at its nose near the top of the jump pops.
var park_bubbles = [];  // Bubbles in the air: x, y, speed, age, small, and "pop" counting up once popped.
var park_bubble_left = 0;  // Frames the bubble machine still blows for.
var park_bubble_wait = 0;  // Frames until it switches itself on again.

function startBubbles() {
    if (park_bubble_left === 0) playSound("bubbles");
    park_bubble_left = S.park_bubble_blow_frames;
}

function getLeapLift(walker) {
    // A big jump for a bubble: a short crouch, then up high and down again.
    var leap = walker.leap || 0;
    if (!leap || leap > S.park_leap_frames - S.park_leap_crouch) return 0;
    return Math.sin(Math.PI * leap / (S.park_leap_frames - S.park_leap_crouch)) * S.park_leap_height;
}

function stopChasing(walker) {
    walker.chasing = false;
    walker.leap = 0;
    walker.aim = null;
    walker.run = false;
    rest(walker);
}

function updateBubbles() {
    // The machine blows bubbles out to both sides; they float up and pop. One dog chases them.
    var machine = FURNITURE_BY_ID.bubble_machine;
    var chaser = null;
    park_pets.forEach(function (walker) { if (walker.chasing && !chaser) chaser = walker; });
    if (!isPlaced(machine)) {
        park_bubbles = [];
        park_bubble_left = 0;
        if (chaser) stopChasing(chaser);
        return;
    }
    if (park_bubble_left > 0) {
        park_bubble_left -= 1;
        if (park_bubble_left % S.park_bubble_gap === 0 && park_bubbles.length < S.park_bubble_most) {
            var rect = getFurnitureRect(machine), side = Math.random() < 0.4 ? 1 : -1;
            park_bubbles.push({x: rect.x + S.BUBBLE_MACHINE_FAN[0] * park_scale, y: rect.y + S.BUBBLE_MACHINE_FAN[1] * park_scale,
                               vx: side * randomBetween(2, 3.2), vy: -randomBetween(0.5, 0.8), age: 0,
                               seed: randomBetween(0, 60), small: Math.random() < 0.3, pop: 0});
        }
        if (park_bubble_left === 0) park_bubble_wait = randint(S.park_bubble_rest[0], S.park_bubble_rest[1]);
    } else {
        park_bubble_wait -= 1;
        if (park_bubble_wait <= 0) startBubbles();
    }
    park_bubbles.forEach(function (bubble) {
        bubble.age += 1;
        if (bubble.pop) { bubble.pop += 1; return; }
        bubble.x += bubble.vx;
        if (Math.abs(bubble.vx) > 0.5) bubble.vx *= 0.985;  // Blown out by the fan, then floating.
        bubble.y += bubble.vy + Math.sin((bubble.age + bubble.seed) / 14) * 0.3;
        if (bubble.age > S.park_bubble_life || bubble.y < 330
                || bubble.x < park_floor[0] - 40 || bubble.x > park_floor[1] + 40) bubble.pop = 1;
    });
    park_bubbles = park_bubbles.filter(function (bubble) { return bubble.pop < 12; });
    var flying = park_bubbles.filter(function (bubble) { return !bubble.pop; });
    var place = getFurniturePlace(machine);
    if (!chaser && flying.length) {
        var best = Infinity;
        park_pets.forEach(function (walker) {
            if (getParkKind(walker.pet) !== "dog" || walker === park_held || walker.seat || walker.partner || walker.toy || walker.meal
                || isDueDinner(walker) || walker.fall !== 0 || ["sit", "lie", "spin", "proud", "sniff", "landed"].indexOf(walker.action) < 0) return;
            var far = Math.hypot(walker.x - place[0], walker.y - place[1]);
            if (far < best) { best = far; chaser = walker; }
        });
        if (chaser) {
            chaser.chasing = true;
            chaser.leap = 0;
            chaser.aim = null;
            chaser.timer = 0;
            chaser.plan = null;
            chaser.route = [];
        }
    }
    if (chaser) {
        if (!flying.length && !chaser.leap && park_bubble_left === 0) stopChasing(chaser);
        else updateBubbleDog(chaser, place);
    }
}

function updateBubbleDog(dog, machine) {
    // Runs under the lowest bubble away from the machine, watches it float up, then leaps.
    var body = getParkPetHitRect(dog), nose = body.y + 10;
    var aim = dog.aim && park_bubbles.indexOf(dog.aim) >= 0 && !dog.aim.pop ? dog.aim : null;
    if (dog.leap > 0) {
        dog.leap -= 1;
        dog.action = dog.leap > S.park_leap_frames - S.park_leap_crouch ? "crouch" : "leap";
        var lift = getLeapLift(dog);
        park_bubbles.forEach(function (bubble) {
            if (!bubble.pop && lift > S.park_leap_height / 2 && Math.abs(bubble.x - body.centerx()) < body.w / 2 + 10
                    && Math.abs(bubble.y - (nose - lift)) < 30) {
                bubble.pop = 1;
                dog.got = true;
                playSound("bubble_pop");
            }
        });
        if (dog.leap === 0) {
            dog.action = dog.got ? "proud" : "sit";
            dog.timer = dog.got ? 45 : 10;
            dog.got = false;
            dog.aim = null;
        }
        return;
    }
    if (dog.timer > 0 && dog.action !== "walk") {
        dog.timer -= 1;
        return;
    }
    if (!aim) {
        park_bubbles.forEach(function (bubble) {
            if (!bubble.pop && Math.abs(bubble.x - machine[0]) > 100 && bubble.y > nose - S.park_leap_height - 20
                    && (!aim || bubble.y > aim.y)) aim = bubble;
        });
        dog.aim = aim;
    }
    if (!aim) {
        dog.action = "sit";
        dog.run = false;
        return;
    }
    aim.vx *= 0.9;  // The one it is after hangs in the air a moment, as bubbles do.
    var goalX = Math.min(Math.max(aim.x, park_floor[0]), park_floor[1]);
    var goalY = Math.min(Math.max(machine[1] + 8, park_floor[2]), park_floor[3]);  // Out in front, never behind the machine.
    var dx = goalX - dog.x, dy = goalY - dog.y, distance = Math.hypot(dx, dy);
    if (distance > 6) {
        var step = Math.min(distance, park_run_speed);
        dog.action = "walk";
        dog.run = true;
        if (Math.abs(dx) > 1) dog.left = dx < 0;
        dog.x += dx / distance * step;
        dog.y += dy / distance * step;
    } else {
        dog.action = "sit";
        dog.run = false;
        dog.left = aim.x < dog.x;
        if (nose - S.park_leap_height - 10 < aim.y && aim.y < nose - 40) {
            dog.leap = S.park_leap_frames;
            dog.got = false;
        }
    }
}

function drawBubbles() {
    park_bubbles.forEach(function (bubble) {
        if (bubble.pop > 6) return;
        var x = snap(bubble.x, 3), y = snap(bubble.y, 3);
        var picture = bubble.pop ? getSprite("bubble", 1, 4) : getSprite(bubble.small ? "bubble_small" : "bubble", 0, 3);
        if (bubble.pop) {
            for (var n = 0; n < 6; n++) {  // Little drops flying out.
                var angle = n * Math.PI / 3 + 0.4, far = 10 + bubble.pop * 5;
                fillRect(SPRITE_COLORS.c, snap(x + Math.cos(angle) * far, 3), snap(y + Math.sin(angle) * far, 3), 6, 6);
            }
        }
        screen.drawImage(picture, x - Math.floor(picture.width / 2), y - Math.floor(picture.height / 2));
    });
}

function updatePark() {
    if (park_message !== null) {
        park_message[1] -= 1;
        if (park_message[1] <= 0) park_message = null;
    }
    garden_confirm = Math.max(0, garden_confirm - 1);
    ghost_frames = Math.max(0, ghost_frames - 1);
    rollBall();
    playFurnitureSounds();
    updatePour();
    updateMealLine();
    clearFeedingZone();
    updateBubbles();
    park_pets.forEach(function (walker) {
        if (walker.action !== "landed") walker.wet = false;
        walker.hop = Math.max(0, walker.hop - 1);
        walker.full = Math.max(0, walker.full - 1);
        walker.treat = Math.max(0, (walker.treat || 0) - 1);
        if (walker.action === "beg" && walker.timer % 150 === 0) walker.hop = park_hop_frames;  // "Dinner, please!"
        if (walker.seat && getSeatItem(walker).no_bounce) walker.hop = 0;
        if (walker === park_held) {
            walker.chasing = false;
            walker.leap = 0;
            updateHeld(walker);
            return;
        }
        if (walker.chasing) return;  // Moved by updateBubbles instead.
        if (walker.seat) {
            // Furniture can be moved, so a seat is looked up again every frame.
            var spot = getSeatSpot(walker.seat);
            if (spot === null) walkTo(walker, pickFloorSpot());
            else if (walker.plan === "climb") walker.target = getSeatFoot(walker);
            else if (walker.action !== "climb" && walker.action !== "slide") walker.target = spot;
        }
        if (walker.fall > 0) {
            walker.fall = Math.max(0, walker.fall - park_fall_speed);  // Dropping back down after being let go.
            return;
        }
        if (walker.action === "walk" && walker.plan === "chase") {
            if (!walker.partner) { walker.plan = null; walker.run = false; }
            else {
                walker.target = [walker.partner.x, walker.partner.y];
                if (Math.sqrt(Math.pow(walker.partner.x - walker.x, 2) + Math.pow(walker.partner.y - walker.y, 2)) < 40) {
                    walker.left = walker.partner.x < walker.x; return;
                }
            }
        }
        if (walker.action === "walk") {
            var speed = walker.run ? (walker.plan === "chase" ? S.park_chase_speed : park_run_speed) : park_walk_speed;
            var heading = getDetour([walker.x, walker.y], walker.target) || walker.target;
            var dx = heading[0] - walker.x, dy = heading[1] - walker.y;
            var distance = Math.sqrt(dx * dx + dy * dy);
            if (distance <= speed) {
                walker.x = heading[0];
                walker.y = heading[1];
                if (heading[0] === walker.target[0] && heading[1] === walker.target[1]) arrive(walker);
            } else {
                if (Math.abs(dx) > 1) walker.left = dx < 0;
                walker.x += dx / distance * speed;
                walker.y += dy / distance * speed;
            }
            return;
        }
        if (walker.action === "climb") {
            updateClimb(walker);
            return;
        }
        if (walker.action === "slide") {
            updateSlide(walker);
            return;
        }
        if (walker.action === "bat" && walker.toy === "chime" && ambient_frames % 26 === 16) playSound("chime");  // Each swipe rings it.
        if (walker.seat) {
            walker.x = walker.target[0];
            walker.y = walker.target[1];
            if (walker.action === "swim") swimAcross(walker);
        }
        var partner = walker.partner;
        if (walker.action === "ready" && partner && partner.action === "ready") {
            startTogether(walker, partner);
            return;
        }
        if (walker.action === "circle") runInCircle(walker);
        if (walker.action === "spin" && walker.timer % 10 === 0) walker.left = !walker.left;  // Turning after its tail.
        walker.timer -= 1;
        if (walker.timer <= 0) chooseNext(walker);
    });
}

function openPark() {
    park_open = true;
    park_message = null;
    park_carrying = park_held = park_press = park_ball_roll = null;
    if (!layout_mode) furniture_places = {};  // The ball is back in its own place.
    park_bubbles = [];
    park_bubble_left = 0;
    park_bubble_wait = randint(300, 900);  // First bubbles soon after coming in.
    putFoodBack();
    if (!garden_owned) park_room = 0;
    closeParkSide();
    makeParkPets();
    var firstVisit = !park_visited;
    if (firstVisit) {
        park_visited = true;
        saveProgress();
        if (starter_furniture_given) sayInPark("park_welcome");
        playBallFirst();
    }
    track("park_open", {first: firstVisit, furniture: countKeys(owned_furniture), coins: coins, pets: park_pets.length,
                        room: park_room, garden: garden_owned});
}

function playBallFirst() {
    // On the very first visit a dog goes straight to the ball and kicks it around, so a new
    // player sees the park's play at once. The pilot goes if it is a dog, else the first dog.
    var dogs = park_pets.filter(function (walker) { return getParkKind(walker.pet) === "dog"; });
    var pilot = dogs.filter(function (walker) { return walker.pet === selected_character; });
    var dog = pilot[0] || dogs[0];
    if (!dog) return;
    var ball = getFreeToys(dog).filter(function (item) { return item.id === "ball"; })[0];
    if (!ball) return;
    goToToy(dog, ball);
    dog.run = true;  // Runs to it, like after a kick, so the first kick comes in a moment.
}

function switchRoom(room) {
    // Through the door to the other room: its own furniture and its own pets.
    if (park_carrying !== null) dropFurniture();
    if (park_held !== null) dropPet(park_held.hold_at[0], park_held.hold_at[1]);
    putFoodBack();
    closeParkSide();
    park_room = room;
    park_ball_roll = park_press = null;
    garden_confirm = park_shop_page = ghost_frames = 0;
    furniture_frames = {};
    makeParkPets();
    saveProgress();
}

function getRoomArrow() {
    // The living room has an arrow out to the garden on the right; the garden has one back on the left.
    return park_room === 0 ? park_room_right : park_room_left;
}

function pressRoomArrow() {
    // The first click on the locked garden asks, the second one buys it.
    if (park_room === GARDEN || garden_owned) {
        switchRoom(1 - park_room);
    } else if (coins < garden_price) {
        sayInPark("garden_short", {count: garden_price - coins});
    } else if (garden_confirm <= 0) {
        garden_confirm = park_message_frames;
        sayInPark("garden_confirm", {price: garden_price});
    } else {
        coins -= garden_price;
        garden_owned = true;
        playSound("buy");
        track("garden_buy", {price: garden_price, coins_left: coins});
        switchRoom(GARDEN);
        sayInPark("garden_bought");
    }
}

function closePark() {
    if (park_carrying !== null) dropFurniture();
    if (park_held !== null) dropPet(park_held.hold_at[0], park_held.hold_at[1]);
    putFoodBack();
    park_open = false;
}

function sayInPark(key, values) {
    park_message = [tr(key, values), park_message_frames];
}

// -------------------------
// Feeding
// -------------------------
function getToday() {
    // The player's own calendar day, so every food bowl is empty again after their midnight.
    var now = new Date();
    function two(number) { return (number < 10 ? "0" : "") + number; }
    return now.getFullYear() + "-" + two(now.getMonth() + 1) + "-" + two(now.getDate());
}

function isBowlFull(item) {
    // Water never runs out; a food bowl is full only if it was filled today.
    return !item.bowl || !!item.drink || fed_day[item.id] === getToday();
}

function getFoodBowls() {
    // Food bowls standing in the room on screen (not the water bowl).
    return getPlacedFurniture().filter(function (item) { return item.bowl && !item.drink && item.id !== park_carrying; });
}

function getHungryBowls() {
    // Owned food bowls in any room that nobody has filled today: the home page reminds the player.
    return FURNITURE.filter(function (item) {
        return item.bowl && !item.drink && (owned_furniture[item.id] || item.free) && !isBowlFull(item);
    });
}

function pickUpFood(id, x, y) {
    // From the feed panel: the bag or the treat hangs under the pointer until it is let go somewhere.
    closeParkSide();
    park_feeding = id;
    park_feed_from = [x, y];
    playSound("pick_up");
}

function putFoodBack() {
    // Esc, leaving the park or the room: the food goes back, and a pour already started finishes.
    park_feeding = park_feed_from = null;
    if (park_pour !== null) finishPour();
}

function findBowlAt(x, y) {
    var bowls = getFoodBowls();
    for (var i = bowls.length - 1; i >= 0; i--) {
        var rect = getFurnitureRect(bowls[i]);
        var reach = new Rect(rect.x - park_feed_reach, rect.y - park_feed_reach, rect.w + park_feed_reach * 2, rect.h + park_feed_reach * 2);
        if (reach.contains(x, y)) return bowls[i];
    }
    return null;
}

function findPetAt(x, y) {
    var front = park_pets.slice().sort(function (a, b) { return getParkPetDepth(b) - getParkPetDepth(a); });
    for (var i = 0; i < front.length; i++) {  // The front one first.
        var box = getParkPetHitRect(front[i]);
        if (front[i] !== park_held && new Rect(box.x - 8, box.y - 8, box.w + 16, box.h + 16).contains(x, y)) return front[i];
    }
    return null;
}

function dropFeed(x, y) {
    var item = FEED_BY_ID[park_feeding];
    park_feeding = park_feed_from = null;
    if (item.bowls) {
        var bowl = findBowlAt(x, y);
        if (!getFoodBowls().length) sayInPark("feed_no_bowl");
        else if (bowl === null) sayInPark("feed_miss_bowl");
        else if (isBowlFull(bowl) || park_pour !== null) sayInPark("feed_bowl_full");
        else {
            park_pour = {bowl: bowl.id, frame: 0};
            playSound("pour");
        }
        return;
    }
    var walker = findPetAt(x, y);
    if (walker === null) sayInPark("feed_miss_pet");
    else giveTreat(walker, item);
}

function giveTreat(walker, item) {
    var name = getPetName(walker.pet);
    walker.hop = park_hop_frames;
    if (!canUse(item, getParkKind(walker.pet))) {
        sayInPark("feed_wrong", {name: name});  // Free: it was only sniffed.
        playSound("pet_tap");
        return false;
    }
    if (coins < item.price) {
        sayInPark("coins_short", {count: item.price - coins});
        return false;
    }
    coins -= item.price;
    saveProgress();
    walker.treat = park_treat_frames;
    if (!walker.seat && !walker.partner && ["sit", "lie", "beg", "spin", "landed", "proud"].indexOf(walker.action) >= 0) {
        walker.toy = walker.plan = null;
        startAction(walker, "proud", [park_treat_frames, park_treat_frames]);
    }
    playSound("good_food");
    sayInPark("feed_treat_done", {name: name});
    track("feed_treat", {item: item.id, pet: PETS[walker.pet].id, price: item.price, coins_left: coins});
    return true;
}

function updatePour() {
    if (park_pour === null) return;
    var bowl = FURNITURE_BY_ID[park_pour.bowl];
    if (!isPlaced(bowl) || bowl.id === park_carrying) {
        park_pour = null;  // The bowl was picked up mid-pour: nothing spilled, nothing used.
        return;
    }
    park_pour.frame += 1;
    if (park_pour.frame >= park_pour_frames) finishPour();
}

function finishPour() {
    var bowl = FURNITURE_BY_ID[park_pour.bowl];
    park_pour = null;
    fed_day[bowl.id] = getToday();
    saveProgress();
    sayInPark("feed_poured");
    playSound("good_food");
    track("feed_bowl", {bowl: bowl.id, room: park_room});
    startMealLine(bowl);
}

function startEating(walker) {
    faceToy(walker);
    startAction(walker, "eat");
    walker.full = randint(park_meal_gap[0], park_meal_gap[1]);
}

// Dinner! Once a bowl is filled every pet of its kind hops, lines up beside the bowl, sits and
// waits, and they eat one at a time, the nearest first. Pets up on furniture join the end once down.
var park_meal = null;  // The dinner line: its bowl, who waits in line, who eats, who has eaten.

function startMealLine(bowl) {
    park_pets.forEach(function (walker) {
        if (canUse(bowl, getParkKind(walker.pet))) walker.hop = park_hop_frames;
    });
    park_meal = {bowl: bowl.id, line: [], eater: null, leaving: null, fed: [], frames: 0};
    updateMealLine();
}

function getQueueX(bowl, number) {
    // Place 1 is next in line; the line runs from the bowl out into the room.
    var x = getFurniturePlace(bowl)[0];
    var side = x < (park_floor[0] + park_floor[1]) / 2 ? 1 : -1;
    return Math.min(Math.max(x + side * (S.park_queue_start + (number - 1) * S.park_queue_gap), park_floor[0]), park_floor[1]);
}

function getQueueSpot(walker, bowl, number) {
    // In line at the height the pet would eat at.
    return [getQueueX(bowl, number), Math.min(Math.max(getToySpot(walker, bowl)[1], park_floor[2]), park_floor[3])];
}

function getFeedingZone() {
    // The floor by the feeding mat: the bowls, where pets stand to eat, and the dinner line. Only
    // pets eating, begging or waiting in line may stay there, so nothing ever hides them.
    var board = FURNITURE_BY_ID.feeding;
    if (!board || !isPlaced(board)) return null;
    var rect = getFurnitureRect(board), xs = [rect.x - 56, rect.right() + 72];
    if (park_meal !== null) {
        var bowl = FURNITURE_BY_ID[park_meal.bowl];
        for (var number = 1; number <= park_meal.line.length + 1; number++) {
            var x = getQueueX(bowl, number);
            xs.push(x - 56, x + 56);
        }
    }
    var low = Math.min.apply(null, xs), high = Math.max.apply(null, xs);
    return new Rect(low, rect.y - 16, high - low, HEIGHT - rect.y + 16);
}

function clearFeedingZone() {
    // Pets resting, napping or playing by the bowls move away, so the ones eating or waiting show.
    var zone = getFeedingZone();
    if (!zone) return;
    var eater = park_meal !== null ? park_meal.eater : null;
    park_pets.forEach(function (walker) {
        if (walker.action === "walk" && walker !== eater && !walker.meal) {
            // At dinner time only the line may head there (any other time pets just pass through).
            if (park_meal === null || ["queue", "leave_up", "leave_back"].indexOf(walker.plan) >= 0) return;
            if (zone.contains(walker.target[0], walker.target[1]) && walker !== park_held) {
                letGo(walker);
                walkTo(walker, pickFloorSpot());
            }
            return;
        }
        if (walker === park_held || walker === eater || walker.meal || walker.chasing || walker.seat || walker.fall > 0
            || ["walk", "climb", "slide"].indexOf(walker.action) >= 0
            || (park_meal === null && (walker.partner || walker.action === "eat" || walker.action === "beg"))) return;  // Outside dinner time, friends may still play there.
        if (zone.contains(walker.x, walker.y)) {
            letGo(walker);
            walkTo(walker, pickFloorSpot());
        }
    });
}

function isDueDinner(walker) {
    // Dinner is on for this pet's kind and it has not had its turn yet.
    if (park_meal === null || park_meal.fed.indexOf(walker) >= 0) return false;
    return canUse(FURNITURE_BY_ID[park_meal.bowl], getParkKind(walker.pet));
}

function callDownForDinner(walker) {
    // Up on the sofa, in the box or on the cat tree when dinner is poured: it comes down to join the line.
    if (!walker.seat || walker === park_held) return;
    if (walker.action === "walk") {
        walker.seat = walker.plan = null;  // Was on its way up: dinner first.
    } else if (walker.action !== "climb" && walker.action !== "slide") {
        if (getSeatItem(walker).slide_end) startSlide(walker);
        else climbDown(walker);
    }
}

function canJoinMeal(walker, bowl) {
    // On the floor and free to come: not held, not up on furniture, not leaping after a bubble.
    return walker !== park_held && canUse(bowl, getParkKind(walker.pet)) && !walker.seat && walker.fall === 0
        && walker.action !== "climb" && walker.action !== "slide" && !walker.chasing;
}

function endMealLine() {
    park_meal.line.forEach(function (walker) { walker.meal = false; rest(walker); });
    park_meal = null;
}

function updateMealLine() {
    if (park_meal === null) return;
    var bowl = FURNITURE_BY_ID[park_meal.bowl], line = park_meal.line, fed = park_meal.fed;
    if (!isPlaced(bowl)) { endMealLine(); return; }
    park_meal.line = line = line.filter(function (walker) {
        var stays = park_pets.indexOf(walker) >= 0 && walker !== park_held;
        if (!stays) walker.meal = false;  // Picked up: it may join the end again once it is put down.
        return stays;
    });
    var eater = park_meal.eater;
    if (eater && (park_pets.indexOf(eater) < 0 || eater === park_held || eater.toy !== bowl.id
                  || (eater.action !== "walk" && eater.action !== "eat"))) {
        if (park_pets.indexOf(eater) >= 0 && eater !== park_held) {
            // Full: it steps back toward the wall and leaves behind the line, never across it,
            // even if it had already set off somewhere on its own.
            walkTo(eater, [eater.x, park_floor[2]], "leave_up");
            eater.run = true;  // Quick, so the next one is not kept waiting.
        }
        park_meal.leaving = eater;
        park_meal.eater = eater = null;
    }
    var place = getFurniturePlace(bowl), leaving = park_meal.leaving;
    if (leaving && (park_pets.indexOf(leaving) < 0 || leaving === park_held || leaving.action !== "walk"
                    || leaving.plan !== "leave_up")) {
        park_meal.leaving = leaving = null;  // Stepped back from the bowl: now the next one may go.
    }
    function far(walker) { return Math.hypot(walker.x - place[0], walker.y - place[1]); }
    park_pets.forEach(function (walker) {
        if (line.indexOf(walker) < 0 && walker !== eater && isDueDinner(walker)) callDownForDinner(walker);
    });
    park_pets.filter(function (walker) {
        return line.indexOf(walker) < 0 && walker !== eater && fed.indexOf(walker) < 0 && canJoinMeal(walker, bowl);
    }).sort(function (a, b) { return far(a) - far(b); }).forEach(function (walker) {
        letGo(walker);
        walker.meal = true;
        walker.toy = walker.plan = null;
        line.push(walker);
    });
    park_meal.frames += 1;
    // Nobody pushes in: everyone lines up and sits first, then the one at the front goes to the bowl.
    var linedUp = line.every(function (walker, index) {
        var spot = getQueueSpot(walker, bowl, index + 1);
        return walker.action === "sit" && Math.hypot(walker.x - spot[0], walker.y - spot[1]) < 2;
    });
    // The next one goes only once the last has eaten and walked away from the bowl.
    if (!eater && !leaving && line.length && (fed.length || linedUp || park_meal.frames > S.park_queue_gather_frames)) {
        eater = park_meal.eater = line.shift();
        eater.meal = false;
        fed.push(eater);
        eater.full = 0;
        goToToy(eater, bowl);
        eater.run = true;  // Its turn: it hurries to the bowl.
    }
    // The rest move up one place as soon as the front one goes to the bowl, then wait there.
    line.forEach(function (walker, index) {
        letGo(walker);
        var spot = getQueueSpot(walker, bowl, index + 1);
        if (walker.action === "walk" && walker.plan === "queue" && walker.target[0] === spot[0] && walker.target[1] === spot[1]) return;
        if (Math.hypot(walker.x - spot[0], walker.y - spot[1]) < 2) {
            walker.x = spot[0];
            walker.y = spot[1];
            walker.left = place[0] < walker.x;  // Looking at the bowl.
            if ((walker.action !== "sit" && walker.action !== "proud") || (walker.action === "sit" && walker.timer < 600)) {
                startAction(walker, "sit", [100000, 100000]);  // Sits nicely until its turn.
            }
        } else {
            walkTo(walker, spot, "queue");
            walker.meal = walker.run = true;  // Dinner! It hurries over.
        }
    });
    // Over once everyone has had a turn, but not while a hungry one is still on its way: coming
    // down from furniture, carried by the player, or finishing a leap after a bubble.
    var coming = park_pets.some(function (walker) {
        return line.indexOf(walker) < 0 && walker !== eater && isDueDinner(walker);
    });
    if (!eater && !leaving && !line.length && !coming) park_meal = null;
}

function buyFurniture(item, place) {
    // "place" is where it was bought: in the shop's list, or on its ghost in the room.
    if (owned_furniture[item.id]) return false;
    if (coins < item.price) {
        sayInPark("coins_short", {count: item.price - coins});
        return false;
    }
    coins -= item.price;
    playSound("buy");
    owned_furniture[item.id] = true;  // It appears in its own fixed place.
    saveProgress();
    sayInPark("bought", {name: getItemName(item)});
    park_pets.forEach(function (walker) { walker.hop = park_hop_frames; });  // Everyone jumps for joy.
    track("furniture_buy", {item: item.id, price: item.price, coins_left: coins, place: place || "shop"});
    return true;
}

function snap(value, grid) {
    // Round to the pixel grid, so things move in whole blocks like the room.
    grid = grid || park_scale;
    return Math.round(value / grid) * grid;
}

function getCarriedPlace(item, x, y) {
    // Furniture stays on the floor and inside the room, wherever the pointer goes.
    // A bowl stays far enough from the wall that every pet can reach it with its mouth.
    var half = Math.floor(getFurnitureRect(item).w / 2);
    var back = item.bowl ? S.park_bowl_back : park_wall_bottom + 4;
    var placeX = Math.min(Math.max(x + park_grab[0], -parkShift + half + 8), WIDTH + parkShift - half - 8);
    var placeY = Math.min(Math.max(y + park_grab[1], back), HEIGHT - 8);
    return [snap(placeX), snap(placeY)];
}

function pickUpFurniture(item, position) {
    var place = getFurniturePlace(item);
    if (!position) {
        // From the shop: it hangs under the pointer by its middle until the next click.
        park_grab = [0, Math.floor(getFurnitureRect(item).h / 2)];
        park_holding = false;
    } else {
        park_grab = [place[0] - position[0], place[1] - position[1]];
        park_holding = true;
    }
    park_carrying = item.id;
    closeParkSide();
    park_pets.forEach(function (walker) {
        if (walker.seat && walker.seat.split(":")[0] === item.id) {
            walker.hop = park_hop_frames;  // Pets sitting on it hop off.
            letGo(walker);
            walkTo(walker, pickFloorSpot());
        } else if (walker.toy === item.id && walker !== park_held) {
            rest(walker);  // The bowl or toy is gone, so it stops eating or playing.
            walker.toy = null;
            walker.run = false;
            walker.plan = null;
        }
    });
    if (!position) moveCarried(mouseX, mouseY);
}

function moveCarried(x, y) {
    var item = FURNITURE_BY_ID[park_carrying];
    furniture_places[item.id] = getCarriedPlace(item, x, y);
    if (S.FIXED_PLACES[item.id]) fluid_places[item.id] = getFluidShare(furniture_places[item.id][0]);
}

function dropFurniture(position) {
    // Only layout mode moves furniture, so a dropped piece is just put down where it is.
    var item = FURNITURE_BY_ID[park_carrying];
    park_carrying = null;
    park_holding = false;
    if (layout_mode) saveLayoutDraft();
    sayInPark("placed", {name: getItemName(item)});
}

function getHang(pet) {
    // From the pointer, which holds the scruff just behind the head, down to the feet.
    var grab = getScruff(pet, ANIMAL_POSES.indexOf("held0"), false);
    return grab[2] * park_pet_scale - grab[1];
}

function pickUpPet(walker, x, y) {
    // Picked up by the scruff of the neck: whatever it was doing stops, and it hangs from the pointer.
    if (park_panel === "pet") closeParkSide();  // The card would hide the room while the pet is carried around.
    playSound("pick_up");
    letGo(walker);
    walker.action = "held";
    walker.seat = walker.plan = walker.toy = null;
    walker.route = [];
    walker.run = false;
    walker.hop = walker.fall = walker.sway = walker.sway_speed = 0;
    walker.hold_at = [x, y];
    walker.held_frames = 0;
    park_held = walker;
    park_press = null;
    moveHeld(x, y);
}

function moveHeld(x, y) {
    var walker = park_held;
    walker.sway_speed -= (x - walker.hold_at[0]) * 0.5;  // Swings the other way when moved.
    walker.hold_at = [x, y];
    walker.x = x;
    walker.y = y + getHang(walker.pet);
}

function dropPet(x, y) {
    // Let go: it lands on a free seat close by, or drops to the floor and shakes itself off.
    var walker = park_held;
    park_held = null;
    playSound("put_down");
    var feetX = x, feetY = y + getHang(walker.pet), kind = getParkKind(walker.pet), taken = {}, near = null;
    park_pets.forEach(function (other) { if (other !== walker && other.seat) taken[other.seat] = true; });
    getParkSeats().forEach(function (seat) {
        if (taken[seat.id] || !canUse(FURNITURE_BY_ID[seat.item], kind)) return;
        var distance = Math.sqrt((seat.x - feetX) * (seat.x - feetX) + (seat.y - feetY) * (seat.y - feetY));
        if (distance <= park_drop_reach && (near === null || distance < near.distance)) {
            near = {distance: distance, seat: seat};
        }
    });
    if (near !== null) {
        walker.seat = near.seat.id;
        walker.x = near.seat.x;
        walker.y = near.seat.y;
        walker.target = [walker.x, walker.y];
        startSeatAction(walker);
    } else {
        walker.x = Math.min(Math.max(feetX, park_floor[0]), park_floor[1]);
        walker.y = Math.min(Math.max(feetY, park_floor[2]), park_floor[3]);
        walker.target = [walker.x, walker.y];
        startAction(walker, "landed");
    }
    walker.fall = Math.max(0, walker.y - feetY);
    walker.sway = walker.sway_speed = 0;
}

function toggleParkPet(pet) {
    // Picking a pet brings it into this room, even from the other room; picking it again sends it out.
    var rooms = [getShownPets(0), getShownPets(GARDEN)];
    var shown = rooms[park_room];
    var at = shown.indexOf(pet);
    if (at >= 0) {
        shown.splice(at, 1);
        park_pets.filter(function (walker) { return walker.pet === pet; }).forEach(function (walker) {
            letGo(walker);
            park_pets.splice(park_pets.indexOf(walker), 1);
        });
    } else if (shown.length >= park_most_pets) {
        sayInPark("room_full", {count: park_most_pets});
        return;
    } else {
        var other = rooms[1 - park_room], there = other.indexOf(pet);
        if (garden_owned && there >= 0) {
            other.splice(there, 1);  // It moves over from the other room.
            sayInPark("moved_room", {name: getPetName(pet)});
        }
        shown.push(pet);
        var walker = makeWalker(pet);
        walker.hop = park_hop_frames;
        park_pets.push(walker);
    }
    park_shown = rooms[0];
    park_shown_chosen = true;
    if (garden_owned) {
        garden_shown = rooms[GARDEN];
        garden_shown_chosen = true;
    }
    saveProgress();
}

function getParkPetRect(walker, lift) {
    // The whole picture cell; the feet touch the bottom edge at (x, y).
    var scale = park_pet_scale;
    var width = park_cell_width * scale, height = park_cell_height * scale;
    var top = snap(walker.y - (lift || 0), scale) - (park_ground + 2) * scale;
    return new Rect(snap(walker.x - width / 2, scale), top, width, height);
}

function getParkPetHitRect(walker) {
    var cell = getParkPetRect(walker);
    var box = getWalkerBox(walker.pet);
    var x = walker.left ? park_cell_width - box[0] - box[2] : box[0];
    var scale = park_pet_scale;
    return new Rect(cell.x + x * scale, cell.y + box[1] * scale, box[2] * scale, box[3] * scale);
}

// Where things go in the side panel.
function getShopRow(index) {
    return new Rect(park_side.x + 10, park_side.y + 58 + index * 51, park_side.w - 20, 46);
}

function getChoiceCard(index) {
    return new Rect(park_side.x + 12 + index % 2 * 108, park_side.y + 84 + Math.floor(index / 2) * 86, 104, 82);
}

function closeParkSide() {
    park_panel = null;
    park_selected = null;
}

function openParkPanel(name) {
    park_panel = park_panel === name ? null : name;  // The same button closes it again.
    park_selected = null;
}

function handleParkSide(x, y) {
    if (park_close_button.contains(x, y)) {
        closeParkSide();
    } else if (park_panel === "shop") {
        var shopPages = Math.ceil(getShopFurniture().length / park_shop_per_page);
        if (park_choice_previous.contains(x, y)) park_shop_page = pmod(park_shop_page - 1, shopPages);
        else if (park_choice_next.contains(x, y)) park_shop_page = pmod(park_shop_page + 1, shopPages);
        getShopPage().forEach(function (item, index) {
            if (getShopRow(index).contains(x, y) && !owned_furniture[item.id]) buyFurniture(item);
        });
    } else if (park_panel === "feed") {
        FEED_ITEMS.forEach(function (item, index) {
            if (getShopRow(index).contains(x, y)) pickUpFood(item.id, x, y);
        });
    } else if (park_panel === "pets") {
        var choices = getParkChoices();
        var pages = Math.max(1, Math.ceil(choices.length / park_choices_per_page));
        if (pages > 1 && park_choice_previous.contains(x, y)) park_choice_page = pmod(park_choice_page - 1, pages);
        else if (pages > 1 && park_choice_next.contains(x, y)) park_choice_page = pmod(park_choice_page + 1, pages);
        var start = park_choice_page * park_choices_per_page;
        choices.slice(start, start + park_choices_per_page).forEach(function (pet, index) {
            if (getChoiceCard(index).contains(x, y)) toggleParkPet(pet);
        });
    } else if (park_panel === "pet" && park_selected !== null) {
        if (HOODIE_ENABLED && hoodie_button.contains(x, y) && getParkKind(park_selected.pet) !== "human") toggleHoodie(park_selected.pet);
        else if (like_button.contains(x, y)) likePet(park_selected.pet);
    }
}

function isOutsideFurniture(walker) {
    // While jumping between the floor and a seat, the first half (going in) or the last half
    // (getting out) is in front of the furniture, so a box's front wall does not cover it then.
    if (walker.action !== "climb") return false;
    var part = (getJumpFrames(walker) - walker.timer) / getJumpFrames(walker);
    if (walker.here === "floor") return part < 0.5;
    return walker.route.length > 0 && walker.route[0] === "floor" && part >= 0.5;
}

function getParkPetDepth(walker) {
    if ((walker.action === "eat" || walker.action === "beg") && FURNITURE_BY_ID[walker.toy] && FURNITURE_BY_ID[walker.toy].bowl)
        return getFurnitureRect(FURNITURE_BY_ID[walker.toy]).bottom() - 1;
    if (walker.seat && walker.action !== "walk") {
        return getFurnitureRect(getSeatItem(walker)).bottom() + (isOutsideFurniture(walker) ? 3 : 1);
    }
    // A patting hand reaches over the dog, so the person goes in front.
    return walker.y;
}

function handlePark(event) {
    if (event.type === "key") {
        if (event.key === "Escape" || event.key === "h" || event.key === "H") {
            if (park_feeding !== null) putFoodBack();
            else if (park_held !== null) dropPet(park_held.hold_at[0], park_held.hold_at[1]);
            else if (park_carrying !== null) dropFurniture();
            else if (park_panel !== null) closeParkSide();
            else closePark();
        }
        return true;  // Keys belong to the park, so space cannot start a game behind it.
    }
    if (event.type === "move") {
        if (park_carrying !== null) {
            moveCarried(event.x, event.y);
        } else if (park_held !== null) {
            moveHeld(event.x, event.y);
        } else if (park_press !== null) {
            // Pressing on a pet and moving the pointer picks it up; a still press is just a click.
            var moved = Math.sqrt(Math.pow(event.x - park_press.x, 2) + Math.pow(event.y - park_press.y, 2));
            if (moved > park_drag_start) pickUpPet(park_press.walker, event.x, event.y);
        }
        return true;
    }
    if (event.type === "up") {
        // Letting go after pressing on furniture or a pet puts it down: that is a drag.
        if (park_feeding !== null) {
            // Dragged out of the feed panel and let go: it lands here. A tap on the row keeps it in hand.
            var from = park_feed_from || [event.x, event.y];
            if (Math.hypot(event.x - from[0], event.y - from[1]) > park_drag_start) dropFeed(event.x, event.y);
        } else if (park_held !== null) dropPet(event.x, event.y);
        else if (park_carrying !== null && park_holding) dropFurniture([event.x, event.y]);
        else if (park_press !== null) {
            // Let go without moving: that was a tap, so now the pet's card opens.
            park_panel = "pet";
            park_selected = park_press.walker;
            refreshLikes(false);
        }
        park_holding = false;
        park_press = null;
        return true;
    }
    if (event.type !== "click") return false;
    var x = event.x, y = event.y;
    if (park_feeding !== null) {
        dropFeed(x, y);  // Carried after a tap on its row: this click is where it goes.
        return true;
    }
    if (park_carrying !== null) {
        moveCarried(x, y);
        park_holding = true;
        return true;
    }
    if (park_back_button.contains(x, y)) {
        closePark();
        return true;
    }
    if (layout_mode && park_layout_button.contains(x, y)) {
        copyLayout();
        return true;
    }
    var buttons = [[park_shop_button, "shop"], [park_pets_button, "pets"], [park_feed_button, "feed"]];
    for (var b = 0; b < buttons.length; b++) {
        if (buttons[b][0].contains(x, y)) {
            openParkPanel(buttons[b][1]);
            return true;
        }
    }
    if (park_panel !== null && park_side.contains(x, y)) {
        handleParkSide(x, y);
        return true;
    }
    if (getRoomArrow().contains(x, y)) {
        pressRoomArrow();
        return true;
    }
    var front = park_pets.slice().sort(function (a, b) { return getParkPetDepth(b) - getParkPetDepth(a); });
    for (var i = 0; i < front.length; i++) {  // The front one first.
        if (getParkPetHitRect(front[i]).contains(x, y)) {
            front[i].hop = park_hop_frames;
            // Moving now picks it up; letting go without moving opens its card.
            park_press = {walker: front[i], x: x, y: y};
            playSound("pet_tap");
            return true;
        }
    }
    var placed = getPlacedFurniture();
    for (var j = placed.length - 1; j >= 0; j--) {
        if (!getFurnitureRect(placed[j]).contains(x, y)) continue;
        // Furniture stays put (only the developer's layout mode moves it); the bubble machine is
        // tapped to switch it on.
        if (layout_mode && placed[j].board === undefined) {
            pickUpFurniture(placed[j], [x, y]);
            return true;
        }
        if (placed[j].bubbles) {
            startBubbles();
            return true;
        }
    }
    var ghost = getGhostAt(x, y);
    if (ghost) {
        tapGhost(ghost);
        return true;
    }
    closeParkSide();
    return true;
}

function getParkPose(walker) {
    var action = walker.action, pose;
    if (action === "crouch") return "play0";  // Bowed down, about to leap at a bubble.
    if (action === "leap") return "play1";
    if (action === "climb") {
        // Crouched while getting ready, stretched out in the air. A long wait on the cat tree
        // is spent sitting and looking around first.
        var frames = getJumpFrames(walker);
        return walker.timer < frames ? "play1" : "sit0";
    } else if (isSlideJumping(walker)) {
        return "play1";  // Stretched out in the air, like a jump on the cat tree.
    } else if (action === "eat") {
        // Head down in the bowl for a while, then lifted to chew.
        return ambient_frames % (park_eat_rhythm[0] + park_eat_rhythm[1]) < park_eat_rhythm[0] ? "eat0" : "eat1";
    } else if (action === "bat") {
        return isSwiping() ? "bat1" : "bat0";
    } else if (action === "sit" && isPaired(walker) && getSeatItem(walker).motion === "seesaw") {
        pose = ["happy", park_seesaw_beat];  // Up and down with a friend: so happy.
    } else {
        pose = {walk: ["walk", walker.run ? 6 : 12], spin: ["walk", 5], lie: ["lie", 50], play: ["play", 14],
                sniff: ["walk", 40], circle: ["walk", 6], proud: ["happy", 12],
                landed: ["sit", 6], held: ["held", 12], slide: ["slide", 8], swim: ["walk", 10]}[action] || ["sit", 24];
    }
    // Playing dogs take turns: one bows while the other jumps.
    var turn = action === "play" && walker.left ? 1 : 0;
    return pose[0] + (Math.floor(ambient_frames / pose[1]) + turn) % 2;
}

function describeParkAction(walker) {
    var action = walker.action, partner = walker.partner;
    if (walker.treat > 0 && action === "proud") return tr("doing_treat");
    if (walker.chasing) return tr("doing_bubbles");
    if (walker.meal) return tr("doing_queue");
    var friend = partner ? getPetName(partner.pet) : "";
    if (walker.seat && (action !== "walk" || walker.plan === "climb")) {
        var place = getItemName(FURNITURE_BY_ID[walker.seat.split(":")[0]]);
        if (language !== "zh") place = place.toLowerCase();  // "Resting on the sofa"
        var item = getSeatItem(walker);
        if (action === "climb" || action === "walk") return tr(item.climb ? "doing_climb" : "doing_jump", {place: place});
        if (action === "slide") return tr("doing_slide");
        if (item.doing) return tr(item.doing);
        if (item.front) return tr("doing_inside", {place: place});
        var key = {lie: "doing_seat_nap", play: "doing_seat_play"}[action];
        return tr(key || "doing_seat", {place: place});
    }
    var toy = walker.toy ? FURNITURE_BY_ID[walker.toy] : null;
    if (toy && (action === "walk" || action === "eat")) {
        if (toy.bowl) return tr(toy.drink ? "doing_drink" : action === "eat" ? "doing_eat" : "doing_go_eat");
        return tr(toy.doing || (toy.id === "ball" ? "doing_ball" : "doing_bat"));
    }
    if (action === "walk" && (walker.plan === "chase" || walker.plan === "flee") && partner)
        return tr("doing_" + walker.plan, {friend: friend});
    if (action === "walk") return partner ? tr("doing_meet", {friend: friend}) : tr("doing_walk");
    return tr("doing_" + action, {friend: friend});
}

function getFurnitureIcon(name) {
    var rows = SPRITES[name][0];
    var scale = Math.max(1, Math.min(Math.floor(40 / rows[0].length), Math.floor(40 / rows.length)));
    return getSprite(name, 0, scale);
}

function drawSheetCell(sheet, column, place, mirrored) {
    if (mirrored) {
        // Mirror the picture so the pet faces the way it walks.
        screen.save();
        screen.translate(place.x + place.w, place.y);
        screen.scale(-1, 1);
        screen.drawImage(sheet, column * park_cell_width, 0, park_cell_width, park_cell_height, 0, 0, place.w, place.h);
        screen.restore();
    } else {
        screen.drawImage(sheet, column * park_cell_width, 0, park_cell_width, park_cell_height,
                         place.x, place.y, place.w, place.h);
    }
}

function getClimbPictureLift(walker) {
    // Cancel the sprite's built-in hop; the climb path controls its actual height.
    if ((walker.action === "climb" && walker.timer < getJumpFrames(walker)) || isSlideJumping(walker)) {
        return -PARK_PET_INFO[walker.pet].jump_offset * park_pet_scale;
    }
    return 0;
}

function drawParkPet(walker) {
    var column = ANIMAL_POSES.indexOf(getParkPose(walker));
    var action = walker.action;
    var lift = (walker.hop ? Math.sin(Math.PI * walker.hop / park_hop_frames) * 28 : 0) + walker.fall + getLeapLift(walker);
    if (action === "spin" && Math.floor(ambient_frames / 5) % 2) lift += 4;  // Little hops while turning round.
    var onSeat = walker.seat && action !== "walk";
    var box = getParkPetHitRect(walker);
    if (!onSeat) {
        // A blocky shadow on the floor.
        var shadowWidth = box.w - 8, left = snap(box.centerx() - shadowWidth / 2), shadowTop = snap(walker.y) - 6;
        screen.fillStyle = css(INK, 50);
        screen.fillRect(left + 4, shadowTop, shadowWidth - 8, 4);
        screen.fillRect(left, shadowTop + 4, shadowWidth, 4);
    }
    if (onSeat && getSeatItem(walker).no_bounce) lift = 0;
    lift += getClimbPictureLift(walker);
    var place = getParkPetRect(walker, lift);
    if (action === "landed" && walker.timer > 15) place.x += Math.floor(ambient_frames / 3) % 2 ? 2 : -2;  // Shaking its fur.
    if (action === "slide" && !isSlideJumping(walker)) place = place.move(park_slide_shift[0] * (walker.left ? -1 : 1), park_slide_shift[1]);
    var item = onSeat ? getSeatItem(walker) : null;
    var bend = item && item.bend && action !== "climb", cover = item && item.front && !isOutsideFurniture(walker);
    if (bend || cover) drawRider(walker, column, place, item, bend, cover);
    else drawSheetCell(getPetSheet(walker.pet), column, place, walker.left);
    if (action === "swim") drawSwimRipples(walker);
    if (action === "eat" && walker.toy) drawCrumbs(FURNITURE_BY_ID[walker.toy]);
    if (action === "landed" && walker.wet && walker.timer > 15) drawPoolSplash(walker);  // Drops flying off its fur.
    if (action === "swim" && ambient_frames % park_swim_frames < 90) drawPoolSplash(walker);  // A burst each time it sets off.
    var top = box.y - Math.round(lift);
    if (action === "lie") {
        // Little z's float up from a napping pet.
        for (var number = 0; number < 2; number++) {
            var rise = (ambient_frames + number * 40) % 80;
            drawText("z", 2 + number, [box.right() - 4 + Math.floor(rise / 8), top + 10 - Math.floor(rise / 2)], CREAM, INK);
        }
    } else if (action === "proud" || walker.hop ||
               ((action === "play" || action === "sniff" || action === "circle" || isPaired(walker)) &&
                Math.floor(ambient_frames / 30) % 2)) {
        var heart = getSprite("heart", 0, action === "play" ? 3 : park_scale);
        var bob = Math.floor(ambient_frames / 12) % 2 * 4;
        screen.drawImage(heart, snap(box.centerx()) - Math.floor(heart.width / 2), top - 4 - bob - heart.height);
    }
    if (walker.treat > 0) {
        // Little hearts float up and away after a treat.
        var small = getSprite("heart", 0, 2);
        for (var n = 0; n < 3; n++) {
            var up = (park_treat_frames - walker.treat + n * 20) % 60;
            screen.drawImage(small, snap(box.centerx() + (n - 1) * 22) - Math.floor(small.width / 2),
                             snap(top - 8 - up, 2) - small.height);
        }
    }
    if (walker === park_selected) {
        var arrow = getSprite("arrow", 0, park_scale);
        var arrowBob = Math.floor(ambient_frames / 12) % 2 * 4;
        screen.drawImage(arrow, snap(box.centerx()) - Math.floor(arrow.width / 2), top - 30 - arrowBob - arrow.height);
    }
}

var riderCanvas = null;

function drawRider(walker, column, place, item, bend, cover) {
    // A pet in or on a piece that is not flat. In the hammock each thin column of the picture goes
    // down as far as the cloth under it, so the body follows the curve. Then the front of the piece
    // (the dog house wall, the pool's water, the hammock's cloth) is drawn again only over this pet,
    // so pets walking past are never covered by it.
    if (!riderCanvas) riderCanvas = makeCanvas(place.w, place.h + 32);
    var paper = riderCanvas.getContext("2d"), sheet = getPetSheet(walker.pet), scale = park_pet_scale;
    paper.imageSmoothingEnabled = false;
    paper.clearRect(0, 0, riderCanvas.width, riderCanvas.height);
    // The head is not bent: it moves as one piece, resting where the cloth is under it, and the
    // neck eases from the body's curve to the head's height, so the face never gets squashed.
    var seatX = bend ? item.seats[getSeatNumber(walker)][0] : 0, width = place.w;
    function getDrop(column_x) {
        return (getHammockCurve(seatX + (column_x + scale / 2 - width / 2) / park_scale) - getHammockCurve(seatX)) * park_scale;
    }
    var eyeX = (S.LYING_EYES[PETS[walker.pet].id] || [40, 44])[0];
    var neck = (eyeX - S.park_head_reach) * scale;
    if (walker.left) neck = width - neck;
    var head = bend ? getDrop(walker.left ? width - eyeX * scale : eyeX * scale) : 0;
    for (var source = 0; source < park_cell_width; source++) {
        var column_x = (walker.left ? park_cell_width - 1 - source : source) * scale;
        var drop = 0;
        if (bend) {
            var intoHead = (walker.left ? neck - column_x : column_x - neck) / scale;  // Cells past the neck.
            var blend = Math.min(Math.max((intoHead + S.park_neck_cells) / S.park_neck_cells, 0), 1);
            drop = snap(getDrop(column_x) * (1 - blend) + head * blend, scale);
        }
        paper.drawImage(sheet, column * park_cell_width + source, 0, 1, park_cell_height, column_x, drop, scale, place.h);
    }
    if (cover) {
        var rect = getFurnitureRect(item), front = item.id + "_front";
        var frame = Math.min(getFurnitureFrame(item), SPRITES[front].length - 1);
        paper.globalCompositeOperation = "source-atop";  // Only where the pet already is.
        paper.drawImage(getSprite(front, frame, park_scale), rect.x - place.x, rect.y - place.y);
        paper.globalCompositeOperation = "source-over";
    }
    screen.drawImage(riderCanvas, place.x, place.y);
}

function getHammockCurve(x) {
    // The top of the hammock's cloth in each column, without rounding: high at the ropes, low in the middle.
    var start = S.HAMMOCK_ENDS[0], end = S.HAMMOCK_ENDS[1];
    x = Math.min(Math.max(x, start), end);
    return 9 + 7 * Math.sin(Math.PI * (x - start) / (end - start));
}

function drawSwimRipples(walker) {
    // Little light waves on the water where the swimming dog's body goes in.
    var water = getFurnitureRect(getSeatItem(walker)).y + S.POOL_FRONT * park_scale;
    var box = getParkPetHitRect(walker), wave = Math.floor(ambient_frames / 10) % 2 * 4;
    [box.x + 6 - wave, box.right() - 22 + wave].forEach(function (x) { fillRect(SPRITE_COLORS.c, snap(x, 2), water, 16, 4); });
}

function drawPoolSplash(walker) {
    // Drops of water flying up around a dog playing in the pool.
    var box = getParkPetHitRect(walker);
    for (var number = 0; number < 3; number++) {
        var step = (ambient_frames + number * 11) % 33;
        var dropX = snap(box.centerx() + (number - 1) * (18 + Math.floor(step / 2)), 2);
        var dropY = snap(walker.y - 20 - Math.floor(step * (33 - step) / 14), 2);
        fillRect(INK, dropX - 1, dropY - 1, 6, 6);
        fillRect(SPRITE_COLORS.c, dropX, dropY, 4, 4);
    }
}

function drawCrumbs(item) {
    // Little bits of food, or drops of water, popping up from the bowl.
    var place = getFurniturePlace(item), color = SPRITE_COLORS[item.drink ? "S" : "t"];
    for (var number = 0; number < 2; number++) {
        var step = (ambient_frames + number * 15) % 30;
        var x = snap(place[0] + (number * 2 - 1) * (6 + Math.floor(step / 2)), 2);
        var y = snap(place[1] - 22 - Math.floor(step * (30 - step) / 18), 2);
        fillRect(INK, x - 1, y - 1, 6, 6);
        fillRect(color, x, y, 4, 4);
    }
}

var scruffCache = {};
function getScruff(pet, column, left) {
    var key = [pet, column, left].join("|");
    if (scruffCache[key]) return scruffCache[key];
    var cell = makeCanvas(park_cell_width, park_cell_height), pen = cell.getContext("2d");
    pen.drawImage(getPetSheet(pet), column * park_cell_width, 0, park_cell_width, park_cell_height,
                  0, 0, park_cell_width, park_cell_height);
    var data = pen.getImageData(0, 0, park_cell_width, park_cell_height).data;
    var top = park_cell_height, bottom = 0;
    for (var y = 0; y < park_cell_height; y++) for (var x = 0; x < park_cell_width; x++) {
        if (data[(y * park_cell_width + x) * 4 + 3]) { top = Math.min(top, y); bottom = Math.max(bottom, y + 1); }
    }
    var row = top + Math.round((bottom - top) * 0.28), first = park_cell_width, last = 0;
    for (var xx = 0; xx < park_cell_width; xx++) if (data[(row * park_cell_width + xx) * 4 + 3]) {
        first = Math.min(first, xx); last = Math.max(last, xx);
    }
    var back = first * park_pet_scale + 6;
    if (left) back = park_cell_width * park_pet_scale - 1 - back;
    scruffCache[key] = [back, row * park_pet_scale, bottom];
    return scruffCache[key];
}

function drawHeldPet(walker) {
    var column = ANIMAL_POSES.indexOf("held" + Math.floor(walker.held_frames / 12) % 2);
    var scale = park_pet_scale, width = park_cell_width * scale, height = park_cell_height * scale;
    var grab = getScruff(walker.pet, ANIMAL_POSES.indexOf("held0"), walker.left);
    var floorY = Math.min(Math.max(walker.y, park_floor[2]), park_floor[3]);
    screen.fillStyle = css(INK, 40);
    screen.fillRect(snap(walker.x - 24), snap(floorY) - 6, 48, 8);
    screen.save(); screen.translate(walker.hold_at[0], walker.hold_at[1]);
    screen.rotate(-Math.max(-12, Math.min(12, walker.sway * 0.6)) * Math.PI / 180);
    screen.translate(-grab[0], -grab[1]);
    if (walker.left) { screen.translate(width, 0); screen.scale(-1, 1); }
    screen.drawImage(getPetSheet(walker.pet), column * park_cell_width, 0, park_cell_width, park_cell_height, 0, 0, width, height);
    screen.restore();
    if (walker.held_frames < 40 || walker.held_frames % 90 < 20) {
        var mark = getSprite("startle", 0, 2);
        screen.drawImage(mark, walker.hold_at[0] + (walker.left ? -60 : 32), walker.hold_at[1] - 8);
    }
}


function fitPetCard(lines) {
    // The likes take the bottom of the card. Long lines (a long breed, an English sentence) make
    // the photo smaller; if even that is not enough, the "founding friend" line steps aside.
    var room = like_button.y - 62 - (park_side.y + 236);
    function height(rows) {
        var total = 0;
        rows.forEach(function (row) { total += splitTextLines(row[0], 2, park_side.w - 20).length * 28 + 12; });
        return total;
    }
    if (height(lines) - room > like_photo_shrink) lines = [lines[0], lines[2]];
    return [Math.min(like_photo_shrink, Math.max(0, height(lines) - room)), lines];
}

function drawParkPetSide(walker) {
    var pet = walker.pet;
    drawText(getPetName(pet), 3, [park_side.centerx() - 16, park_side.y + 32]);
    var lines = [[tr("breed_line", {breed: getBreedName(pet)}), INK],
                 [tr(PETS[pet].founder ? "founder" : "submitted"), INK],
                 [tr("doing_line", {doing: describeParkAction(walker)}), DARK_RED]];
    var fitted = fitPetCard(lines), shrink = fitted[0];
    lines = fitted[1];
    var frame = new Rect(park_side.x + 38, park_side.y + 62, park_side.w - 76, 140 - shrink);
    drawPixelPanel(frame, SAND, INK, 0);
    blitCentered(getFittedPortrait(pet, 120 - shrink, frame.w - 16), frame.centerx(), frame.centery());
    var y = park_side.y + 236 - shrink;
    lines.forEach(function (line) {
        // Long lines wrap onto the next row, and everything below moves down to make room.
        y += drawWrappedText(line[0], [park_side.centerx(), y], park_side.w - 20, line[1]) * 28 + 12;
    });
    drawLikeButton(pet);
    if (!HOODIE_ENABLED || getParkKind(pet) === "human") return;  // Switched off, and cut for four legs anyway.
    var wearing = !!hoodie_pets[PETS[pet].id];
    var hovered = hoodie_button.contains(mouseX, mouseY);
    drawPixelPanel(hoodie_button, hovered ? SUN : (wearing ? CREAM : [255, 226, 120]), INK, 3);
    drawFittedText(tr(wearing ? "hoodie_off" : "hoodie_on"), hoodie_button.center(), hoodie_button.w - 16);
}

function getShopFurniture() {
    // Everything in this room the shop sells; the free feeding board and bowls are not for sale.
    return getRoomFurniture().filter(function (item) { return !item.free; });
}

function getShopPage() {
    // The shop shows a few items at a time; the arrows at the bottom turn the page.
    return getShopFurniture().slice(park_shop_page * park_shop_per_page, (park_shop_page + 1) * park_shop_per_page);
}

function drawParkShop() {
    drawText(tr("shop"), 3, [park_side.centerx() - 20, park_side.y + 30]);  // Clear of the close button.
    [[park_choice_previous, "<"], [park_choice_next, ">"]].forEach(function (pair) {
        drawPixelPanel(pair[0], pair[0].contains(mouseX, mouseY) ? SUN : CREAM, INK, 3);
        drawText(pair[1], 2, pair[0].center());
    });
    var pages = Math.ceil(getShopFurniture().length / park_shop_per_page);
    drawText((park_shop_page + 1) + "/" + pages, 2, [park_side.centerx(), park_choice_next.centery()], FOREST);
    getShopPage().forEach(function (item, index) {
        var row = getShopRow(index);
        var owned = owned_furniture[item.id];
        var hovered = row.contains(mouseX, mouseY);
        // Things you cannot afford yet are faded, so the ones you can buy stand out.
        var short = !owned && coins < item.price;
        var fill = short ? (hovered ? SAND : [226, 210, 180]) : (hovered ? SUN : CREAM);
        drawPixelPanel(row, fill, INK, 0);
        if (short) screen.globalAlpha = .45;
        blitCentered(getFurnitureIcon(item.id), row.x + 30, row.centery());
        screen.globalAlpha = 1;
        // Between the picture (up to x + 54) and "Move" or the price (from x + 152).
        drawPetName(getItemName(item), [row.x + 100, row.centery()], 88, INK, 2);
        if (owned) {
            drawFittedText(tr("owned_tag"), [row.right() - 34, row.centery()], 56, FOREST);
        } else {
            if (short) screen.globalAlpha = .45;
            blitCentered(getSprite("coin", 0, 2), row.right() - 56, row.centery());
            screen.globalAlpha = 1;
            drawText(String(item.price), 2, [row.right() - 26, row.centery()], short ? [150, 122, 92] : DARK_RED);
        }
    });
}

function drawParkChoices() {
    drawFittedText(tr("choose_pets"), [park_side.centerx() - 20, park_side.y + 30], 170, INK, 3);
    var shown = getShownPets();
    drawFittedText(tr(park_room === 0 ? "in_room" : "in_garden", {count: shown.length, most: park_most_pets}),
                   [park_side.centerx(), park_side.y + 62], park_side.w - 20, FOREST);
    var elsewhere = garden_owned ? getShownPets(1 - park_room) : [];
    var choices = getParkChoices();
    var start = park_choice_page * park_choices_per_page;
    choices.slice(start, start + park_choices_per_page).forEach(function (pet, index) {
        var card = getChoiceCard(index);
        var chosen = shown.indexOf(pet) >= 0;
        drawPixelPanel(card, chosen ? SUN : (card.contains(mouseX, mouseY) ? SAND : CREAM), INK, 0);
        blitCentered(getFittedPortrait(pet, 48, 60), card.centerx(), card.y + 30);
        drawPetName(getPetName(pet), [card.centerx(), card.bottom() - 16], card.w - 8, INK, 2);
        if (elsewhere.indexOf(pet) >= 0) {
            drawFittedText(tr(park_room === 0 ? "tag_garden" : "tag_living"), [card.x + 30, card.y + 10], 56, FOREST, 1);
        }
        if (chosen) {
            var tick = new Rect(card.right() - 24, card.y + 4, 20, 20);
            drawPixelPanel(tick, LEAF, INK, 0);
            screen.strokeStyle = css(CREAM, 255);  // A tick mark.
            screen.lineWidth = 3;
            screen.beginPath();
            screen.moveTo(tick.x + 5, tick.y + 10);
            screen.lineTo(tick.x + 9, tick.y + 14);
            screen.lineTo(tick.x + 15, tick.y + 6);
            screen.stroke();
        }
    });
    if (choices.length > park_choices_per_page) {
        [[park_choice_previous, "<"], [park_choice_next, ">"]].forEach(function (pair) {
            drawPixelPanel(pair[0], pair[0].contains(mouseX, mouseY) ? SUN : CREAM, INK, 3);
            drawText(pair[1], 2, pair[0].center());
        });
    }
}

function getFeedLabel(item) {
    // The bag is free once a day for each bowl; treats show their price.
    if (!item.bowls) return null;
    var bowls = getFoodBowls();
    return bowls.length && bowls.every(isBowlFull) ? tr("feed_done_today") : tr("feed_free");
}

function drawParkFeed() {
    drawText(tr("feed_title"), 3, [park_side.centerx() - 20, park_side.y + 30]);
    FEED_ITEMS.forEach(function (item, index) {
        var row = getShopRow(index);
        drawPixelPanel(row, row.contains(mouseX, mouseY) ? SUN : CREAM, INK, 0);
        blitCentered(getFurnitureIcon(item.icon), row.x + 30, row.centery());
        drawPetName(getItemName(item), [row.x + 100, row.centery()], 88, INK, 2);
        var label = getFeedLabel(item);
        if (label !== null) {
            drawFittedText(label, [row.right() - 34, row.centery()], 56, FOREST);
        } else {
            blitCentered(getSprite("coin", 0, 2), row.right() - 56, row.centery());
            drawText(String(item.price), 2, [row.right() - 26, row.centery()], DARK_RED);
        }
    });
    var tipY = getShopRow(FEED_ITEMS.length).y + 20;
    ["feed_tip", "feed_tip_daily"].forEach(function (key, number) {
        drawFittedText(tr(key), [park_side.centerx(), tipY + number * 34], park_side.w - 24, FOREST, 2);
    });
}

function drawFeedFood(id, x, y, angle) {
    var item = FEED_BY_ID[id];
    var rows = SPRITES[item.icon][0];
    var picture = getSprite(item.icon, 0, Math.max(2, Math.floor(40 / rows[0].length)));
    screen.save();
    screen.translate(Math.round(x), Math.round(y));
    if (angle) screen.rotate(-angle * Math.PI / 180);  // Like pygame: a positive angle turns left.
    screen.drawImage(picture, -Math.round(picture.width / 2), -Math.round(picture.height / 2));
    screen.restore();
}

function drawPour() {
    // The bag tips over the bowl, and kibble rattles down into it.
    var bowl = getFurnitureRect(FURNITURE_BY_ID[park_pour.bowl]);
    var frame = park_pour.frame, tilt = Math.min(1, frame / 12);
    drawFeedFood("food_bag", bowl.centerx() + 14, bowl.y - 44, 130 * tilt);
    if (tilt < 1) return;
    var color = SPRITE_COLORS.t;
    for (var number = 0; number < 4; number++) {
        var step = (frame * 3 + number * 9) % 36;
        var bitX = snap(bowl.centerx() - 8 + number % 2 * 8 - Math.floor(step / 8), 2);
        var bitY = snap(bowl.y - 30 + step, 2);
        fillRect(INK, bitX - 1, bitY - 1, 6, 6);
        fillRect(color, bitX, bitY, 4, 4);
    }
}

function drawParkSide() {
    if (park_panel === null) return;
    drawPixelPanel(park_side);
    if (park_panel === "shop") drawParkShop();
    else if (park_panel === "pets") drawParkChoices();
    else if (park_panel === "feed") drawParkFeed();
    else drawParkPetSide(park_selected);
    drawPixelPanel(park_close_button, park_close_button.contains(mouseX, mouseY) ? SUN : CREAM, INK, 3);
    drawText("×", 2, park_close_button.center());
}

function isSwiping() { return ambient_frames % 26 >= 16; }

function getFurnitureFrame(item) {
    var motion = item.motion;
    if (item.id === "ball") return park_ball_roll !== null ? Math.floor(ambient_frames / 5) % 2 : 0;
    if (motion === "batted") {
        var cat = park_pets.filter(function (walker) { return walker.toy === item.id && walker.action === "bat"; })[0];
        if (!cat) return 0;  // Nobody is playing, so it hangs still.
        if (isSwiping()) return cat.left ? 3 : 2;  // Knocked away from the cat.
        return Math.floor(ambient_frames / 45) % 2;  // Swaying a little between swipes.
    }
    if (motion === "ripple") return Math.floor(ambient_frames / 30) % 2;
    if (motion === "fire") return Math.floor(ambient_frames / 8) % S.FIRE_FRAMES;
    if (motion === "fan") return Math.floor(ambient_frames / 4) % 3;
    if (motion === "swing" || motion === "sway") {
        // Back and forth while someone is on it; still when it is empty.
        return getRiders(item).length ? Math.floor(ambient_frames / (motion === "swing" ? 14 : 24)) % 4 : 0;
    }
    if (motion === "seesaw") {
        var ends = {};
        getRiders(item).forEach(function (walker) { ends[getSeatNumber(walker)] = true; });
        if (ends[0] && ends[1]) return 1 + Math.floor(ambient_frames / park_seesaw_beat) % 2;  // Up and down with a friend.
        return ends[0] ? 1 : ends[1] ? 2 : 0;  // One pet alone sits on the low end.
    }
    if (item.bowl && !item.drink) {
        // Empty until it is filled today; the kibble shows once most of the bag is poured in.
        var pouring = park_pour !== null && park_pour.bowl === item.id && park_pour.frame > Math.floor(park_pour_frames * 2 / 3);
        return isBowlFull(item) || pouring ? 0 : 1;
    }
    return 0;
}

function drawRoomArrow() {
    // A big arrow at the side of the room: out to the garden (with its price until it is bought) or back in.
    var arrow = getRoomArrow(), hovered = arrow.contains(mouseX, mouseY);
    var nudge = Math.floor(ambient_frames / 20) % 2 * 4 * (park_room === 0 ? 1 : -1);
    var shown = arrow.move(nudge, hovered ? -2 : 0);
    drawPixelPanel(shown, hovered || (garden_confirm && park_room === 0) ? SUN : CREAM, INK, 4);
    var pointing = park_room === 0 ? 1 : -1, middleX = shown.centerx(), middleY = shown.y + 26;
    screen.beginPath();
    screen.moveTo(middleX - 10 * pointing, middleY - 14);
    screen.lineTo(middleX + 12 * pointing, middleY);
    screen.lineTo(middleX - 10 * pointing, middleY + 14);
    screen.closePath();
    screen.fillStyle = css(park_room === 0 ? LEAF : FOREST, 255);
    screen.fill();
    screen.strokeStyle = css(INK, 255);
    screen.lineWidth = 3;
    screen.stroke();
    drawFittedText(tr(park_room === 0 ? "to_garden" : "to_living"), [shown.centerx(), shown.bottom() - 16], shown.w - 6, INK, 1);
    if (park_room === 0 && !garden_owned) {
        // The price under the arrow until the garden is bought.
        var price = new Rect(shown.centerx() - 14 - 42, shown.bottom() + 6, 84, 30);
        drawPixelPanel(price, CREAM, INK, 0);
        blitCentered(getSprite("coin", 0, 2), price.x + 14, price.centery());
        drawText(String(garden_price), 2, [price.centerx() + 10, price.centery()], DARK_RED);
    }
}

function drawPark() {
    if (park_room === 0) drawScene(parkRoom, "park/room");
    else drawScene(gardenPicture, "park/garden");
    // Furniture and pets from the back of the room to the front; flat rugs first, then the ghosts of
    // furniture not bought yet, so they never cover a pet or a real piece.
    var layers = [], lit = getLitGhost();
    getGhosts().forEach(function (item, number) {
        layers.push({depth: -0.5, kind: number, ghost: item.id, rect: getFurnitureRect(item)});
    });
    getPlacedFurniture().forEach(function (item) {
        if (item.id === park_carrying) return;
        var rect = getFurnitureRect(item);
        var frame = getFurnitureFrame(item);
        layers.push({depth: getFurnitureDepth(item), kind: 0, sprite: item.id, frame: frame, rect: rect});
    });
    park_pets.forEach(function (walker) {
        if (walker !== park_held) layers.push({depth: getParkPetDepth(walker), kind: 1, walker: walker});
    });
    layers.sort(function (a, b) { return a.depth - b.depth || a.kind - b.kind; });
    layers.forEach(function (layer) {
        if (layer.ghost) screen.drawImage(getGhostSprite(layer.ghost, !!lit && lit.id === layer.ghost), layer.rect.x, layer.rect.y);
        else if (layer.kind === 1) drawParkPet(layer.walker);
        else screen.drawImage(getSprite(layer.sprite, layer.frame, park_scale), layer.rect.x, layer.rect.y);
    });
    // The dangling feather (or chime) stays in front of the swiping paw instead of disappearing behind the cat's head.
    getPlacedFurniture().forEach(function (item) {
        if (!item.tip || item.id === park_carrying || !park_pets.some(function (walker) {
            return walker.toy === item.id && walker.action === "bat";
        })) return;
        var tipRect = getFurnitureRect(item), area = item.tip.map(function (n) { return n * park_scale; });
        var tip = getSprite(item.id, getFurnitureFrame(item), park_scale);
        screen.drawImage(tip, area[0], area[1], area[2], area[3], tipRect.x + area[0], tipRect.y + area[1], area[2], area[3]);
    });
    if (park_carrying !== null) {
        // Held furniture floats a little above its shadow.
        var held = getFurnitureRect(FURNITURE_BY_ID[park_carrying]);
        screen.fillStyle = css(INK, 70);
        screen.fillRect(held.x, held.bottom() - 6, held.w, 8);
        screen.drawImage(getSprite(park_carrying, 0, park_scale), held.x, held.y - 12);
    }
    if (park_pour !== null) drawPour();
    drawBubbles();
    if (lit) drawGhostPrice(lit);
    if (park_held !== null) drawHeldPet(park_held);
    drawRoomArrow();
    var ribbon = new Rect(236, 16, 328, 62);
    drawPixelPanel(ribbon, LEAF);
    drawFittedText(tr(park_room === 0 ? "park" : "garden"), ribbon.center(), ribbon.w - 20, CREAM, 3);
    [[park_back_button, tr(isTouchScreen ? "back_touch" : "back_esc"), null], [park_shop_button, tr("shop"), "shop"],
     [park_pets_button, tr("pets_button"), "pets"], [park_feed_button, tr("feed_button"), "feed"]].forEach(function (row) {
        var button = row[0];
        var hovered = button.contains(mouseX, mouseY) || (row[2] !== null && park_panel === row[2]);
        var shown = button.move(0, hovered ? -2 : 0);
        drawPixelPanel(shown, hovered ? SUN : CREAM, INK, 4);
        drawFittedText(row[1], shown.center(), button.w - 12);
        if (row[2] === "feed" && getFoodBowls().some(function (bowl) { return !isBowlFull(bowl); })) {
            // A red dot while a bowl here is still empty today.
            var dotX = shown.x - 8, dotY = shown.y - 10 - Math.floor(ambient_frames / 20) % 2 * 2;
            fillRect(INK, dotX, dotY, 22, 22);
            fillRect(DARK_RED, dotX + 3, dotY + 3, 16, 16);
            fillRect(CREAM, dotX + 6, dotY + 6, 4, 4);
        }
    });
    drawCoinCounter();
    if (layout_mode) {
        var layoutHovered = park_layout_button.contains(mouseX, mouseY);
        drawPixelPanel(park_layout_button.move(0, layoutHovered ? -2 : 0), layoutHovered ? SUN : LEAF, INK, 4);
        drawFittedText(language === "zh" ? "复制布局" : "Copy layout", park_layout_button.move(0, layoutHovered ? -2 : 0).center(),
                       park_layout_button.w - 12, layoutHovered ? INK : CREAM);
    }
    if (park_carrying !== null && !layout_mode) {
        var hoveredBin = park_trashcan.contains(mouseX, mouseY);
        drawPixelPanel(park_trashcan, hoveredBin ? SUN : CREAM, INK, 4);
        var bx = park_trashcan.centerx(), by = park_trashcan.y + 10;
        fillRect(FOREST, bx - 10, by, 20, 4);
        fillRect(INK, bx - 22, by + 6, 44, 5);
        fillRect(FOREST, bx - 18, by + 14, 36, 30);
        [-8, 4].forEach(function (dx) { fillRect(CREAM, bx + dx, by + 19, 4, 20); });
        drawFittedText(tr("storage_bin"), [bx, park_trashcan.bottom() - 14], 78, FOREST);
    }
    if (park_feeding !== null) drawFeedFood(park_feeding, mouseX, mouseY, 0);
    var line;
    if (park_feeding !== null) line = tr(FEED_BY_ID[park_feeding].bowls ? "feed_drag_hint" : "treat_drag_hint");
    else if (park_held !== null) line = tr("pet_drag_hint");
    else if (park_carrying !== null) line = tr("drag_hint");
    else if (park_message !== null) line = park_message[0];
    else if (!getShopFurniture().some(function (item) { return owned_furniture[item.id]; })) {
        line = tr(park_room === 0 ? "park_hint_empty" : "garden_hint_empty");
    }
    else if (layout_mode) line = language === "zh" ? "摆家具模式：拖动摆放，两个房间都摆好后点「复制布局」" : "Layout mode: drag pieces, then Copy layout";
    else line = tr(getGhosts().length ? "park_hint_ghosts" : "park_hint");
    drawFittedText(line, [400, 98], 460, park_message || park_carrying !== null || park_held !== null || park_feeding !== null ? SUN : CREAM, 2, INK);
    drawParkSide();
}

// -------------------------
// Footprint quiz: guess whose footprint it is
// -------------------------
var TRACK_ANIMALS = S.TRACK_ANIMALS, TRACK_IDS = S.TRACK_IDS;
var quiz_questions = S.quiz_questions, quiz_choices = S.quiz_choices;
var quiz_coins_per_right = S.quiz_coins_per_right, quiz_perfect_bonus = S.quiz_perfect_bonus;
var quiz_fact_delay = S.quiz_fact_delay, quiz_reveal_frames = S.quiz_reveal_frames;
var quiz_wiggle_frames = S.quiz_wiggle_frames, TRACK_SIZE = S.TRACK_SIZE, QUIZ_CELL = S.QUIZ_CELL;
var trackSheet = null, quizAnimalSheet = null;  // Pictures drawn by the Python game, one animal after another.
var quiz_open = false, quiz = null;
var quiz_button = new Rect(696, 496, 94, 96);
var quiz_back_button = new Rect(14, 14, 150, 48);
var quiz_track_card = new Rect(285, 146, 230, 230);
var quiz_picture_card = new Rect(48, 128, 300, 300);
var quiz_next_button = new Rect(412, 470, 316, 60);
var quiz_again_button = new Rect(150, 486, 240, 60);
var quiz_leave_button = new Rect(410, 486, 240, 60);

function getQuizChoiceButton(index) { return new Rect(52 + index * 241, 414, 214, 76); }

function getTrackAnimal(animal) { return TRACK_ANIMALS[TRACK_IDS.indexOf(animal)]; }
function getTrackName(animal) { return getTrackAnimal(animal)[language === "zh" ? "name" : "name_en"]; }
function getTrackFact(animal) { return getTrackAnimal(animal)[language === "zh" ? "fact" : "fact_en"]; }

function shuffle(items) {
    for (var i = items.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1)), kept = items[i];
        items[i] = items[j];
        items[j] = kept;
    }
    return items;
}

function makeQuizQuestions() {
    // Five different animals; each comes with two wrong answers, mixed in at random places.
    return sample(TRACK_IDS, quiz_questions).map(function (answer) {
        var others = sample(TRACK_IDS.filter(function (animal) { return animal !== answer; }), quiz_choices - 1);
        return {answer: answer, choices: shuffle(others.concat([answer])), picked: null};
    });
}

function startQuiz() {
    quiz = {questions: makeQuizQuestions(), number: 0, frames: 0, done: false, earned: 0};
}

function openQuiz() {
    quiz_open = true;
    startQuiz();
    track("quiz_open", {coins: coins});
}

function closeQuiz() { quiz_open = false; }

function getQuizQuestion() { return quiz.questions[Math.min(quiz.number, quiz_questions - 1)]; }

function countQuizRight() {
    return quiz.questions.filter(function (question) { return question.picked === question.answer; }).length;
}

function pickQuizAnswer(index) {
    var question = getQuizQuestion();
    if (quiz.done || question.picked !== null || index < 0 || index >= question.choices.length) return false;
    question.picked = question.choices[index];
    quiz.frames = 0;
    track("quiz_answer", {animal: question.answer, right: question.picked === question.answer, number: quiz.number + 1});
    return true;
}

function getQuizCoins(right) {
    return right * quiz_coins_per_right + (right === quiz_questions ? quiz_perfect_bonus : 0);
}

function nextQuizQuestion() {
    if (quiz.done || getQuizQuestion().picked === null) return false;
    quiz.number += 1;
    quiz.frames = 0;
    if (quiz.number >= quiz_questions) {
        // The end: coins for every right answer, saved straight away.
        var right = countQuizRight();
        quiz.done = true;
        quiz.earned = getQuizCoins(right);
        coins += quiz.earned;
        saveProgress();
        track("quiz_finish", {right: right, coins_earned: quiz.earned, coins: coins});
    }
    return true;
}

function updateQuiz() {
    if (quiz === null) return;
    quiz.frames += 1;
    if (!quiz.done && getQuizQuestion().picked !== null && quiz.frames >= quiz_reveal_frames) nextQuizQuestion();
}

function handleQuiz(event) {
    var asking = !quiz.done && getQuizQuestion().picked === null;
    if (event.type === "key") {
        var number = numberKey(event);
        if (event.key === "Escape") closeQuiz();
        else if (asking && number >= 0 && number < quiz_choices) pickQuizAnswer(number);
        else if (event.key === " " || event.key === "Enter") {
            if (quiz.done) startQuiz();
            else nextQuizQuestion();
        } else if (event.key === "l") switchLanguage();
        return true;
    }
    if (event.type === "click") {
        var x = event.x, y = event.y;
        if (quiz_back_button.contains(x, y) || (quiz.done && quiz_leave_button.contains(x, y))) closeQuiz();
        else if (quiz.done) {
            if (quiz_again_button.contains(x, y)) startQuiz();
        } else if (asking) {
            for (var i = 0; i < quiz_choices; i++) {
                if (getQuizChoiceButton(i).contains(x, y)) pickQuizAnswer(i);
            }
        } else nextQuizQuestion();  // A tap anywhere moves on.
        return true;
    }
    return true;
}

function drawTrack(animal, x, y, scale) {
    var index = TRACK_IDS.indexOf(animal);
    screen.drawImage(trackSheet, index * TRACK_SIZE, 0, TRACK_SIZE, TRACK_SIZE, x, y, TRACK_SIZE * scale, TRACK_SIZE * scale);
}

function drawQuizButton() {
    var hovered = quiz_button.contains(mouseX, mouseY);
    var button = quiz_button.move(0, hovered ? -3 : 0);
    drawPixelPanel(button, hovered ? SUN : CREAM, INK, 4);
    drawTrack("dog", button.centerx() - Math.floor(TRACK_SIZE / 2), button.y + 8, 1);
    drawFittedText(tr("quiz_button"), [button.centerx(), button.bottom() - 20], button.w - 8);
}

function drawQuizProgress() {
    // One square per question: green for right, red for wrong, empty for still to come.
    quiz.questions.forEach(function (question, number) {
        var x = 318 + number * 34, fill = CREAM;
        if (question.picked !== null) fill = question.picked === question.answer ? LEAF : RED;
        fillRect(INK, x, 548, 26, 26);
        fillRect(fill, x + 3, 551, 20, 20);
    });
}

function drawQuizAnimal(animal, centerX, centerY, scale, frames) {
    var frame = Math.floor(frames / quiz_wiggle_frames) % 2, index = TRACK_IDS.indexOf(animal), size = QUIZ_CELL * scale;
    screen.drawImage(quizAnimalSheet, frame * QUIZ_CELL, index * QUIZ_CELL, QUIZ_CELL, QUIZ_CELL,
                     centerX - Math.floor(size / 2), centerY - Math.floor(size / 2), size, size);
}

function drawQuizButtonPanel(rect, fill, label, color) {
    var hovered = rect.contains(mouseX, mouseY);
    var shown = rect.move(0, hovered ? -3 : 0);
    drawPixelPanel(shown, hovered ? SUN : fill, INK, 4);
    drawFittedText(label, shown.center(), shown.w - 16, hovered ? INK : color, 3);
}

function drawQuiz() {
    drawOverlay(90);
    drawPixelPanel(new Rect(20, 92, 760, 494));
    var ribbon = new Rect(236, 16, 328, 62);
    drawPixelPanel(ribbon, LEAF);
    drawFittedText(tr("quiz_title"), ribbon.center(), ribbon.w - 20, CREAM, 3);
    var hovered = quiz_back_button.contains(mouseX, mouseY);
    var back = quiz_back_button.move(0, hovered ? -2 : 0);
    drawPixelPanel(back, hovered ? SUN : CREAM, INK, 4);
    drawFittedText(tr(isTouchScreen ? "back_touch" : "back_esc"), back.center(), back.w - 12);
    drawCoinCounter();
    if (quiz.done) {
        drawQuizResults();
        return;
    }
    var question = getQuizQuestion();
    drawQuizProgress();
    if (question.picked === null) drawQuizQuestion(question);
    else drawQuizAnswer(question);
}

function drawQuizQuestion(question) {
    drawFittedText(tr("quiz_ask", {n: quiz.number + 1, total: quiz_questions}), [400, 122], 700, INK, 3);
    var card = quiz_track_card;
    fillRect(INK, card.x, card.y, card.w, card.h);
    fillRect(SAND, card.x + 4, card.y + 4, card.w - 8, card.h - 8);
    drawTrack(question.answer, card.centerx() - TRACK_SIZE * 5 / 2, card.centery() - TRACK_SIZE * 5 / 2, 5);
    question.choices.forEach(function (animal, index) {
        drawQuizButtonPanel(getQuizChoiceButton(index), CREAM, (index + 1) + "  " + getTrackName(animal), INK);
    });
    drawFittedText(tr(isTouchScreen ? "quiz_keys_touch" : "quiz_keys"), [400, 516], 700, FOREST);
}

function drawQuizAnswer(question) {
    var answer = question.answer, frames = quiz.frames, right = question.picked === answer;
    var card = quiz_picture_card;
    fillRect(INK, card.x, card.y, card.w, card.h);
    fillRect([196, 228, 246], card.x + 4, card.y + 4, card.w - 8, card.h - 8);
    fillRect([150, 200, 110], card.x + 4, card.y + 214, 292, 82);
    // The picture pops in with a little bounce, then the foot keeps wiggling.
    var bounce = Math.round(Math.abs(Math.sin(Math.min(frames, 24) / 24 * Math.PI)) * -16);
    drawQuizAnimal(answer, card.centerx(), card.centery() + 6 + bounce, 8, frames);
    var banner = new Rect(400, 124, 340, 60);
    drawPixelPanel(banner, right ? LEAF : RED, INK, 4);
    drawFittedText(tr(right ? "quiz_right" : "quiz_wrong"), banner.center(), banner.w - 16, CREAM, 3);
    drawFittedText(tr("quiz_it_was", {name: getTrackName(answer)}), [570, 216], 340, INK, 3);
    if (frames >= quiz_fact_delay) {
        var slide = Math.max(0, 30 - (frames - quiz_fact_delay) * 3);
        var box = new Rect(392 + slide, 250, 356, 204);
        drawPixelPanel(box, SAND, INK, 4);
        drawFittedText(tr("did_you_know"), [box.centerx(), box.y + 26], box.w - 20, DARK_RED, 3);
        drawWrappedText(getTrackFact(answer), [box.centerx(), box.y + 66], box.w - 48, INK,
                        language === "en" ? 2 : 3, language === "en" ? 30 : 38);
    }
    var last = quiz.number === quiz_questions - 1, next = quiz_next_button;
    fillRect(SHADOW.slice(0, 3), next.x, next.bottom() + 6, next.w, 6);
    var left = 1 - Math.min(frames, quiz_reveal_frames) / quiz_reveal_frames;
    fillRect(SUN, next.x, next.bottom() + 6, Math.round(next.w * left), 6);
    drawPixelPanel(next, LEAF, INK, 4);
    var label = (last ? "quiz_results" : "quiz_next") + (isTouchScreen ? "_touch" : "");
    drawFittedText(tr(label), next.center(), next.w - 16, CREAM, 3);
}

function drawQuizResults() {
    var right = countQuizRight();
    drawFittedText(tr("quiz_score", {right: right, total: quiz_questions}), [400, 140], 700, INK, 4);
    var line = right === quiz_questions ? tr("quiz_perfect", {n: quiz.earned}) : tr("quiz_coins", {n: quiz.earned});
    drawFittedText(line, [400, 196], 700, DARK_RED, 3);
    // Every animal from this game waves goodbye; the ones you got right stand on green.
    quiz.questions.forEach(function (question, number) {
        var x = 112 + number * 144, y = 330;
        fillRect(INK, x - 62, y - 62, 124, 124);
        fillRect(question.picked === question.answer ? [214, 238, 196] : [246, 214, 206], x - 59, y - 59, 118, 118);
        drawQuizAnimal(question.answer, x, y, 4, quiz.frames + number * 7);
        drawFittedText(getTrackName(question.answer), [x, y + 84], 130);
    });
    drawQuizButtonPanel(quiz_again_button, LEAF, tr("quiz_again"), CREAM);
    drawQuizButtonPanel(quiz_leave_button, CREAM, tr(isTouchScreen ? "back_touch" : "back_esc"), INK);
}

function canBuyFurniture() {
    // True when the coins already buy a piece the player does not have.
    return FURNITURE.some(function (item) {
        return !owned_furniture[item.id] && !item.free && coins >= item.price && ((item.room || 0) === 0 || garden_owned);
    });
}

function getParkWindowFound(results) {
    // On the results page a friend found this flight stands first in the window.
    if (!results) return [];
    return newly_found_dogs.filter(function (pet) { return unlocked_pets[pet] && getParkKind(pet) !== "human"; });
}

function getParkInvite(results) {
    // What the pets in the window say: news first, then a plain invitation.
    var found = getParkWindowFound(results);
    if (found.length) return tr("park_invite_found", {name: getPetName(found[0])});
    if (!park_visited) return tr("park_invite_new");
    if (canBuyFurniture()) return tr("park_invite_shop");
    return tr("park_invite");
}

function getParkWindowParts(results) {
    // The window's inside, its gold "go to the park" plate, and the speech bubble's words.
    var inside = (results ? results_park_button : park_button).inflate(-8, -8);
    var go = new Rect(inside.right() - 196, inside.y + 14, 184, 48);
    return {inside: inside, go: go, words: renderGameText(getParkInvite(results), 2, INK, null)};
}

function getParkWindowPets(results) {
    // The pets living in the park's room stand in a row after the house, as many as fit
    // before the speech bubble.
    var parts = getParkWindowParts(results);
    var room = parts.go.x - 16 - (parts.words.width + 30) - (parts.inside.x + park_window_pets_left);
    var found = getParkWindowFound(results);
    var shown = [], order = found.concat(getShownPets(0).filter(function (pet) { return found.indexOf(pet) < 0; }));
    for (var index = 0; index < order.length; index++) {
        var pet = order[index];
        var width = PARK_PET_INFO[pet].box[2];
        if (width > room) break;
        shown.push(pet);
        room -= width + park_window_gap;
    }
    return shown;
}

function drawSpeechBubble(words, tipX, tipY) {
    // A white bubble to the right of the tip, its stepped tail pointing left at it.
    var bubble = new Rect(tipX + 10, 0, words.width + 20, words.height + 14);
    bubble.y = tipY - Math.floor(bubble.h / 2);
    drawPixelPanel(bubble, [255, 255, 255], INK, 3);
    [6, 5, 4, 3, 2, 1, 0].forEach(function (half, step) {
        var x = bubble.x + 2 - 2 * step;
        fillRect(INK, x, tipY - half - 2, 2, half * 2 + 4);
        fillRect([255, 255, 255], x, tipY - half, 2, half * 2);
    });
    screen.drawImage(words, bubble.centerx() - Math.floor(words.width / 2), bubble.centery() - Math.floor(words.height / 2));
}

function getResultsParkAt(x, y) {
    // The park window under the results, once they are up (not during the crash itself).
    return game_over && link_page_pet === null && !catch_open && results_park_button.contains(x - RESULTS_OFFSET_X, y);
}

function drawParkButton(results) {
    // A little window into the park: sky, grass, the dog house and your pets inviting you in.
    var button = results ? results_park_button : park_button;
    var hovered = !isTouchScreen && button.contains(mouseX, mouseY);
    var parts = getParkWindowParts(results), inside = parts.inside;
    drawPixelPanel(button, CREAM, INK, 4);
    fillRect(PARK_WINDOW_SKY, inside.x, inside.y, inside.w, inside.h);
    var ground = inside.bottom() - 26;
    fillRect(PARK_WINDOW_GRASS, inside.x, ground, inside.w, 26);
    fillRect(PARK_WINDOW_GRASS_DARK, inside.x, ground, inside.w, 3);
    for (var x = inside.x + 6; x < inside.right() - 6; x += 22) {  // Little tufts of grass.
        fillRect(PARK_WINDOW_GRASS_DARK, x, ground - 4, 2, 4);
    }
    var house = getSprite("house", 0, 3);
    screen.drawImage(house, inside.x + 40 - Math.floor(house.width / 2), inside.bottom() - 10 - house.height);

    var left = inside.x + park_window_pets_left;
    var step = Math.floor(ambient_frames / 20) % 2;  // Every pet swaps between two frames of its pose.
    getParkWindowPets(results).forEach(function (pet, index) {
        var pose = PARK_WINDOW_POSES[index % PARK_WINDOW_POSES.length] + step;
        var box = PARK_PET_INFO[pet].box;
        var column = ANIMAL_POSES.indexOf(pose);
        screen.drawImage(getPetSheet(pet), column * park_cell_width + box[0], box[1], box[2], box[3],
                         left, inside.bottom() - 8 - box[3], box[2], box[3]);
        left += box[2] + park_window_gap;
    });
    drawSpeechBubble(parts.words, left, inside.y + 28);

    // The gold plate bobs gently so the eye finds it; under the pointer it lifts.
    var go = parts.go.move(0, hovered ? -3 : -2 * (Math.floor(ambient_frames / S.park_plate_bob_frames) % 2));
    drawPixelPanel(go, SUN, INK, 4);
    drawFittedText(tr("park_enter"), go.center(), go.w - 16, INK, 3);
    if (!park_visited) {
        var tag = new Rect(go.x - 12, go.y - 14, 52, 26);
        drawPixelPanel(tag, RED, INK, 2);
        drawText("NEW", 1, tag.center(), CREAM);
    }
}

var language_button = new Rect(14, 18, 128, 44);

function drawLanguageButton() {
    // Shows the other language, so the player knows what a click will switch to.
    var hovered = language_button.contains(mouseX, mouseY);
    var button = language_button;
    drawPixelPanel(button, hovered ? SUN : CREAM, INK, 3);
    drawText(tr("switch_language"), 2, button.center(), INK);
}

function switchLanguage() {
    language = language === "zh" ? "en" : "zh";
    saveProgress();
    track("language_switch", {language: language});
    showPageLanguage();
}

function showPageLanguage() {
    // The page around the game follows too: its tab title and the words of the language attribute.
    document.title = tr("title");
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
}

// -------------------------
// Snack Catch: slide to move your pet and catch the falling food, but not the food
// that is bad for cats and dogs.
// -------------------------
var QUIZ_ENABLED = S.QUIZ_ENABLED;  // The footprint quiz is switched off for now; its code is kept for later.
var CATCH_FOODS = S.CATCH_FOODS, CATCH_GOOD = S.CATCH_GOOD, CATCH_BAD = S.CATCH_BAD;
var catchBackgrounds = {};
var CATCH_BACKGROUNDS = S.CATCH_BACKGROUNDS;
var catch_hearts = S.catch_hearts, catch_frames = S.catch_frames, catch_countdown = S.catch_countdown;
var catch_points_per_food = S.catch_points_per_food, catch_points_per_coin = S.catch_points_per_coin;
var catch_spawn_lanes = S.catch_spawn_lanes, catch_spawn_gap = S.catch_spawn_gap;
var catch_fall_speed = S.catch_fall_speed, catch_bad_share = S.catch_bad_share;
var catch_move_speed = S.catch_move_speed, catch_scale = S.catch_scale, catch_ground = S.catch_ground;
var catch_per_page = S.catch_per_page;
var catch_open = false;
var catch_round = null;  // The round: its stage ("choose", "play" or "done"), the pet, the food and the hearts.
var catch_button = new Rect(696, 496, 94, 96);  // Where the footprint button used to be.
var catch_back_button = new Rect(14, 14, 150, 48);
var catch_again_button = new Rect(70, 486, 210, 60);
var catch_change_button = new Rect(295, 486, 210, 60);
var catch_leave_button = new Rect(520, 486, 210, 60);
var catch_previous = new Rect(40, 432, 60, 40);
var catch_next = new Rect(700, 432, 60, 40);
var catch_keys = {};  // Arrow keys being held down right now.
var catch_last_mouse = null;

window.addEventListener("keydown", function (event) { catch_keys[normalKey(event)] = true; });
window.addEventListener("keyup", function (event) { catch_keys[normalKey(event)] = false; });
window.addEventListener("blur", function () { catch_keys = {}; });

function getCatchCard(index) { return new Rect(52 + index % 4 * 178, 148 + Math.floor(index / 4) * 140, 164, 132); }

function getFoodName(food) { return CATCH_FOODS[food][language === "zh" ? "name" : "name_en"]; }

function openCatch() {
    catch_open = true;
    catch_round = {stage: "choose", page: 0, pet: null};
    track("catch_open", {coins: coins});
}

function closeCatch() { catch_open = false; }

function startCatch(pet) {
    // Each new round draws its scene at random, so no order can be learned; it then stays
    // fixed for the whole round.
    var background = CATCH_BACKGROUNDS[Math.floor(Math.random() * CATCH_BACKGROUNDS.length)];
    catch_round = {stage: "play", page: catch_round ? catch_round.page : 0, pet: pet, x: WIDTH / 2,
                   aim: WIDTH / 2, left: false, moving: false, food: [], pops: [], hearts: catch_hearts,
                   caught: 0, frames: -catch_countdown, next_food: 0, happy: 0, hurt: 0, earned: 0, background: background, bad_caught: [], score: 0, bad_credit: randomBetween(.25, .75), lanes: [], last_lane: -1};
    catch_last_mouse = mouseX;
    track("catch_start", {pet: PETS[pet].id});
}

function getCatchProgress() { return Math.max(0, Math.min(1, catch_round.frames / catch_frames)); }

function between(pair, part) { return pair[0] + (pair[1] - pair[0]) * part; }

function randomBetween(low, high) { return low + Math.random() * (high - low); }

function dropFood() {
    var round = catch_round, part = getCatchProgress();
    round.bad_credit += between(catch_bad_share, part);
    var bad = round.bad_credit >= 1 - 1e-9;
    if (bad) round.bad_credit -= 1;
    if (!round.lanes.length) {
        round.lanes = Array.from({length: catch_spawn_lanes}, function (_, i) { return i; });
        for (var i = round.lanes.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var swap = round.lanes[i]; round.lanes[i] = round.lanes[j]; round.lanes[j] = swap;
        }
        if (round.lanes[round.lanes.length - 1] === round.last_lane) {
            var swap = round.lanes[0]; round.lanes[0] = round.lanes[round.lanes.length - 1];
            round.lanes[round.lanes.length - 1] = swap;
        }
    }
    var lane = round.lanes.pop(); round.last_lane = lane;
    var x = 50 + (lane + randomBetween(.15, .85)) * (WIDTH - 100) / catch_spawn_lanes;
    var list = bad ? CATCH_BAD : CATCH_GOOD;
    var food = list[Math.floor(Math.random() * list.length)];
    var speed = between(catch_fall_speed, part) + randomBetween(-.1, .1);
    round.food.push({food: food, x: x, y: -30, speed: speed});
    round.next_food = Math.round(between(catch_spawn_gap, part) * randomBetween(.94, 1.06));
}

function getCatchMouth() {
    // The part of the pet that catches food: the top half of its picture, where its head is.
    var box = PARK_PET_INFO[catch_round.pet].box;
    var cellWidth = park_cell_width * catch_scale;
    var left = catch_round.x - cellWidth / 2 + (box[0] + box[2] * 0.12) * catch_scale;
    var top = catch_ground - (park_ground + 2) * catch_scale + box[1] * catch_scale;
    return new Rect(Math.round(left), Math.round(top), Math.round(box[2] * 0.76 * catch_scale),
                    Math.round(box[3] * 0.55 * catch_scale));
}

function finishCatch() {
    if (!catch_round || catch_round.stage !== "play") return;
    catch_round.stage = "done";
    var survived = catch_round.hearts > 0 && catch_round.frames >= catch_frames;
    catch_round.earned = survived ? Math.floor(catch_round.score / catch_points_per_coin) : 0;
    coins += catch_round.earned;
    saveProgress();
    track("catch_finish", {pet: PETS[catch_round.pet].id, hearts: catch_round.hearts, caught: catch_round.caught,
                           score: catch_round.score, survived: survived, coins_earned: catch_round.earned, coins: coins});
}

function updateCatch() {
    var round = catch_round;
    if (round === null || round.stage !== "play") return;
    round.frames += 1;
    round.happy = Math.max(0, round.happy - 1);
    round.hurt = Math.max(0, round.hurt - 1);
    // The pointer or a finger sliding sideways sets where the pet runs; so do held arrow keys.
    if (mouseX !== catch_last_mouse) {
        round.aim = mouseX;
        catch_last_mouse = mouseX;
    }
    if (!catch_keys.ArrowLeft !== !catch_keys.ArrowRight) round.aim = round.x + (catch_keys.ArrowLeft ? -60 : 60);
    // The pet runs towards the aim, never faster than catch_move_speed.
    var aim = Math.min(Math.max(round.aim, 60), WIDTH - 60);
    var step = Math.max(-catch_move_speed, Math.min(catch_move_speed, (aim - round.x) * 0.3));
    round.moving = Math.abs(step) > 0.8;
    if (round.moving) round.left = step < 0;
    round.x += step;
    round.pops.forEach(function (pop) { pop.frames += 1; });
    round.pops = round.pops.filter(function (pop) { return pop.frames < 50; });
    if (round.frames < 0) return;  // Still counting down.
    round.next_food -= 1;
    if (round.next_food <= 0) dropFood();
    var mouth = getCatchMouth();
    round.food.slice().forEach(function (item) {
        item.y += item.speed;
        if (mouth.contains(item.x, item.y)) {
            round.food.splice(round.food.indexOf(item), 1);
            eatCatchFood(item);
        } else if (item.y > HEIGHT + 30) {
            round.food.splice(round.food.indexOf(item), 1);  // Missed: no harm done.
        }
    });
    if (round.hearts <= 0 || round.frames >= catch_frames) finishCatch();
}

function eatCatchFood(item) {
    var round = catch_round, food = item.food;
    if (CATCH_FOODS[food].good) {
        round.caught += 1;
        round.score += catch_points_per_food;
        round.happy = 24;
        playSound("good_food");
        round.pops.push({text: "+" + catch_points_per_food, color: LEAF, x: item.x, y: item.y, frames: 0});
    } else {
        round.hearts = Math.max(0, round.hearts - 1);
        round.happy = 0;
        round.hurt = 40;
        playSound("bad_food");
        playSound("lose_heart");
        if (round.bad_caught.indexOf(food) < 0) round.bad_caught.push(food);
        round.pops.push({text: tr("catch_bad", {name: getFoodName(food)}), color: RED, x: item.x, y: item.y, frames: 0});
    }
}

function handleCatch(event) {
    var stage = catch_round.stage;
    if (event.type === "key") {
        if (event.key === "Escape") {
            if (stage === "play") catch_round.stage = "choose";
            else closeCatch();
        } else if (stage === "play" && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            catch_round.aim = catch_round.x + (event.key === "ArrowLeft" ? -90 : 90);
        } else if (stage === "done" && (event.key === " " || event.key === "Enter")) {
            startCatch(catch_round.pet);
        } else if (event.key === "l") switchLanguage();
        return true;
    }
    if (event.type === "click") {
        var x = event.x, y = event.y;
        if (stage === "play") {
            catch_round.aim = x;  // A tap also moves the pet there.
            if (catch_back_button.contains(x, y)) catch_round.stage = "choose";
        } else if (catch_back_button.contains(x, y) || (stage === "done" && catch_leave_button.contains(x, y))) {
            closeCatch();
        } else if (stage === "done") {
            if (catch_again_button.contains(x, y)) startCatch(catch_round.pet);
            else if (catch_change_button.contains(x, y)) catch_round.stage = "choose";
        } else {
            var choices = getParkChoices();
            var pages = Math.max(1, Math.ceil(choices.length / catch_per_page));
            if (pages > 1 && catch_previous.contains(x, y)) catch_round.page = pmod(catch_round.page - 1, pages);
            else if (pages > 1 && catch_next.contains(x, y)) catch_round.page = pmod(catch_round.page + 1, pages);
            var page = choices.slice(catch_round.page * catch_per_page, (catch_round.page + 1) * catch_per_page);
            for (var i = 0; i < page.length; i++) {
                if (getCatchCard(i).contains(x, y)) {
                    startCatch(page[i]);
                    break;
                }
            }
        }
        return true;
    }
    return true;
}

function drawCatchPet(pet, pose, left, scale, centerX, bottom, cropped, sick) {
    // The same pixel pet as in the park, drawn bigger. Cropped pictures keep only the part
    // the pet fills, so it sits nicely inside a card.
    var column = ANIMAL_POSES.indexOf(pose);
    var sx = column * park_cell_width, sy = 0, sw = park_cell_width, sh = park_cell_height;
    if (cropped) {
        var box = PARK_PET_INFO[pet].box;
        sx += box[0]; sy = box[1]; sw = box[2]; sh = box[3];
    }
    var width = sw * scale, height = sh * scale;
    var picture = makeCanvas(width, height), pen = picture.getContext("2d");
    pen.imageSmoothingEnabled = false;
    if (left) { pen.translate(width, 0); pen.scale(-1, 1); }
    pen.drawImage(getPetSheet(pet), sx, sy, sw, sh, 0, 0, width, height);
    screen.save();
    screen.imageSmoothingEnabled = false;
    screen.drawImage(picture, Math.round(centerX - width / 2), Math.round(bottom - height));
    screen.restore();
}

function drawCatchButton() {
    var hovered = catch_button.contains(mouseX, mouseY);
    var button = catch_button.move(0, hovered ? -3 : 0);
    drawPixelPanel(button, hovered ? SUN : CREAM, INK, 4);
    blitCentered(getSprite("bone", 0, 3), button.centerx() - 14, button.y + 26);
    blitCentered(getSprite("fish", 0, 3), button.centerx() + 14, button.y + 36);
    drawFittedText(tr("catch_button"), [button.centerx(), button.bottom() - 20], button.w - 8);
}

function drawCatchTop(title) {
    var ribbon = new Rect(236, 16, 328, 62);
    drawPixelPanel(ribbon, LEAF);
    drawFittedText(title, ribbon.center(), ribbon.w - 20, CREAM, 3);
    var hovered = catch_back_button.contains(mouseX, mouseY);
    var back = catch_back_button.move(0, hovered ? -2 : 0);
    drawPixelPanel(back, hovered ? SUN : CREAM, INK, 4);
    drawFittedText(tr(isTouchScreen ? "back_touch" : "back_esc"), back.center(), back.w - 12);
    drawCoinCounter();
}

function drawFoodRow(foods, left, y) {
    foods.forEach(function (food, number) { blitCentered(getSprite(food, 0, 3), left + number * 44, y); });
}

function drawCatchChoose() {
    // The snack scene behind the card (the last round's, or the picnic), dimmed like the results.
    var scene = catch_round.background || "picnic";
    drawScene(catchBackgrounds[scene], "catch/" + scene);
    drawOverlay(90);
    drawPixelPanel(new Rect(20, 92, 760, 494));
    drawCatchTop(tr("catch_title"));
    drawFittedText(tr("catch_pick"), [400, 124], 700);
    var choices = getParkChoices();
    var page = choices.slice(catch_round.page * catch_per_page, (catch_round.page + 1) * catch_per_page);
    page.forEach(function (pet, index) {
        var card = getCatchCard(index), hovered = card.contains(mouseX, mouseY), lift = hovered ? -3 : 0;
        drawPixelPanel(card.move(0, lift), hovered ? SUN : CREAM, INK, 4);
        var pose = hovered ? "happy" + (Math.floor(ambient_frames / 18) % 2) : "sit0";
        drawCatchPet(pet, pose, false, park_pet_scale, card.centerx(), card.bottom() - 34 + lift, false, false);
        drawFittedText(getPetName(pet), [card.centerx(), card.bottom() - 18 + lift], card.w - 10);
    });
    if (choices.length > catch_per_page) {
        [[catch_previous, "<"], [catch_next, ">"]].forEach(function (pair) {
            drawPixelPanel(pair[0], pair[0].contains(mouseX, mouseY) ? SUN : CREAM, INK, 3);
            drawText(pair[1], 2, pair[0].center());
        });
    }
    // Which food is good and which is bad, before the game starts.
    drawFittedText(tr("catch_good"), [150, 476], 150, FOREST);
    drawFoodRow(CATCH_GOOD, 240, 476);
    drawFittedText(tr("catch_bad_food"), [470, 476], 150, DARK_RED);
    drawFoodRow(CATCH_BAD, 560, 476);
    drawFittedText(tr("catch_hint"), [400, 540], 700, INK);
}

function drawCatchHearts(hearts, left, top, scale) {
    for (var number = 0; number < catch_hearts; number++) {
        var heart = getSprite("heart", 0, scale, number < hearts ? undefined : [110, 110, 110]);
        screen.drawImage(heart, left + number * (heart.width + 6), top);
    }
}

function drawCatchPlay() {
    var round = catch_round;
    drawScene(catchBackgrounds[round.background], "catch/" + round.background);
    round.food.forEach(function (item) { blitCentered(getSprite(item.food, 0, 4), Math.round(item.x), Math.round(item.y)); });
    var pose;
    if (round.hurt) pose = "hurt" + (Math.floor(round.hurt / 10) % 2);
    else if (round.happy) pose = "happy" + Math.floor(round.happy / 8) % 2;
    else if (round.moving) pose = "walk" + Math.floor(ambient_frames / 8) % 2;
    else pose = "sit" + Math.floor(ambient_frames / 30) % 2;
    var shake = round.hurt ? (Math.floor(ambient_frames / 3) % 2 ? 4 : -4) : 0;
    var lift = round.happy > 12 ? 8 : 0;
    screen.fillStyle = css(INK, 50);
    screen.fillRect(Math.round(round.x) - 45, catch_ground - 6, 90, 10);
    drawCatchPet(round.pet, pose, round.left, catch_scale, Math.round(round.x) + shake,
                 catch_ground + 2 * catch_scale - lift, false, round.hurt > 0);
    round.pops.forEach(function (pop) {
        drawText(pop.text, 2, [Math.round(pop.x), Math.round(pop.y) - pop.frames], pop.color, INK);
    });
    // The top: time left, hearts and how much food so far.
    drawCatchTop(tr("catch_count", {n: round.score}));
    drawCatchHearts(round.hearts, catch_back_button.x + 4, 74, 5);  // Under the back button.
    var bar = new Rect(250, 86, 300, 16), left = 1 - getCatchProgress();
    fillRect(INK, bar.x - 3, bar.y - 3, bar.w + 6, bar.h + 6);
    fillRect(CREAM, bar.x, bar.y, bar.w, bar.h);
    fillRect(left > 0.25 ? LEAF : RED, bar.x, bar.y, Math.round(bar.w * left), bar.h);
    if (round.frames < 0) {
        var number = Math.floor(-round.frames / Math.floor(catch_countdown / 3)) + 1;
        drawText(String(Math.min(3, number)), 8, [400, 280], SUN, INK);
        drawFittedText(tr("catch_hint"), [400, 360], 600, CREAM, 2, INK);
    }
}

function drawCatchDone() {
    var round = catch_round;
    drawCatchPlay();
    drawOverlay(110);
    drawPixelPanel(new Rect(60, 150, 680, 410));
    var banner = new Rect(220, 120, 360, 64);
    drawPixelPanel(banner, round.hearts > 0 ? LEAF : RED);
    drawFittedText(tr(round.hearts > 0 ? "catch_time_up" : "catch_no_hearts"), banner.center(), banner.w - 20, CREAM, 3);
    drawCatchHearts(round.hearts, 400 - Math.floor((3 * 41 - 6) / 2), 198, 5);
    drawFittedText(tr("catch_result", {n: round.score}), [400, 256], 600);
    drawFittedText(tr("catch_reward", {hearts: round.hearts, n: round.earned}), [400, 296], 600, DARK_RED, 3);
    drawWrappedText(tr("catch_tip"), [400, 338], 660, FOREST, 2, 24);  // Two lines, clear of the pet.
    // The pet cheers when there are hearts left, and sits quietly when there are none.
    var pose = round.hearts > 0 ? "happy" + Math.floor(ambient_frames / 20) % 2 : "sit0";
    drawCatchPet(round.pet, pose, false, park_pet_scale, 400, 474, true, false);
    [[catch_again_button, "quiz_again", LEAF], [catch_change_button, "catch_change", CREAM],
     [catch_leave_button, isTouchScreen ? "back_touch" : "back_esc", CREAM]].forEach(function (entry) {
        var button = entry[0], hovered = button.contains(mouseX, mouseY), shown = button.move(0, hovered ? -3 : 0);
        drawPixelPanel(shown, hovered ? SUN : entry[2], INK, 4);
        drawFittedText(tr(entry[1]), shown.center(), shown.w - 16, hovered || entry[2] === CREAM ? INK : CREAM, 2);
    });
}

function drawCatch() {
    if (catch_round.stage === "choose") drawCatchChoose();
    else if (catch_round.stage === "play") drawCatchPlay();
    else drawCatchDone();
}

function drawMessagePanel() {
    if (link_page_pet !== null) {
        drawLinkPage();
        return;
    }
    if (onCharacterScreen()) {
        if (park_open) drawPark();
        else if (quiz_open) drawQuiz();
        else if (box_open) drawBoxGame();
        else if (flip_open) drawFlipGame();
        else if (catch_open) drawCatch();
        else if (album_open) drawAlbum();
        else if (hangar_open) drawHangar();
        else if (homeTransition) drawPreviewTransition();
        else if (homeStage === "home") drawPreviewHome(true);
        else if (homeStage === "games") drawOtherGames();
        else drawCharacterSelection();
        return;
    }
    drawOverlay(120);
    var resultMouseX = mouseX;
    screen.save();
    if (game_over) {
        screen.translate(RESULTS_OFFSET_X, 0);
        mouseX -= RESULTS_OFFSET_X;
    }
    try {
    var panel = new Rect(170, 130, 460, 340);
    var ribbon = new Rect(210, 96, 380, 72);
    drawPixelPanel(panel);
    // Passing a friend's score turns the crash into a win: every surface says so together
    // (this title, the strip under the score, the green target in flight, the home banner).
    var won = game_over && !run_quit && challenge !== null && challenge.run_beaten;
    drawPixelPanel(ribbon, won ? SUN : game_over && !run_quit ? RED : LEAF);
    var ending = tr(run_quit ? "run_ended" : "crashed");
    function drawEnding() {
        if (won) drawWholeText([homeWords("赢啦！", "You beat it!")], ribbon.center(), ribbon.w - 24, INK, [4, 3]);
        else drawText(ending, 4, ribbon.center(), CREAM);
    }

    if (paused) {
        drawText(tr("paused"), 4, ribbon.center(), CREAM);
        drawText(tr("score_line", {n: score}), 3, [400, 240]);
        drawFittedText(tr(isTouchScreen ? "resume_touch" : "resume"), [400, 310], 440, DARK_RED, 3);
        if (isTouchScreen) drawPausedBackButton();
        else drawText(tr("esc_back"), 2, [400, 400], FOREST);
    } else if (game_over && newly_found_dogs.length) {
        drawEnding();
        drawFittedText(tr("run_line", {score: score, medal: "",
                                       best: best_score, coins: coins_this_run, record: new_best ? tr("record_note") : ""}),
                       [400, 190], 440);
        drawSunRays(new_dogs_card.inflate(24, 16));
        drawNewDogs();
    } else if (game_over) {
        drawEnding();
        drawText(tr("run_score", {n: score}), 3, [400, 212]);
            drawText(tr("best_score", {n: best_score}), 3, [400, 262], DARK_RED);
        if (challenge && challenge.run_beaten) {
            drawChallengeResultsLine(new Rect(214, 292, 372, 40));
        } else if (new_best) {
            var record = new Rect(220, 292, 360, 40);  // As wide as the next-friend bar: the English fits.
            drawPixelPanel(record, SUN, INK, 0);
            drawText(tr("new_best"), 2, record.center());
        } else if (getPillarsLeft() !== null) {
            // How close the next friend is: a crash ends with a reason to fly once more.
            drawNextFriendProgress(new Rect(220, 292, 360, 40), true);
        } else if (getNextGoal()) {
            drawFittedText(getNextGoal(), [400, 312], 420, FOREST);
        }
        drawCrashButtons();
        if (score_storage_available) drawFittedText(tr("run_coins", {n: coins_this_run, total: coins}), [400, 442], 440, DARK_RED);
    }

    if (!game_over) [["fox", 204], ["rabbit", 596]].forEach(function (item) {
        var sprite = getSprite(item[0], getBlinkFrame(item[1]), 2);
        screen.drawImage(sprite, item[1] - Math.floor(sprite.width / 2), panel.bottom() - 8 - sprite.height);
    });
    if (game_over) drawBoard();
    if (!score_storage_available) drawFittedText(tr("no_save_web"), [400, 444], 440, DARK_RED);
    } finally {
        mouseX = resultMouseX;
        screen.restore();
    }
}

// -------------------------
// Steady steps of one sixtieth of a second, whatever the screen's frame rate.
// -------------------------
var step_milliseconds = S.step_milliseconds;
var time_bank = 0.0;
var recent_frame_times = [];
// How far the moment on screen has run past the last step, in steps (0 = exactly on a step).
var draw_part = 0.0;

function getStepsDue(elapsedMilliseconds) {
    var limit = step_milliseconds * S.maximum_steps_per_frame;
    recent_frame_times.push(Math.min(elapsedMilliseconds, limit));
    if (recent_frame_times.length > 8) recent_frame_times.shift();
    var average = recent_frame_times.reduce(function (sum, value) { return sum + value; }, 0) / recent_frame_times.length;
    time_bank = Math.min(time_bank + average, limit);
    // A steady 60 Hz screen gets exactly one step per frame.
    if (Math.abs(average - step_milliseconds) < S.steady_frame_tolerance) {
        time_bank = (time_bank - step_milliseconds) * 0.9;
        draw_part = 0.0;
        return 1;
    }
    var steps = Math.floor((time_bank + S.step_tolerance) / step_milliseconds);
    time_bank -= steps * step_milliseconds;
    draw_part = Math.max(-0.5, Math.min(1, time_bank / step_milliseconds));
    return steps;
}

function getDrawShift() {
    // Steps come every sixtieth of a second, but a 75, 90, 120 or 144 Hz screen (and a phone that
    // can only manage 45 or 50) shows pictures between them. Drawing the moving things as far on
    // as that moment really is keeps their motion even instead of jerky. Only the picture moves:
    // the game itself, and so every hit, stays exactly on its steps.
    if (paused || death_started_at !== null || game_over) return null;
    if (started) {
        var speed = getDifficulty(score)[1];
        return {scroll: speed * draw_part,
                // Pillars stand on whole pixels and save up the rest; drawn, they are where they really are.
                pipes: -(pipe_scroll_remainder + speed * draw_part),
                bird: Math.min(bird_velocity + gravity, maximum_fall_speed) * draw_part};
    }
    if (onCharacterScreen() && draw_part) return {scroll: (homeTransition && homeTransition.kind === "fly" ? getLaunchScrollSpeed() : 0.8) * draw_part, pipes: 0, bird: 0};
    return null;
}

function shiftForDrawing(shift) {
    // Moves things to where they are drawn; the returned function puts back the exact old values.
    var pairs = pipes.concat(leaving_pipes);
    var oldScroll = world_scroll, oldBird = bird_y;
    var oldX = pairs.map(function (pair) { return [pair[0].x, pair[1].x]; });
    world_scroll += shift.scroll;
    bird_y += shift.bird;
    pairs.forEach(function (pair) {
        pair[0].x += shift.pipes;
        pair[1].x += shift.pipes;
    });
    return function () {
        world_scroll = oldScroll;
        bird_y = oldBird;
        pairs.forEach(function (pair, index) {
            pair[0].x = oldX[index][0];
            pair[1].x = oldX[index][1];
        });
    };
}

function noteDrawTime(milliseconds) {
    // Half a second of slow drawing means this device cannot keep up at full sharpness:
    // fewer real pixels per game pixel makes every frame cheaper. It never goes back up.
    draw_times.push(milliseconds);
    if (draw_times.length < 30) return;
    var middle = draw_times.slice().sort(function (a, b) { return a - b; })[15];
    draw_times = [];
    if (middle <= SLOW_DRAW_MILLISECONDS || RES <= 1) return;
    // One jump straight to the sharpness that should fit, from the sharpness in use now.
    // Drawing costs about the square of the sharpness. Stepping down a quarter at a time
    // remade the canvas and every photo several times in a row, which flashed on phones.
    var fits = Math.floor(RES * Math.sqrt(SLOW_DRAW_MILLISECONDS / middle) * 4) / 4;
    res_cap = Math.max(1, Math.min(RES - 0.25, fits));
}

function isBeginnerStart() {
    // Before the first pillar is passed, for a player who has hardly scored yet.
    return started && score === 0 && best_score < beginner_best_score;
}

function bounceOffGround() {
    // The beginner's cushion: the ground throws the plane back up instead of ending the flight.
    bird_y = HEIGHT - bird_radius;
    bird_velocity = jump_strength * beginner_bounce;
    flap_puffs.push([bird_x - 34, bird_y + 12, 0]);
    playSound("flap");
}

function drawBeginnerHint() {
    // Blinks until the first pillar is passed, so a new player learns to keep tapping.
    if (isBeginnerStart() && !paused && Math.floor(ambient_frames / 20) % 3) {
        drawFittedText(tr(isTouchScreen ? "keep_tapping_touch" : "keep_tapping_mouse"), [WIDTH / 2, 150], 620, SUN, 3, INK);
    }
}

function countPassedPillars() {
    // A pillar gives its point the moment the plane is through it, not when it leaves the screen.
    pipes.forEach(function (pair) {
        var bottom = pair[1];
        if (bottom.passed || bottom.right() >= bird_x - bird_radius) return;
        bottom.passed = true;
        score += 1;
        score_pop_frames = 12;
        checkChallenge();
        // Only counted while a friend is still waiting to be found. Counting on with a full
        // album used to make the next new pet appear on the very first pillar.
        if (countKeys(unlocked_pets) < PETS.length && !petLimitReached()) pillars_since_dog += 1;
        updateBestScore();
    });
}

function updateGameStep() {
    if (started && !paused) {
        updateBird();
        movePipes(score);
        if (pipes[pipes.length - 1][0].x < getPipeStartX() - pipe_spacing) {
            var newPair = createPipe(score, getGapCenter(pipes[pipes.length - 1]));
            if (!assignDog(newPair)) assignCreature(newPair);
            assignCoin(newPair);
            pipes.push(newPair);
        }
        // Whether the first pillar is still ahead is decided before this step's points.
        var cushioned = isBeginnerStart();
        countPassedPillars();
        if (pipes[0][0].right() < 0) {
            if (SIDE) leaving_pipes.push(pipes[0]);
            pipes.shift();
        }
        collectPassedDogs();
        collectCoins();
        var birdRect = new Rect(Math.floor(bird_x - bird_radius), Math.floor(bird_y - bird_radius),
                                bird_radius * 2, bird_radius * 2);
        for (var i = 0; i < pipes.length; i++) {
            if (birdRect.collides(pipes[i][0]) || birdRect.collides(pipes[i][1])) {
                handleDeath();
                break;
            }
        }
        // The top of the screen is a soft ceiling: the plane stops there instead of crashing.
        // The pillars still reach down from it, so hugging the top is no safe way through.
        if (bird_y - bird_radius < 0) {
            bird_y = bird_radius;
            bird_velocity = Math.max(bird_velocity, 0);
        }
        if (bird_y + bird_radius > HEIGHT) {
            if (cushioned && started) bounceOffGround();
            else handleDeath();
        }
    }
    updateScenery();
}

function rebuildPhotos() {
    enlargedPilotHeads = {};
    // Photos are shrunk to exactly the screen pixels they cover, so they are made again
    // whenever the window, and so the number of real pixels, changes.
    characterHeads = characterImages.map(function (head) { return scaleCharacterHead(head, S.head_height); });
    characterPortraits = characterImages.map(function (head) { return fitCharacterPortrait(head, 76, 72); });
    pilot_head = characterHeads[selected_character];
    fittedPortraits = {};
    silhouettes = {};
}

function getSideFor(width, height) {
    // How much world fits beside the 4:3 play area in a box of this shape.
    if (!width || !height) return 0;
    return Math.max(0, Math.min(MAXIMUM_SIDE, Math.round((width / height * HEIGHT - WIDTH) / 2)));
}

function getFullWidth() {
    return WIDTH + 2 * SIDE;
}

function isTurned() {
    return !!(turnedScreen && turnedScreen.matches);
}

function updateResolution() {
    // The canvas's own size on the page, before any turning: a turned page swaps the
    // width and height of the box the browser measures around it.
    var box = {width: canvas.clientWidth, height: canvas.clientHeight};
    // Phones turned sideways and wide computer windows both get world beside the play area.
    var wide = (wideScreen && wideScreen.matches) || isTurned() || !isTouchScreen;
    var side = wide ? getSideFor(box.width, box.height) : 0;
    // Wider than the widest world: keep the shape, with a thin strip at both ends.
    canvas.style.maxWidth = side === MAXIMUM_SIDE ? Math.floor(box.height * (WIDTH + 2 * side) / HEIGHT) + "px" : "";
    var wanted = box.width ? box.width / (WIDTH + 2 * side) * (window.devicePixelRatio || 1) : 1;
    // Quarter steps, so a slowly resized window does not redo the photos every frame.
    wanted = Math.max(1, Math.min(res_cap, Math.ceil(wanted * 4 - 0.05) / 4));
    if (wanted === RES && side === SIDE && canvas.width === Math.round((WIDTH + 2 * side) * RES)) return;
    var newRes = wanted !== RES;
    RES = wanted;
    SIDE = side;
    canvas.width = Math.round(getFullWidth() * RES);
    canvas.height = Math.round(HEIGHT * RES);
    if (newRes) rebuildPhotos();
}

function fillWhole() {
    // Covers the whole picture, the world beside the play area included.
    screen.fillRect(-SIDE, 0, getFullWidth(), HEIGHT);
}

function drawAcross(draw) {
    // Falling weather repeats every screen width, so copies to the left and right fill the sides.
    if (!SIDE) {
        draw();
        return;
    }
    [-WIDTH, 0, WIDTH].forEach(function (shift) {
        screen.save();
        screen.translate(shift, 0);
        draw();
        screen.restore();
    });
}

function isCoveredScreen() {
    // These screens are whole pictures of their own, not the flying world. A screen whose
    // own scene already carries on across the wide screen (wideSceneShown) needs no shade.
    if (wideSceneShown) return false;
    return link_page_pet !== null || (onCharacterScreen() && (park_open || quiz_open || catch_open || box_open || flip_open));
}

// Wide pictures of the park room, the garden and the Snack Catch scenes: the same scene
// with 320 more pixels on each side (tools/build_web.py), so on a wide screen the park and
// the mini-games fill the window instead of sitting as a card on the flying world. They
// download only on wide screens, after everything else.
var WIDE_SCENE_SIDE = 320, wideScenes = {}, wideSceneShown = false;
function askForWideScenes() {
    ["park/room", "park/garden"].concat(CATCH_BACKGROUNDS.map(function (kind) { return "catch/" + kind; })).forEach(function (name) {
        if (wideScenes[name]) return;
        var image = new Image();
        image.src = asset(name + "-wide.png");
        wideScenes[name] = image;
    });
}
function drawScene(picture, name) {
    // The wide copy once it is here (and the screen is wide); otherwise the usual 800 x 600.
    var wide = SIDE ? wideScenes[name] : null;
    if (wide && wide.complete && wide.naturalWidth) {
        screen.drawImage(wide, -WIDE_SCENE_SIDE, 0, WIDTH + 2 * WIDE_SCENE_SIDE, HEIGHT);
        wideSceneShown = true;
    } else {
        screen.drawImage(picture, 0, 0, WIDTH, HEIGHT);
    }
}

function shadeSides() {
    // Beside a whole-picture screen (the park, a quiz, a pet's page) the flying world stays,
    // dimmed, so the screen reads as a card on top of it. Copying the card's outermost
    // column of pixels sideways used to smear its colors into long stripes on phones.
    var scale = canvas.height / HEIGHT, left = Math.round(SIDE * scale), right = Math.round((SIDE + WIDTH) * scale);
    screen.save();
    screen.setTransform(1, 0, 0, 1, 0, 0);
    screen.fillStyle = "rgba(16,22,20,0.55)";
    screen.fillRect(0, 0, left, canvas.height);
    screen.fillRect(right, 0, canvas.width - right, canvas.height);
    // A dark rim, so the card's edge is a clean line instead of a cut.
    var rim = Math.max(1, Math.round(3 * scale));
    screen.fillStyle = "rgb(16,22,20)";
    screen.fillRect(left - rim, 0, rim, canvas.height);
    screen.fillRect(right, 0, rim, canvas.height);
    screen.restore();
}

function drawFrame() {
    var startedAt = startTime();
    var shift = getDrawShift();
    var putBack = shift ? shiftForDrawing(shift) : null;
    try {
        drawWholeFrame();
    } finally {
        if (putBack) putBack();
    }
    noteDrawTime(startTime() - startedAt);
}

function drawWholeFrame() {
    updateResolution();
    layOutPark();
    layOutHome();
    wideSceneShown = false;
    if (SIDE && parkRoom) askForWideScenes();
    // Everything below draws on the 800 x 600 game grid; this scales it to the real pixels
    // and moves it past the world on the left.
    var scale = canvas.height / HEIGHT;
    screen.setTransform(scale, 0, 0, scale, Math.round(SIDE * scale), 0);
    screen.imageSmoothingEnabled = false;  // Pixel art and pixel letters keep hard edges.
    screen.globalAlpha = 1;
    screen.globalCompositeOperation = "source-over";
    drawBackground();
    drawHomeGroundTrail();  // Part of the scenery: behind the animals, pillars and front strip.
    drawWeatherBehind();
    // Animals first, so ducking moves them behind their soil blocks.
    drawCreatures();
    drawWaitingDogs();
    getShownPipes().forEach(function (pair) {
        screen.drawImage(getObstacleImage(pair[0].w, pair[0].h, true), pair[0].x, pair[0].y);
        screen.drawImage(getObstacleImage(pair[1].w, pair[1].h, false), pair[1].x, pair[1].y);
    });
    drawCoins();
    drawForeground();
    drawWeatherInFront();
    if (death_started_at !== null) {
        drawDeathEffect();
    } else if (!onCharacterScreen()) {
        drawTrail(flight_trail, plane_trail, getFlightTail());
        drawFlapPuffs();
        drawFlyingPlane();
        drawBeginnerHint();
    }
    if (!onCharacterScreen()) drawHud();
    if (death_started_at !== null) shakeScreen();
    if (paused || (!started && (death_started_at === null || game_over))) drawMessagePanel();
    drawSettingsButton();
    drawPauseButton();
    if (dev_mode) drawText("DEV", 2, [772, 14], SUN, INK);
    if (SIDE && isCoveredScreen()) shadeSides();
}

// -------------------------
// Sound
// -------------------------
// The notes come from the Python game (game_sound.py), so both versions sound the same.
var SOUND_EFFECTS = S.SOUND_EFFECTS, MUSIC = S.MUSIC;
// A brief wooden creak followed by the latch, played only as the home door opens.
SOUND_EFFECTS.door_open = [[0, .24, "triangle", 260, 135, .075], [.04, .18, "sawtooth", 190, 105, .025], [.25, .045, "noise", 650, 230, .035]];
// Passing a friend's score: a short bright "ta-da" of its own, never mistaken for a new friend.
SOUND_EFFECTS.challenge_win = [[0, .06, "square", 784, 784, .13], [.06, .06, "square", 988, 988, .13],
                               [.12, .22, "square", 1568, 1568, .14], [.12, .22, "triangle", 784, 784, .2]];
// The slider in the settings picks any volume from 0 (off) to 100; the first visit is quiet.
var default_volume_percent = Math.round(S.VOLUME_LEVELS[S.default_volume_level] * 100);
var volume_percent = default_volume_percent, last_volume_percent = default_volume_percent;
var VOLUME_KEY = "flight_friends_volume_percent", OLD_VOLUME_KEY = "flight_friends_settings_volume";
var sound_on = true;
var sound_button = new Rect(WIDTH - 54, 18, 40, 44);  // Under the coins, the same place on every screen.
var audio = null, audioOut = null;
var music_playing = null, musicBus = null, musicNodes = [], musicNextLoop = 0;
var sound_log = [];  // The last sounds played, for the tests.
var next_animal_at = null;  // When the next distant animal calls; null until the sound is on.
var animal_log = [];  // The last animals heard, for the tests.
var NOTE_STEPS = {C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11};

function getAudio() {
    // Browsers only allow sound after the player touches the page, so it starts on the first tap.
    if (audio) return audio;
    var Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return null;
    try {
        // iPhones silence web sounds when the side switch is on mute unless the page says it
        // plays media, like a video does.
        if (navigator.audioSession) navigator.audioSession.type = "playback";
        audio = new Context();
        audioOut = audio.createGain();
        audioOut.gain.value = S.SOUND_BOOST * getVolume();
        // The boost makes the loudest sounds too big for the speaker, so this evens their tops
        // out instead of letting them crackle.
        var limiter = audio.createDynamicsCompressor();
        limiter.threshold.value = -3;
        limiter.knee.value = 0;
        limiter.ratio.value = 20;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.1;
        audioOut.connect(limiter);
        limiter.connect(audio.destination);
    } catch (error) {
        audio = null;
    }
    return audio;
}

function notePitch(name) {
    var step = NOTE_STEPS[name[0]] + (name.indexOf("#") >= 0 ? 1 : 0);
    var octave = parseInt(name[name.length - 1], 10);
    return 440 * Math.pow(2, (step + 12 * (octave + 1) - 69) / 12);
}

function getTuneNotes(tune) {
    var eighth = 60 / tune.tempo / 2, notes = [], longest = 0;
    tune.tracks.forEach(function (track) {
        var steps = track.notes.split(/\s+/).filter(function (step) { return step; });
        longest = Math.max(longest, steps.length);
        steps.forEach(function (step, index) {
            if (step === "-" || step === ".") return;
            var held = 1;
            while (index + held < steps.length && steps[index + held] === "-") held += 1;
            var pitch = notePitch(step);
            var sounding = held * eighth * (track.short || 0.9);  // Small "short" values make plucked notes.
            notes.push([index * eighth, sounding, track.wave, pitch, pitch, track.volume]);
        });
    });
    return {notes: notes, length: longest * eighth};
}

function playNote(note, at, bus) {
    // One note: [start, length, wave, start pitch, end pitch, loudness].
    var start = at + note[0], length = note[1], source;
    if (note[2] === "noise") {
        // Rough hiss that changes value at the note's pitch, like the Python version.
        var count = Math.max(1, Math.floor(length * audio.sampleRate));
        var buffer = audio.createBuffer(1, count, audio.sampleRate), data = buffer.getChannelData(0);
        var phase = 0, held = 0;
        for (var i = 0; i < count; i++) {
            var step = (note[3] + (note[4] - note[3]) * i / count) / audio.sampleRate;
            if (Math.floor(phase + step) !== Math.floor(phase)) held = Math.random() * 2 - 1;
            phase += step;
            data[i] = held;
        }
        source = audio.createBufferSource();
        source.buffer = buffer;
    } else {
        source = audio.createOscillator();
        source.type = note[2];
        source.frequency.setValueAtTime(note[3], start);
        source.frequency.linearRampToValueAtTime(note[4], start + length);
    }
    var loudness = audio.createGain();
    loudness.gain.setValueAtTime(0.0001, start);
    loudness.gain.linearRampToValueAtTime(note[5], start + 0.004);  // A quick start, so notes don't click...
    loudness.gain.exponentialRampToValueAtTime(0.0001, start + length);  // ...and a fading end.
    source.connect(loudness);
    loudness.connect(bus);
    source.start(start);
    source.stop(start + length + 0.02);
    return source;
}

function playSound(name) {
    if (!sound_on || !getAudio()) return;
    SOUND_EFFECTS[name].forEach(function (note) { playNote(note, audio.currentTime + 0.01, audioOut); });
    sound_log.push(name);
    if (sound_log.length > 20) sound_log.shift();
}

function getMusicName() {
    // Each place has its own tune; the menu shares the flying tune.
    return box_open ? "hidden" : park_open || flip_open ? "park" : catch_open ? "catch" : "flight";
}

function stopMusic() {
    musicNodes.forEach(function (node) { try { node.stop(); } catch (error) {} });
    musicNodes = [];
    if (musicBus) musicBus.disconnect();
    musicBus = null;
}

function updateMusic() {
    var wanted = sound_on && audio ? getMusicName() : null;
    if (wanted !== music_playing) {
        stopMusic();
        music_playing = wanted;
        if (!wanted) return;
        musicBus = audio.createGain();
        musicBus.connect(audioOut);
        musicNextLoop = audio.currentTime + 0.05;
    }
    if (!wanted) return;
    // The whole loop is handed to the browser a little before it is due, so it never stutters.
    if (musicNextLoop < audio.currentTime) musicNextLoop = audio.currentTime + 0.05;
    if (musicNextLoop - audio.currentTime < 1) {
        var tune = getTuneNotes(MUSIC[wanted]);
        musicNodes = musicNodes.filter(function (node) { return node.endsAt > audio.currentTime; });
        tune.notes.forEach(function (note) {
            var node = playNote(note, musicNextLoop, musicBus);
            node.endsAt = musicNextLoop + note[0] + note[1] + 0.05;
            musicNodes.push(node);
        });
        musicNextLoop += tune.length;
    }
}

function getAnimalChoices() {
    // Birds in the morning, doves and crickets in the evening, owls and frogs at night;
    // rain and storms bring the frogs out.
    if (weather === "rain" || weather === "storm") return S.RAIN_ANIMALS;
    return S.ANIMALS_BY_SKY[current_theme];
}

function updateAnimalSounds() {
    // Now and then a distant animal calls, quietly under the flying tune. Only where that tune
    // plays (the menu, flights and results), not in the park or snack catch, and not while paused.
    if (!S.ANIMAL_SOUNDS_ENABLED || !sound_on || !audio || getMusicName() !== "flight" || paused) {
        next_animal_at = null;
        return;
    }
    var now = ticks(), wait = S.animal_wait_range;
    if (next_animal_at === null) {
        next_animal_at = now + randint(wait[0], wait[1]);
    } else if (now >= next_animal_at) {
        var name = choice(getAnimalChoices());
        S.ANIMAL_CALLS[name].forEach(function (note) { playNote(note, audio.currentTime + 0.01, audioOut); });
        animal_log.push(name);
        if (animal_log.length > 20) animal_log.shift();
        next_animal_at = now + randint(wait[0], wait[1]);
    }
}

function getVolume() {
    return volume_percent / 100;
}

function keepVolume(percent) {
    volume_percent = percent;
    sound_on = percent > 0;
    if (sound_on) last_volume_percent = percent;
}

function setVolume(percent) {
    keepVolume(percent);
    if (audioOut) audioOut.gain.value = S.SOUND_BOOST * getVolume();  // Everything, the tune too, at once.
    if (sound_on && getAudio() && audio.state === "suspended") audio.resume();
    updateMusic();
}

function toggleSound() {
    // Off, or back on at the last volume the player heard.
    setVolume(sound_on ? 0 : last_volume_percent);
}

function loadVolume() {
    // The slider's last place. Before the slider there were four steps, kept as 0 to 3.
    try {
        var kept = window.localStorage.getItem(VOLUME_KEY), old = window.localStorage.getItem(OLD_VOLUME_KEY);
        if (kept !== null && /^\d{1,3}$/.test(kept) && Number(kept) <= 100) keepVolume(Number(kept));
        else if (old !== null && /^[0-3]$/.test(old)) keepVolume(Math.round(S.VOLUME_LEVELS[Number(old)] * 100));
    } catch (error) {}
}

function drawSettingsButton() {
    var hovered = sound_button.contains(mouseX, mouseY) && !isTouchScreen;
    drawPixelPanel(sound_button, hovered ? SUN : CREAM, INK, 3);
    var x = sound_button.centerx(), y = sound_button.centery();
    screen.save();
    screen.translate(x, y);
    screen.fillStyle = css(INK);
    for (var tooth = 0; tooth < 8; tooth++) {
        screen.fillRect(-2, -13, 4, 6);
        screen.rotate(Math.PI / 4);
    }
    screen.beginPath();
    screen.arc(0, 0, 10, 0, 2 * Math.PI);
    screen.fill();
    screen.fillStyle = css(hovered ? SUN : CREAM);
    screen.beginPath();
    screen.arc(0, 0, 4, 0, 2 * Math.PI);
    screen.fill();
    screen.restore();
}

// -------------------------
// Pause button (phones have no P key)
// -------------------------
var pause_button = new Rect(WIDTH - 100, 72, 40, 38);  // Left of the settings button, clear of the score.
var paused_back_button = new Rect(313, 372, 174, 48);  // Where the Esc line is on a computer.

function togglePause() {
    paused = !paused;
    paused_plane = paused ? makePlaneSprite(true) : null;
}

function canShowPauseButton() {
    // Only in the middle of a flight: not before the first flap, not while crashing.
    return isTouchScreen && started && !paused && !game_over && death_started_at === null && link_page_pet === null;
}

function drawPauseButton() {
    if (!canShowPauseButton()) return;
    drawPixelPanel(pause_button, CREAM, INK, 3);
    // Two thick bars, the usual pause sign.
    fillRect(INK, pause_button.centerx() - 8, pause_button.centery() - 9, 6, 18);
    fillRect(INK, pause_button.centerx() + 2, pause_button.centery() - 9, 6, 18);
}

function handlePauseTap(event) {
    if (event.type !== "click") return false;
    if (canShowPauseButton() && pause_button.inflate(12, 12).contains(event.x, event.y)) {
        togglePause();  // Before the flap, so the tap never also flies the plane.
        return true;
    }
    if (paused && isTouchScreen) {
        // On the paused screen: the button ends the run (results first), any other tap flies on.
        if (paused_back_button.contains(event.x, event.y)) endRunEarly();
        else togglePause();
        return true;
    }
    return false;
}

function drawPausedBackButton() {
    var colors = CRASH_BUTTON_COLORS.friends;
    drawPixelPanel(paused_back_button, colors[0], INK, 4);
    fillRect(colors[1], paused_back_button.x + 8, paused_back_button.y + 4, paused_back_button.w - 16, 3);
    fillRect(colors[2], paused_back_button.x + 8, paused_back_button.bottom() - 7, paused_back_button.w - 16, 3);
    var label = renderGameText(tr("end_run_button"), 2, colors[3], null);
    var iconWidth = CRASH_ICONS.friends[0].length * crash_icon_scale;
    var left = paused_back_button.centerx() - Math.floor((iconWidth + 8 + label.width) / 2);
    drawCrashIcon("friends", left, paused_back_button.centery());
    screen.drawImage(label, left + iconWidth + 8, paused_back_button.centery() - Math.floor(label.height / 2));
}

// -------------------------
// Keyboard, mouse and touch
// -------------------------
var events = [];
// A phone or tablet shows the tap hints from the very first screen, not only after the first tap.
var isTouchScreen = !!(window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches);
var GAME_KEYS = {" ": true, "Enter": true, "Escape": true, "ArrowLeft": true, "ArrowRight": true,
                 "ArrowUp": true, "ArrowDown": true};

function normalKey(event) {
    if (event.key === " " || event.key === "Spacebar" || event.code === "Space" || event.keyCode === 32) return " ";
    if (event.key === "Esc") return "Escape";
    if (event.key === "Left") return "ArrowLeft";
    if (event.key === "Right") return "ArrowRight";
    if (event.key && event.key.length === 1) return event.key.toLowerCase();
    return event.key || "";
}

// -------------------------
// The leaderboard: everyone's best runs, kept online in a Supabase table called "scores".
// Anyone may read it or add a score; nobody can change or delete one.
// -------------------------
var LEADERBOARD_URL = S.LEADERBOARD_URL, LEADERBOARD_KEY = S.LEADERBOARD_KEY;
var board_size = S.board_size, board_name_length = S.board_name_length;
var board_rows = [], board_loaded = false, board_offline = false;
var board_entry_open = false, board_sent = false, board_checked = false;
var board_submit_failed = false, board_run_id = 0;
var board_web_refresh_ms = 8000;  // The page asks for the newest board this often, so it stays live.
var BOARD_ID_KEY = "flight_friends_player_id", BOARD_NAME_KEY = "flight_friends_nickname";
var board_player_id = null;

function getBoardPlayerId() {
    var account = window.flightFriendsAccount;
    if (account && account.playerId()) return account.playerId();
    // A random name for this browser, made once, so one player keeps one place.
    if (board_player_id) return board_player_id;
    try { board_player_id = window.localStorage.getItem(BOARD_ID_KEY); } catch (error) {}
    if (!board_player_id) {
        board_player_id = "web-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
        try { window.localStorage.setItem(BOARD_ID_KEY, board_player_id); } catch (error) {}
    }
    return board_player_id;
}

function getTopPlayers(rows) {
    // Each player counts once, with their best run: the rows already come highest first.
    var top = [], seen = {};
    rows.forEach(function (row) {
        if (!seen[row.player_id]) {
            seen[row.player_id] = true;
            top.push(row);
        }
    });
    return top.slice(0, board_size);
}

function canJoinBoard(runScore, rows, playerId) {
    // True if this run would earn a place on the board, or a better place for this player.
    if (runScore <= 0 || dev_mode) return false;
    var top = getTopPlayers(rows);
    for (var i = 0; i < top.length; i++) {
        if (top[i].player_id === playerId) return runScore > top[i].score;
    }
    return top.length < board_size || runScore > top[top.length - 1].score;
}

function askBoard(method, path, body, token) {
    var headers = {apikey: LEADERBOARD_KEY, "Content-Type": "application/json", Prefer: "return=minimal"};
    if (token) headers.Authorization = "Bearer " + token;
    return fetch(LEADERBOARD_URL + "/rest/v1/" + path, {
        method: method,
        headers: headers,
        body: body === undefined ? undefined : JSON.stringify(body)
    }).then(function (answer) {
        if (!answer.ok) throw new Error("board " + answer.status);
        return answer.text();
    }).then(function (text) { return text ? JSON.parse(text) : null; });
}

function fetchBoard() {
    return askBoard("GET", "scores?select=player_id,name,score&order=score.desc,created_at.asc&limit=200")
        .then(function (rows) {
            board_rows = rows;
            board_loaded = true;
            board_offline = false;
        })["catch"](function () { board_offline = true; });  // No internet: the game carries on.
}

function keepBoardFresh() {
    fetchBoard();
    window.setInterval(function () {
        // Only while someone could be looking at it, and never mid-flight.
        if (!document.hidden && (!started || game_over)) fetchBoard();
    }, board_web_refresh_ms);
}

// The nickname box is a real text field laid over the game, so phones show their keyboard
// and Chinese input works.
var boardForm = document.createElement("form");
var boardInput = document.createElement("input");
var boardButton = document.createElement("button");
boardForm.style.cssText = "position:fixed;display:none;margin:0;padding:0;z-index:5;";
boardInput.maxLength = 8;
boardInput.autocomplete = "off";
boardInput.style.cssText = "box-sizing:border-box;display:block;width:100%;border:2px solid #1c1c24;" +
    "background:#fff;color:#1c1c24;padding:0 6px;font:inherit;text-align:center;outline:none;";
boardButton.type = "submit";
boardButton.style.cssText = "box-sizing:border-box;display:block;margin:6px auto 0;border:3px solid #1c1c24;" +
    "background:#488a42;color:#fff4dc;font:inherit;cursor:pointer;";
boardForm.appendChild(boardInput);
boardForm.appendChild(boardButton);
document.body.appendChild(boardForm);
boardForm.addEventListener("submit", function (event) {
    event.preventDefault();
    sendBoardName();
});

function showBoardForm() {
    // Puts the form over the box drawn in the board panel, at the canvas's current size.
    var box = getCanvasPlace(), scale = box.width / getFullWidth();
    boardForm.style.left = (box.left + (SIDE + 646 + (game_over ? RESULTS_OFFSET_X : 0)) * scale) + "px";
    boardForm.style.top = (box.top + 382 * scale) + "px";
    boardForm.style.width = (136 * scale) + "px";
    boardForm.style.fontSize = Math.max(12, Math.round(15 * scale / 12) * 12) + "px";
    boardInput.style.height = (30 * scale) + "px";
    boardInput.placeholder = tr("board_name_hint");
    boardButton.textContent = board_submit_failed ? homeWords("重试提交", "Retry posting") :
        window.flightFriendsAccount && window.flightFriendsAccount.playerId() ? tr("board_ok") : homeWords("登录并上榜", "Sign in to post");
    boardButton.style.width = (96 * scale) + "px";
    boardButton.style.height = (30 * scale) + "px";
    boardForm.style.display = "block";
}

function hideBoardForm() {
    boardForm.style.display = "none";
    if (document.activeElement === boardInput) boardInput.blur();
}

function checkBoardPlace() {
    // Called once when a run ends: a good enough score opens the nickname box.
    if (board_checked) return;
    board_checked = true;
    if (!board_loaded || !canJoinBoard(score, board_rows, getBoardPlayerId())) return;
    board_entry_open = true;
    var saved = "";
    try { saved = window.localStorage.getItem(BOARD_NAME_KEY) || ""; } catch (error) {}
    boardInput.value = saved.slice(0, board_name_length);
    showBoardForm();
    if (!isTouchScreen) boardInput.focus();  // So space types a letter instead of restarting.
}

function sendBoardName() {
    var name = boardInput.value.split(/\s+/).filter(Boolean).join(" ").slice(0, board_name_length);
    if (!name || !board_entry_open || dev_mode || boardButton.disabled) return;
    var account = window.flightFriendsAccount;
    if (!account) { boardButton.textContent = homeWords("刷新后登录", "Reload to sign in"); return; }
    if (!account.playerId()) { account.open(); return; }
    var runScore = score, playerId = account.playerId(), runId = board_run_id;
    board_submit_failed = false;
    boardButton.disabled = true;
    account.session().then(function (session) {
        if (!session || "acct-" + session.user.id !== playerId) {
            account.open();
            throw new Error("Sign in again");
        }
        return askBoard("POST", "scores", {player_id: playerId, name: name, score: runScore}, session.access_token);
    }).then(function () {
        try { window.localStorage.setItem(BOARD_NAME_KEY, name); } catch (error) {}
        if (runId === board_run_id) {
            board_entry_open = false;
            board_sent = true;
            hideBoardForm();
        }
        track("board_join", {score: runScore});
        return fetchBoard();
    })["catch"](function () {
        if (runId === board_run_id) {
            board_offline = true;
            board_submit_failed = true;
        }
    }).then(function () { boardButton.disabled = false; });
}

window.addEventListener("flight-account-change", function () {
    // Recheck eligibility using the new identity rather than the previous account's place.
    if (game_over && !boardButton.disabled) {
        board_checked = false;
        board_entry_open = false;
        hideBoardForm();
        checkBoardPlace();
    }
});

function resetBoardRun() {
    board_run_id += 1;
    board_submit_failed = false;
    board_entry_open = false;
    board_sent = false;
    board_checked = false;
    hideBoardForm();
}

var BOARD_ROW_FILLS = [[255, 244, 213], [255, 244, 213], [255, 244, 213]];
var BOARD_FADED = [170, 142, 112];  // Soft brown for empty places and hints.

function drawBoard() {
    // A panel beside the game-over card: the three best players of everyone, each on a
    // Each leaderboard place has a simple number.
    var panel = new Rect(636, 130, 156, 340);
    drawPixelPanel(panel);
    var ribbon = new Rect(630, 114, 168, 42);
    drawPixelPanel(ribbon, SUN, INK, 4);
    drawFittedText(tr("board_title"), ribbon.center(), ribbon.w - 16, INK);
    var top = getTopPlayers(board_rows), me = board_loaded ? getBoardPlayerId() : null;
    for (var place = 0; place < board_size; place++) {
        var row = new Rect(644, 166 + place * 64, 140, 60);
        var player = place < top.length ? top[place] : null;
        var mine = player !== null && player.player_id === me;
        drawPixelPanel(row, BOARD_ROW_FILLS[place], mine ? LEAF : INK, 0);
        drawText(String(place + 1), 2, [row.x + 22, row.centery()], FOREST);
        if (player === null) {
            var note = "board_open";
            if (place === 0 && !top.length) note = board_offline ? "board_offline" : board_loaded ? "board_open" : "board_loading";
            drawFittedText(tr(note), [row.x + 88, row.centery()], 100, BOARD_FADED);
            continue;
        }
        // 88 wide: the words keep a few pixels away from the row's right edge.
        drawFittedText(player.name + (mine ? tr("board_you") : ""), [row.x + 86, row.y + 18], 88);
        drawFittedText(tr("board_points", {n: player.score}), [row.x + 86, row.y + 43], 88, DARK_RED);
    }
    if (board_entry_open) {
        drawFittedText(tr("board_made"), [panel.centerx(), 368], panel.w - 12, RED);
        showBoardForm();  // Follows the canvas if the window is resized.
    } else if (board_sent) {
        drawFittedText(tr("board_sent"), [panel.centerx(), 404], panel.w - 12, FOREST);
    } else {
        drawWrappedText(tr("board_hint"), [panel.centerx(), 386], panel.w - 20, BOARD_FADED, 2, 26);
    }
}

window.addEventListener("keydown", function (event) {
    if (window.flightFriendsAccount && window.flightFriendsAccount.isOpen()) return;
    if (event.target === boardInput) return;  // Typing a nickname must not steer the plane.
    if (share_open) return;  // Keys belong to the share window while it is open (Esc closes it).
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    var key = normalKey(event);
    if (GAME_KEYS[key]) event.preventDefault();  // Space and arrows must not scroll the page.
    if (key === " ") fly_held = true;
    if (event.repeat) return;  // Holding a key down counts once, like the desktop game.
    // Sound is on from the start, but browsers only let it begin inside a tap or key press.
    unlockAudio();
    events.push({type: "key", key: key});
});

window.addEventListener("keyup", function (event) { if (normalKey(event) === " ") fly_held = false; });
window.addEventListener("blur", function () { fly_held = false; });  // A key let go in another window.

function leavePage() {
    // Switching apps, locking the phone or closing the tab: keep everything, and stop the
    // flight so the player comes back to the pause screen instead of a crash.
    fly_held = false;
    if (isFlying() && !paused) togglePause();
    saveProgress();
}
window.addEventListener("pagehide", leavePage);
document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") leavePage();
});

function toGamePosition(clientX, clientY) {
    var box = canvas.getBoundingClientRect(), across, down;
    if (isTurned()) {
        // Turned a quarter clockwise: the game's top is at the screen's right edge, and its
        // left is at the top of the screen.
        across = (clientY - box.top) / box.height;
        down = (box.right - clientX) / box.width;
    } else {
        across = (clientX - box.left) / box.width;
        down = (clientY - box.top) / box.height;
    }
    return [Math.floor(across * getFullWidth()) - SIDE, Math.floor(down * HEIGHT)];
}

function getCanvasPlace() {
    // Where the canvas sits on the page, in the page's own (unturned) left, top and width,
    // which is what the nickname box laid over it is placed in.
    var box = canvas.getBoundingClientRect();
    if (!isTurned()) return {left: box.left, top: box.top, width: box.width};
    var page = document.body.getBoundingClientRect();
    return {left: box.top - page.top, top: page.right - box.right, width: canvas.clientWidth};
}

function unlockAudio() {
    // Start the quiet tune inside the player's gesture, including the welcome button.
    if (!sound_on || !getAudio()) return;
    if (audio.state === "suspended") audio.resume();
    updateMusic();
}
window.flightFriendsUnlockAudio = unlockAudio;

function wakeAudio() {
    // Phones only let a page start sound inside the touch itself, not a frame later.
    if (!sound_on) return;
    unlockAudio();
}

function pointerDown(clientX, clientY) {
    fly_held = true;
    var place = toGamePosition(clientX, clientY);
    wakeAudio();
    mouseX = place[0];
    mouseY = place[1];
    events.push({type: "click", x: place[0], y: place[1]});
}

function pointerMove(clientX, clientY) {
    var place = toGamePosition(clientX, clientY);
    mouseX = place[0];
    mouseY = place[1];
    // Only furniture being dragged needs every move; everything else just reads mouseX and mouseY.
    if (park_open && (park_carrying !== null || park_held !== null || park_press !== null)) {
        events.push({type: "move", x: place[0], y: place[1]});
    }
}

function pointerUp(clientX, clientY) {
    // A release outside the game still counts, so dragged furniture is never stuck to the pointer.
    fly_held = false;
    var place = toGamePosition(clientX, clientY);
    wakeAudio();
    if (park_open) events.push({type: "up", x: place[0], y: place[1]});
}

if (window.PointerEvent) {
    canvas.addEventListener("pointerdown", function (event) {
        if (event.pointerType === "touch") isTouchScreen = true;
        if (event.button !== undefined && event.button !== 0) return;
        event.preventDefault();
        canvas.focus && canvas.focus();
        pointerDown(event.clientX, event.clientY);
    });
    canvas.addEventListener("pointermove", function (event) {
        pointerMove(event.clientX, event.clientY);
    });
    window.addEventListener("pointerup", function (event) {
        pointerUp(event.clientX, event.clientY);
    });
    // The phone took the touch away (a system swipe, a call): stop climbing.
    window.addEventListener("pointercancel", function () { fly_held = false; });
} else {
    canvas.addEventListener("touchstart", function (event) {
        isTouchScreen = true;
        event.preventDefault();
        var touch = event.changedTouches[0];
        pointerDown(touch.clientX, touch.clientY);
    });
    canvas.addEventListener("mousedown", function (event) {
        if (event.button === 0) pointerDown(event.clientX, event.clientY);
    });
    canvas.addEventListener("mousemove", function (event) {
        pointerMove(event.clientX, event.clientY);
    });
    canvas.addEventListener("touchmove", function (event) {
        event.preventDefault();
        pointerMove(event.changedTouches[0].clientX, event.changedTouches[0].clientY);
    });
    window.addEventListener("mouseup", function (event) { pointerUp(event.clientX, event.clientY); });
    window.addEventListener("touchend", function (event) {
        pointerUp(event.changedTouches[0].clientX, event.changedTouches[0].clientY);
    });
    window.addEventListener("touchcancel", function () { fly_held = false; });
}

function handleEvent(event) {
    if (share_open) return;  // The share window covers the game; it handles its own taps and keys.
    if (event.type === "click" && sound_button.contains(event.x, event.y)) {
        var account = window.flightFriendsAccount;
        if (account) account.openSettings();
        return;
    }
    if (handleLinkPage(event) || handleCharacterSelection(event)) return;
    if (handlePauseTap(event)) return;
    var crashButton = event.type === "click" ? getCrashButtonAt(event.x, event.y) : null;
    if (crashButton === "share" || (event.type === "key" && (event.key === "s" || event.key === "S") && game_over &&
                                    link_page_pet === null && !onCharacterScreen())) {
        openShare();
        return;
    }
    if (crashButton === "friends") {
        resetGame();  // The same as Esc: back to picking a friend, not another flight.
        return;
    }
    if (event.type === "key" && handleFlightKey(event.key)) return;
    if (event.type === "key") {
        if (event.key === "p" && started) togglePause();
        if (event.key === "c") useNewDog();
        // Space, or R on the crash screen, flies again; Esc goes back to picking a friend.
        if (event.key === " " || (event.key === "r" && game_over)) flapOrStart();
        if (event.key === "Escape" && !onCharacterScreen()) resetGame();
    }
    // A tap or click anywhere in flight works like the space bar, so phones can play too.
    if (event.type === "click" && !paused && !onCharacterScreen()) flapOrStart();
}

// -------------------------
// Loading and the main loop
// -------------------------

// -------------------------
// The home page, the pick-a-friend page, the other games and 宠物藏哪了
// -------------------------
var homeStage = "home", homeTransition = null;
// The pick-a-friend page: the plane waits in the middle of the sky with the chosen friend,
// the friends sit six to a page below it, and the big take-off button is at the bottom.
var FLIGHT_PREVIEW_X = 400, PICK_PLANE_Y = 146;
var PICK_PAGE_SIZE = 6;
var pickTitle = new Rect(262, 14, 276, 56);
var pickNamePlate = new Rect(232, 200, 336, 74);
var pickShelf = new Rect(24, 288, 752, 176);
var pickTiles = [];
for (var pickIndex = 0; pickIndex < PICK_PAGE_SIZE; pickIndex++) pickTiles.push(new Rect(82 + pickIndex * 108, 302, 96, 132));
var pickPrevious = new Rect(36, 334, 36, 68), pickNext = new Rect(728, 334, 36, 68);
var pickPage = null;  // null: the page with the chosen friend on it.
var pickTip = null;  // A short line in the name plate after a locked friend is tapped.
var flightAlbumCard = new Rect(24, 496, 200, 84);
var flightStartButton = new Rect(256, 488, 288, 92);
var pickProgress = new Rect(576, 510, 200, 48);
var pickHangarButton = new Rect(600, 108, 164, 72);

// The hangar: plane skins and trails bought with paw coins (flappybird/plane_skins.py).
var hangar_open = false, hangar_tab = "skins", hangar_skin = "red", hangar_trail = "none";
var hangar_note = null, hangar_bits = [], hangarPlane = null;
var hangarTitle = new Rect(262, 14, 276, 56);
var hangarPreview = new Rect(110, 84, 580, 200);
var hangarTabs = [new Rect(110, 296, 180, 48), new Rect(302, 296, 180, 48)];
var hangar_page = 0;
var hangarPrevious = new Rect(26, 388, 56, 72), hangarNext = new Rect(718, 388, 56, 72);
function getHangarPageSize() {
    // Up to five cards fit in one row; more than that go four to a page, with arrows.
    var count = getHangarItems().length;
    return count > 5 ? 4 : count;
}
function getHangarPageCount() {
    return Math.ceil(getHangarItems().length / getHangarPageSize());
}
function showHangarItem(id) {
    // Turn to the page that holds this item (the one in use, when the hangar opens).
    var index = getHangarItems().map(function (item) { return item.id; }).indexOf(id);
    hangar_page = index < 0 ? 0 : Math.floor(index / getHangarPageSize());
}
function getHangarCards() {
    // One card per item on this tab (null when it is on another page), the row centred.
    var count = getHangarItems().length, size = getHangarPageSize(), cards = [];
    hangar_page = Math.max(0, Math.min(hangar_page, getHangarPageCount() - 1));
    var first = hangar_page * size, shown = Math.min(size, count - first), left = 400 - (shown * 152 - 12) / 2;
    for (var index = 0; index < count; index++) {
        var slot = index - first;
        cards.push(slot >= 0 && slot < size ? new Rect(left + slot * 152, 356, 140, 136) : null);
    }
    return cards;
}
var hangarButton = new Rect(250, 510, 300, 70);
var home_display_pets = [];
var RESULTS_OFFSET_X = -86; // x=170..802 including shadows: center the whole group at 400.
var previewHomeWorld = null, previewHomeGround = null, homePlane = null;
var homeFly = new Rect(64, 430, 280, 64);
// The plane on the home page: its middle, and how many times bigger than in flight it is.
var HOME_PLANE_X = 206, HOME_PLANE_Y = 355, HOME_PLANE_SCALE = 2;
// Under the start button: the faces of up to four friends you have (tap one to fly with it)
// and a small "all" card that opens the whole pick-a-friend page.
var HOME_PILOT_CHIPS = 4;
var homePilotChips = [];
for (var homeChip = 0; homeChip < HOME_PILOT_CHIPS; homeChip++) homePilotChips.push(new Rect(64 + homeChip * 52, 506, 46, 54));
var homeAllPilots = new Rect(272, 506, 72, 54);
function getHomeChipTapArea(chip) {
    // On a phone the cards are small for a finger, so a tap counts from just under the start
    // button to the bottom of the screen, and halfway into the gap on each side.
    return new Rect(chip.x - 3, 498, chip.w + 6, 102);
}
// Tapping anywhere on the house, the pets in front of it or the speech bubble opens the
// door: players reach for the cute pets first, so those taps should not be wasted.
var homePark = new Rect(420, 300, 360, 244);
var homeParkHint = new Rect(452, 216, 308, 64);
var homeDoor = new Rect(632, 412, 72, 112);
var homeBack = new Rect(150, 18, 80, 44);
var homeGames = new Rect(608, 544, 176, 48);
var otherGamesPage = 0;
var otherGamesPrevious = new Rect(252, 510, 64, 36);
var otherGamesNext = new Rect(484, 510, 64, 36);
// Add future minigames here. The library renders and routes them automatically.
var MINI_GAMES = [
    {id: "snack_catch", title: ["接零食", "Snack Catch"], description: ["", ""], open: openCatch},
    {id: "hidden_pet", title: ["宠物藏哪了", "Where's My Pet?"], description: ["", ""], open: openBoxGame},
    {id: "pet_flip", title: ["宠物翻翻乐", "Pet Flip"], description: ["", ""], open: function () { openFlipGame(); }}
];
// FlightFriends Garden shell game, adapted from assignment07-yz11914/main.py.
var box_open = false, box_round = null;
var BOX_SLOTS = [160, 400, 640], BOX_COUNT = 18;
// Dogs visit in pairs while the boxes move. At most four at a time (five with the hidden pet),
// so the screen never gets crowded. They trot in from the edges in about two seconds however
// wide the screen is (seconds, a little different for each dog), so they meet up well before
// the boxes stop, and leave at the same pace.
var BOX_MOST_VISITORS = 4, BOX_VISITOR_ARRIVE = [1.8, 2.1];
// How long one swap of two boxes takes, and the short rest between swaps (milliseconds).
var BOX_SWAP_TIME = 320, BOX_SWAP_REST = 60;
// Paw coins for finding the pet. A round takes about 13 seconds, so always finding it pays about
// 23 coins a minute, the same as flying (PostHog, 7 days); guessing pays a third of that.
var BOX_COINS = 5;
var box_button = new Rect(284, 544, 232, 48);
var boxBackButton = new Rect(18, 18, 96, 44);
var boxGardenImage = new Image();
boxGardenImage.src = asset("preview/box-garden.png");
function boxAnimal() {
    return Math.floor(Math.random() * (PETS.length - 1)) + 1;
}
function boxEnter(stage) { box_round.stage = stage; box_round.since = ticks(); }
function openBoxGame() {
    box_open = true;
    box_round = {stage: "title", since: ticks(), world: ticks(), positions: BOX_SLOTS.slice(),
        target: 0, choice: null, pet: boxAnimal(), done: 0, swap: null, visitors: [], nextVisitor: 0};
}
function boxStart() {
    box_round.positions = BOX_SLOTS.slice();
    box_round.target = Math.floor(Math.random() * 3);
    box_round.choice = null; box_round.pet = boxAnimal();
    box_round.done = 0; box_round.swap = null; box_round.visitors = []; box_round.world = ticks(); box_round.visitorPairs = []; box_round.visitorWave = 0;
    box_round.nextVisitor = ticks() + 800 + Math.random() * 600;
    boxEnter("show");
}
function boxBeginSwap() {
    var a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3;
    box_round.swap = {a: a, b: b, from: box_round.positions.slice()};
    boxEnter("shuffle");
}
function updateBoxGame() {
    var r = box_round, now = ticks(), age = now - r.since;
    if (r.stage === "show" && age >= 2200) boxEnter("hide");
    else if (r.stage === "hide" && age >= 600) boxBeginSwap();
    else if (r.stage === "shuffle") {
        var t = Math.min(1, age / BOX_SWAP_TIME), ease = t*t*(3-2*t), q = r.swap;
        r.positions[q.a] = q.from[q.a] + (q.from[q.b]-q.from[q.a])*ease;
        r.positions[q.b] = q.from[q.b] + (q.from[q.a]-q.from[q.b])*ease;
        if (age >= BOX_SWAP_TIME) {
            r.positions[q.a] = q.from[q.b]; r.positions[q.b] = q.from[q.a];
            r.done++; boxEnter(r.done === BOX_COUNT ? "choose" : "pause");
        }
    } else if (r.stage === "pause" && age >= BOX_SWAP_REST) boxBeginSwap();
    if ((r.stage === "shuffle" || r.stage === "pause") && now >= r.nextVisitor && r.visitors.length + 2 <= BOX_MOST_VISITORS) {
        spawnBoxVisitorPair();
        r.nextVisitor = now + 1600 + Math.random()*500;
    }
    (r.visitorPairs || []).forEach(function(pair) {
        if (pair.phase === "approach") {
            var arrived = true;
            pair.members.forEach(function(v,i) {
                var goal = pair.center + (i===0?-42:42), step=v.speed/60;
                if (Math.abs(goal-v.x)>step) {v.x += Math.sign(goal-v.x)*step; arrived=false;}
                else v.x=goal;
            });
            if (arrived) {pair.phase="interact";pair.since=now;}
        } else if (pair.phase === "interact") {
            var elapsed=(now-pair.since)/1000;
            pair.members.forEach(function(v,i) {
                if (pair.action === "circle") {
                    var angle=elapsed*3+(i===0?Math.PI:0);
                    v.x=pair.center+Math.cos(angle)*44;
                    v.y=pair.ground+Math.sin(angle)*12;
                    v.dir=Math.sin(angle)>0?-1:1;
                } else v.dir=i===0?1:-1;
            });
            if (elapsed>2.2) {
                pair.phase="leave";
                pair.members.forEach(function(v,i) {v.dir=i===0?1:-1;v.y=pair.ground;});
            }
        } else pair.members.forEach(function(v) {v.x+=v.dir*v.speed/60;});
    });
    // They leave past the window's real edges (a wide screen shows more garden at each side).
    r.visitors = r.visitors.filter(function(v){return v.x>-SIDE-90&&v.x<WIDTH+SIDE+90;});
    r.visitorPairs = (r.visitorPairs || []).filter(function(pair) {
        return pair.members.some(function(v){return r.visitors.indexOf(v)>=0;});
    });
}
function spawnBoxVisitorPair() {
    var r=box_round;
    var choices=PETS.map(function(p,i){return i;}).filter(function(i) {
        return getParkKind(i)==="dog" && i!==r.pet && !r.visitors.some(function(v){return v.pet===i;});
    });
    if (choices.length<2) return;
    shuffle(choices);
    var wave=r.visitorWave++, layer=wave%2===0?"back":"front";
    var pair={phase:"approach",action:["play","sniff","circle"][wave%3],
        center:260+(wave%3)*140,ground:layer==="back"?476:574,layer:layer,members:[]};
    for(var i=0;i<2;i++) {
        // They walk in from just past the window's edges, not from the middle of a wide screen.
        var start=i===0?-SIDE-64:WIDTH+SIDE+64, goal=pair.center+(i===0?-42:42);
        var arrive=BOX_VISITOR_ARRIVE[0]+Math.random()*(BOX_VISITOR_ARRIVE[1]-BOX_VISITOR_ARRIVE[0]);
        var v={pet:choices[i],x:start,y:pair.ground,dir:i===0?1:-1,
            speed:Math.abs(goal-start)/arrive,pair:pair,side:i};  // Pixels a second.
        pair.members.push(v);r.visitors.push(v);
    }
    r.visitorPairs.push(pair);
}
function drawBoxVisitors(layer) {
    box_round.visitors.filter(function(v){return v.pair.layer===layer;})
        .sort(function(a,b){return a.y-b.y;}).forEach(function(v) {
            var pair=v.pair, action=pair.phase==="interact"?pair.action:"walk";
            // These are the park module's dog-to-dog play, sniff and circle frames.
            var rhythm=action==="play"?14:action==="sniff"?40:6;
            var frame=(Math.floor(ambient_frames/rhythm)+(action==="play"?v.side:0))%2;
            var pose=(action==="play"?"play":"walk")+frame;
            var hop=action==="play"&&frame===1?Math.abs(Math.sin((ticks()-pair.since)/180))*12:0;
            fillRect([91,140,64],Math.round(v.x)-30,v.y-6,60,8);
            boxPet(v.pet,v.x,v.y-hop,pose,v.dir,2);
        });
}

function handleBoxGame(event) {
    if (event.type === "key") {
        if (event.key === "Escape") box_open = false;
        else if ((event.key === " " || event.key === "Enter") && (box_round.stage === "title" || box_round.stage === "result")) boxStart();
        return true;
    }
    if (event.type === "click") {
        if (boxBackButton.contains(event.x,event.y)) { box_open=false; return true; }
        if ((box_round.stage === "title" || box_round.stage === "result") && box_button.contains(event.x,event.y)) {boxStart();return true;}
        if (box_round.stage === "choose") for (var i=0;i<3;i++) {
            if (new Rect(rboxX(i)-76, 410, 152, 116).contains(event.x,event.y)) {
                box_round.choice=i;boxEnter("result");finishBoxRound();break;
            }
        }
    }
    return true;
}
function finishBoxRound() {
    var found = box_round.choice === box_round.target;
    box_round.earned = found ? BOX_COINS : 0;
    coins += box_round.earned;
    saveProgress();
    track("box_finish", {found: found, coins_earned: box_round.earned, coins: coins});
}
function rboxX(i) {return Math.round(box_round.positions[i]);}
function boxPet(pet,x,y,pose,dir,scale) {
    drawCatchPet(pet,pose,dir<0,scale,x,y,false,false);
}
function drawBoxGame() {
    var r=box_round, age=ticks()-r.since;
    // The wide garden carries the hedge and fence on past both sides; the game's own garden
    // picture (plainer grass, so the boxes stand out) goes on top in the middle.
    if (SIDE && gardenPicture) drawScene(gardenPicture, "park/garden");
    if (boxGardenImage.complete && boxGardenImage.naturalWidth) screen.drawImage(boxGardenImage,0,0,800,600);
    else fillRect([142,198,166],0,0,800,600);
    drawBoxVisitors("back");
    var order=[0,1,2];
    if (r.stage==="shuffle" && r.swap) order.sort(function(a,b) {
        return (a===r.swap.b?1:a===r.swap.a?-1:0)-(b===r.swap.b?1:b===r.swap.a?-1:0);
    });
    order.forEach(function(i) {
        var x=Math.round(rboxX(i)/4)*4, y=410, lift=0;
        if (r.stage==="shuffle" && r.swap) {
            var arc=Math.sin(Math.min(age/BOX_SWAP_TIME,1)*Math.PI)*44;
            if (i===r.swap.a) y-=arc;
            if (i===r.swap.b) y+=arc;
        }
        if (i===r.target && r.stage==="show") lift=140;
        if (i===r.target && r.stage==="hide") lift=140*(1-Math.min(age/600,1));
        if (r.stage==="result" && (i===r.target||i===r.choice)) lift=140*Math.min(age/400,1);
        fillRect([91,140,64],x-72,520,144,12);
        // Reveal the pet continuously through the space below the moving box.
        // Closed boxes have their bottom below the pet's feet, so nothing leaks.
        var boxBottom = Math.round((y-lift)/4)*4 + 116;
        if (i===r.target && (r.stage==="show" || r.stage==="hide" || r.stage==="result")) {
            var walkPhase=(ticks()-r.world)/650;
            var px=x+Math.sin(walkPhase)*(r.stage==="result"?34:12);
            var walkingLeft=Math.cos(walkPhase)<0;
            screen.save();
            screen.beginPath();
            screen.rect(x-112,boxBottom,224,Math.max(0,524-boxBottom));
            screen.clip();
            fillRect([91,140,64],Math.round(px)-30,518,60,8);
            boxPet(r.pet,px,524,"walk"+Math.floor(ambient_frames/12)%2,walkingLeft?-1:1,2);
            screen.restore();
        }
        y=Math.round((y-lift)/4)*4;
        fillRect(INK,x-76,y,152,116);
        fillRect([189,132,75],x-72,y+4,144,108);
        fillRect([160,102,56],x+40,y+4,32,108);
        fillRect([241,209,146],x-12,y+4,24,108);
        fillRect(INK,x-76,y-16,152,20);
        fillRect([225,177,114],x-72,y-12,144,12);
        fillRect([255,229,172],x-12,y-12,24,12);
        fillRect([111,71,43],x-56,y+84,12,4);
        fillRect([111,71,43],x-40,y+84,12,4);
        if (r.stage==="choose" && new Rect(x-76,y,152,116).contains(mouseX,mouseY)) {
            fillRect(SUN,x-80,y-20,160,4);fillRect(SUN,x-80,y+116,160,4);
        }
        if (r.stage==="result" && i===r.target) {
            fillRect(RED,x-7,410-32-Math.floor(ambient_frames/12)%2*4,14,8);
            fillRect(RED,x-10,410-24-Math.floor(ambient_frames/12)%2*4,20,8);
        }
    });
    drawBoxVisitors("front");
    drawPixelPanel(new Rect(164,16,472,64),LEAF,INK,4);
    previewText(homeWords("宠物藏哪了", "WHERE'S MY PET?"),[400,48],3,CREAM,440);
    drawPixelPanel(new Rect(32,96,736,72),CREAM,INK,0);
    var message=r.stage==="title"?homeWords("看好宠物藏进哪个箱子，找对 +" + BOX_COINS + " 爪印币", "Follow the pet. Find its box: +" + BOX_COINS + " paw coins"):
        r.stage==="choose"?homeWords("宠物在哪个箱子？", "Choose one box."):
        r.stage==="result"?(r.choice===r.target?homeWords("找到了！+" + BOX_COINS + " 爪印币", "You found it! +" + BOX_COINS + " paw coins"):homeWords("在这里！再试一次", "It was here! Try again.")):
        homeWords("看仔细……", "Watch closely...");
    previewText(message,[400,132],2,INK,690);
    drawPixelPanel(boxBackButton,CREAM,INK,2);
    previewText(homeWords("返回", "Back"),boxBackButton.center(),2,INK,80);
    if(r.stage==="title"||r.stage==="result") {
        drawPixelPanel(box_button,LEAF,INK,3);
        previewText(r.stage==="title"?homeWords("开始", "Start"):homeWords("再玩一次", "Play again"),box_button.center(),2,CREAM,208);
    }
}

// ----- 宠物翻翻乐 (Pet Flip): turn two cards; the same pet twice is a pair. -----
// One round of 4 x 4 cards: eight of the pets, to be found before the time is up. The café and the cards come from
// tools/make_flip_scene.py, the pets' heads from tools/build_web.py.
var FLIP_ROWS = 4, FLIP_COLS = 4, FLIP_PAIRS = FLIP_ROWS * FLIP_COLS / 2;
var FLIP_CARD_W = 92, FLIP_CARD_H = 100, FLIP_GAP = 8, FLIP_LEFT = 204, FLIP_TOP = 128;
// Paw coins: 1 for a pair, 2 when it is the second (or later) pair in a row without a miss, and
// a bonus for finding them all in time. A round takes about a minute and pays about 16 coins, near the
// 23 a minute that flying pays (docs/economy-tuning.md).
var FLIP_PAIR_COINS = 1, FLIP_COMBO_COINS = 2, FLIP_ALL_COINS = 5;
var FLIP_TURN_MS = 220;    // One card turning over.
var FLIP_MISS_MS = 750;    // How long two different pets stay up before turning back.
var FLIP_CHEER_MS = 1100;  // How long the two pets watching laugh after a pair.
// The time for a whole round. Pretend players (docs/economy-tuning.md) usually need 30-50 seconds.
var FLIP_SECONDS = 60, FLIP_HURRY_SECONDS = 10;
var FLIP_TICK_MS = 250;    // The most one update may take off, so the clock waits while the page is hidden.
var FLIP_OVER_MS = 1600;   // When time is up, how long every card is shown before the panel comes.
var flip_open = false, flip_round = null, flip_pictures = null;
var FLIP_HEAD_W = 84, FLIP_HEAD_H = 60;  // One pet's pixel head in flip-heads.png.
var flipBackButton = new Rect(14, 14, 150, 48);
var flipRibbon = new Rect(236, 16, 328, 62);
var flipComboPlate = new Rect(sound_button.x - 140, 14, 128, 52);  // Just left of the settings button, as in Snack Catch.
var flipPanel = new Rect(190, 212, 420, 212);
var flipButton = new Rect(284, 344, 232, 52);
var flipTimeBar = new Rect(252, 60, 296, 8);      // In the ribbon, under the words.
var flipBoard = new Rect(660, 156, 104, 144);     // The inside of the café's blackboard, painted in the scene.
var FLIP_BLACKBOARD = [54, 66, 66], FLIP_CHALK = [206, 216, 204], FLIP_HURRY = [240, 168, 140];

function loadFlipPictures() {
    // Only fetched when the game (or its menu card) is first shown, so they never slow the first load.
    if (flip_pictures) return flip_pictures;
    flip_pictures = {};
    ["scene", "cards", "cover", "heads"].forEach(function (name) {
        flip_pictures[name] = new Image();
        flip_pictures[name].src = asset("preview/flip-" + name + ".png");
    });
    return flip_pictures;
}
function flipPictureReady(name) {
    var picture = loadFlipPictures()[name];
    return picture.complete && picture.naturalWidth > 0;
}

function openFlipGame() {
    loadFlipPictures();
    flip_open = true;
    flip_round = {stage: "title", cards: flipDeal(), fans: getHomeDisplayPets().slice(0, 2), first: null, second: null,
                  missAt: 0, cheerAt: -1e9, combo: 0, earned: 0, moves: 0, pops: [],
                  left: FLIP_SECONDS * 1000, ticking: false, tickedAt: ticks()};
    track("flip_open", {coins: coins});
}
function flipPetChoices() {
    // Every animal (never the human pilot), friends the player already has first.
    var animals = getPetOrder().filter(function (pet) { return getParkKind(pet) !== "human"; });
    var owned = animals.filter(function (pet) { return unlocked_pets[pet]; });
    var others = animals.filter(function (pet) { return !unlocked_pets[pet]; });
    shuffle(owned); shuffle(others);
    return owned.concat(others);
}
function flipDeal() {
    var pets = flipPetChoices().slice(0, FLIP_PAIRS);
    pets = pets.concat(pets);
    shuffle(pets);
    return pets.map(function (pet, index) {
        var row = Math.floor(index / FLIP_COLS), col = index % FLIP_COLS;
        return {pet: pet, rect: new Rect(FLIP_LEFT + col * (FLIP_CARD_W + FLIP_GAP), FLIP_TOP + row * (FLIP_CARD_H + FLIP_GAP),
                                         FLIP_CARD_W, FLIP_CARD_H),
                up: false, matched: false, showing: false, turnedAt: -1e9, matchedAt: 0};
    });
}
function flipStart() {
    var r = flip_round;
    r.cards = flipDeal(); r.first = null; r.second = null; r.missAt = 0; r.cheerAt = -1e9;
    r.combo = 0; r.moves = 0; r.earned = 0; r.pops = [];
    r.left = FLIP_SECONDS * 1000; r.ticking = false; r.tickedAt = ticks();
    r.stage = "play";
}
function flipPairsLeft() {
    return flip_round.cards.filter(function (card) { return !card.matched; }).length / 2;
}
function flipFaceUp(card) { return card.up || card.matched; }
function flipPay(amount) {
    coins += amount;
    flip_round.earned += amount;
}
function flipMatch(a, b) {
    var r = flip_round, now = ticks();
    a.matched = b.matched = true;
    a.matchedAt = b.matchedAt = r.cheerAt = now;
    r.combo += 1;
    var pay = r.combo >= 2 ? FLIP_COMBO_COINS : FLIP_PAIR_COINS;
    flipPay(pay);
    r.pops.push({text: "+" + pay, x: b.rect.centerx(), y: b.rect.y, born: now});
    playSound("good_food");
    if (flipPairsLeft() === 0) {
        flipPay(FLIP_ALL_COINS);
        flipEnd("done");
    }
}
function flipEnd(stage) {
    // "done": every pair was found in time. "over": the time ran out first.
    var r = flip_round;
    r.stage = stage;
    r.endedAt = ticks();
    r.ticking = false;
    saveProgress();
    playSound(stage === "done" ? "new_friend" : "lose_heart");
    track("flip_finish", {won: stage === "done", pairs: FLIP_PAIRS - flipPairsLeft(), seconds: flipSecondsUsed(),
                          moves: r.moves, coins_earned: r.earned, coins: coins});
}
function flipSecondsLeft() { return Math.ceil(flip_round.left / 1000); }
function flipSecondsUsed() { return FLIP_SECONDS - flipSecondsLeft(); }
function flipTick(now) {
    // The clock starts with the first card, and only counts the time the game is really shown.
    var r = flip_round, before = flipSecondsLeft();
    var passed = Math.min(now - r.tickedAt, FLIP_TICK_MS);
    r.tickedAt = now;
    if (!r.ticking) return;
    r.left = Math.max(0, r.left - passed);
    if (before > FLIP_HURRY_SECONDS && flipSecondsLeft() <= FLIP_HURRY_SECONDS) playSound("chime");
    if (r.left > 0) return;
    r.first = null; r.second = null;
    r.cards.forEach(function (card) { card.up = true; });  // Show where the others were.
    flipEnd("over");
}
function flipTap(card) {
    var r = flip_round;
    if (r.second || flipFaceUp(card)) return;
    card.up = true;
    r.ticking = true;
    playSound("pet_tap");
    if (!r.first) { r.first = card; return; }
    r.moves += 1;
    if (r.first.pet === card.pet) {
        var first = r.first;
        r.first = null;
        flipMatch(first, card);
    } else {
        r.second = card;
        r.missAt = ticks() + FLIP_MISS_MS;
        r.combo = 0;
    }
}
function updateFlipGame() {
    var r = flip_round, now = ticks();
    flipTick(now);
    if (r.second && now >= r.missAt) {
        r.first.up = false; r.second.up = false;
        r.first = null; r.second = null;
        playSound("creak");
    }
    r.cards.forEach(function (card) {
        var wanted = flipFaceUp(card);
        if (wanted !== card.showing) { card.showing = wanted; card.turnedAt = now; }
    });
    r.pops = r.pops.filter(function (pop) { return now - pop.born < 900; });
}
function leaveFlipGame() {
    if (flip_round && flip_round.earned) saveProgress();
    flip_open = false;
}
function flipPanelShown() {
    // The last pair (or the cards not found) is seen first; then the panel comes up over the cards.
    var r = flip_round;
    if (r.stage === "done") return ticks() - r.endedAt >= FLIP_CHEER_MS;
    if (r.stage === "over") return ticks() - r.endedAt >= FLIP_OVER_MS;
    return r.stage === "title";
}
function handleFlipGame(event) {
    var r = flip_round;
    if (event.type === "key") {
        if (event.key === "Escape") leaveFlipGame();
        else if ((event.key === " " || event.key === "Enter") && flipPanelShown()) flipStart();
        return true;
    }
    if (event.type !== "click") return true;
    if (flipBackButton.contains(event.x, event.y)) leaveFlipGame();
    else if (flipPanelShown()) { if (flipButton.contains(event.x, event.y)) flipStart(); }
    else if (r.stage === "play") r.cards.forEach(function (card) {
        if (card.rect.contains(event.x, event.y)) flipTap(card);
    });
    return true;
}

function drawFlipCard(card) {
    var r = flip_round, now = ticks(), rect = card.rect;
    var turn = Math.min(1, (now - card.turnedAt) / FLIP_TURN_MS);
    var face = turn < 0.5 ? !card.showing : card.showing;
    var squeeze = Math.max(0.1, Math.abs(1 - 2 * turn));
    var hovered = !isTouchScreen && r.stage === "play" && !r.second && !flipFaceUp(card) && rect.contains(mouseX, mouseY);
    // A found card hops once. Everything moves in whole 4-pixel steps, like the scene.
    var since = card.matched ? (now - card.matchedAt) / 320 : 1;
    var hop = since < 1 ? Math.round(Math.sin(since * Math.PI) * 3) * 4 : 0;
    var w = Math.round(FLIP_CARD_W * squeeze / 8) * 8 + 4, y = rect.y - hop - (hovered ? 4 : 0);
    if (w > FLIP_CARD_W) w = FLIP_CARD_W;
    var x = rect.centerx() - w / 2;
    if (!flipPictureReady("cards")) { fillStepped(screen, new Rect(x, y, w, FLIP_CARD_H), INK); return; }
    var cell = !face ? 0 : card.matched ? 2 : 1;  // back, face, found
    screen.imageSmoothingEnabled = false;
    screen.drawImage(flip_pictures.cards, cell * FLIP_CARD_W, 0, FLIP_CARD_W, FLIP_CARD_H, x, y, w, FLIP_CARD_H);
    if (hovered) {
        fillRect(SUN, x + 4, y, w - 8, 4); fillRect(SUN, x + 4, y + FLIP_CARD_H - 4, w - 8, 4);
        fillRect(SUN, x, y + 4, 4, FLIP_CARD_H - 8); fillRect(SUN, x + w - 4, y + 4, 4, FLIP_CARD_H - 8);
    }
    if (!face || w < FLIP_CARD_W) return;  // Mid-turn the head and name would be too thin to read.
    if (flipPictureReady("heads")) screen.drawImage(flip_pictures.heads, card.pet * FLIP_HEAD_W, 0, FLIP_HEAD_W, FLIP_HEAD_H,
                                                    x + 4, y + 4, FLIP_HEAD_W, FLIP_HEAD_H);
    drawFittedText(getPetName(card.pet), [x + 46, y + 82], 80, INK, 2);
    if (card.matched) blitCentered(getSprite("heart", 0, 4), x + 80, y + 10);
}
function drawFlipFans() {
    // The player's own pets watch from the two stools at the counter.
    var r = flip_round, now = ticks();
    var cheering = r.stage === "done" || now - r.cheerAt < FLIP_CHEER_MS;
    r.fans.forEach(function (pet, number) {
        var frame = Math.floor(ambient_frames / (cheering ? 10 : 30)) % 2;
        drawCatchPet(pet, (cheering ? "happy" : "sit") + frame, number === 1, 2,
                     number ? 712 : 88, cheering && frame ? 532 : 540, false, false);
    });
}
function drawFlipClock() {
    // While playing, the menu on the blackboard makes room for a chalk clock with the seconds left.
    var r = flip_round, seconds = flipSecondsLeft();
    var hurry = seconds <= FLIP_HURRY_SECONDS;
    var blink = hurry && r.ticking && Math.floor(r.left / 250) % 2 === 0;
    var chalk = blink ? FLIP_HURRY : FLIP_CHALK, x = flipBoard.centerx() - 20, y = flipBoard.y + 8;
    fillRect(FLIP_BLACKBOARD, flipBoard.x, flipBoard.y, flipBoard.w, flipBoard.h);
    fillRect(chalk, x + 16, y - 4, 8, 4);
    fillRect(chalk, x + 12, y, 16, 4); fillRect(chalk, x + 12, y + 36, 16, 4);
    fillRect(chalk, x, y + 12, 4, 16); fillRect(chalk, x + 36, y + 12, 4, 16);
    [[4, 8], [8, 4], [28, 4], [32, 8], [4, 28], [8, 32], [28, 32], [32, 28]].forEach(function (corner) {
        fillRect(chalk, x + corner[0], y + corner[1], 4, 4);
    });
    // One hand, a quarter further round each second: up, right, down, left.
    var hand = [[16, 8, 8, 12], [20, 16, 12, 8], [16, 20, 8, 12], [8, 16, 12, 8]][(FLIP_SECONDS - seconds) % 4];
    fillRect(chalk, x + hand[0], y + hand[1], hand[2], hand[3]);
    drawText(String(seconds), 5, [flipBoard.centerx(), flipBoard.y + 84], hurry ? FLIP_HURRY : FLIP_CHALK);
    drawFittedText(homeWords("秒", "sec"), [flipBoard.centerx(), flipBoard.y + 128], 96, FLIP_CHALK, 2);
}
function drawFlipTimeBar() {
    var r = flip_round, hurry = flipSecondsLeft() <= FLIP_HURRY_SECONDS;
    var w = Math.ceil(flipTimeBar.w * r.left / (FLIP_SECONDS * 1000) / 4) * 4;
    fillRect(FOREST, flipTimeBar.x, flipTimeBar.y, flipTimeBar.w, flipTimeBar.h);
    fillRect(hurry ? FLIP_HURRY : SUN, flipTimeBar.x, flipTimeBar.y, w, flipTimeBar.h);
}
function flipPanelWords() {
    // Title, two lines and the button of the panel.
    var r = flip_round, coinsWon = homeWords("得到 +" + r.earned + " 爪印币", "+" + r.earned + " paw coins");
    if (r.stage === "done") return [
        homeWords("全部找到了！", "You found them all!"),
        homeWords("用了 " + flipSecondsUsed() + " 秒，翻了 " + r.moves + " 次", flipSecondsUsed() + " seconds, " + r.moves + " turns"),
        coinsWon, homeWords("再玩一次", "Play again")];
    if (r.stage === "over") return [
        homeWords("时间到！", "Time's up!"),
        homeWords("找到了 " + (FLIP_PAIRS - flipPairsLeft()) + " / " + FLIP_PAIRS + " 对",
                  (FLIP_PAIRS - flipPairsLeft()) + " / " + FLIP_PAIRS + " pairs found"),
        coinsWon, homeWords("再试一次", "Try again")];
    return [
        homeWords("找出一样的宠物", "Find the same pets"),
        homeWords("限时 " + FLIP_SECONDS + " 秒，全部找齐 +" + FLIP_ALL_COINS, "All " + FLIP_PAIRS + " pairs in " + FLIP_SECONDS + " seconds: +" + FLIP_ALL_COINS),
        homeWords("配对 +" + FLIP_PAIR_COINS + "，连对每对 +" + FLIP_COMBO_COINS + " 爪印币",
                  "A pair +" + FLIP_PAIR_COINS + ", in a row +" + FLIP_COMBO_COINS + " each"),
        homeWords("开始", "Start")];
}
function drawFlipGame() {
    var r = flip_round, now = ticks(), playing = r.stage !== "title";
    if (flipPictureReady("scene")) {
        // 320 more pixels of café on each side, for wide screens.
        screen.imageSmoothingEnabled = false;
        screen.drawImage(flip_pictures.scene, -WIDE_SCENE_SIDE, 0, WIDTH + 2 * WIDE_SCENE_SIDE, HEIGHT);
        wideSceneShown = true;
    } else fillRect([218, 158, 128], 0, 0, WIDTH, HEIGHT);
    if (playing) drawFlipClock();
    drawFlipFans();
    r.cards.forEach(drawFlipCard);
    r.pops.forEach(function (pop) {
        var age = (now - pop.born) / 900;
        drawFittedText(pop.text, [pop.x, Math.round((pop.y - 4 - age * 28) / 4) * 4], 120, SUN, 3, INK);
    });
    var back = flipBackButton.move(0, flipBackButton.contains(mouseX, mouseY) ? -2 : 0);
    drawPixelPanel(back, CREAM, INK, 6);
    drawFittedText(tr(isTouchScreen ? "back_touch" : "back_esc"), back.center(), back.w - 12);
    drawPixelPanel(flipRibbon, LEAF, INK, 6);
    var found = FLIP_PAIRS - flipPairsLeft();
    drawFittedText(playing ? homeWords("找到 " + found + " / " + FLIP_PAIRS + " 对", found + " / " + FLIP_PAIRS + " pairs")
                                      : homeWords("宠物翻翻乐", "PET FLIP"),
                   [400, playing ? 40 : 47], flipRibbon.w - 24, CREAM, 3);
    if (playing) drawFlipTimeBar();
    drawPixelPanel(flipComboPlate, CREAM, INK, 6);
    drawFittedText(homeWords("连对 ×", "Combo ×") + r.combo, flipComboPlate.center(), flipComboPlate.w - 20,
                   r.combo >= 2 ? RED : INK, 2);
    if (!flipPanelShown()) return;
    var hovered = flipButton.contains(mouseX, mouseY), words = flipPanelWords();
    drawPixelPanel(flipPanel, CREAM, INK, 6);
    drawFittedText(words[0], [400, 248], 380, r.stage === "over" ? DARK_RED : FOREST, 3);
    drawFittedText(words[1], [400, 290], 380, INK, 2);
    drawFittedText(words[2], [400, 320], 380, INK, 2);
    var button = flipButton.move(0, hovered ? -3 : 0);
    drawPixelPanel(button, hovered ? SUN : LEAF, INK, 4);
    drawFittedText(words[3], button.center(), 200, hovered ? INK : CREAM, 2);
}

function homeWords(zh, en) { return language === "en" ? en : zh; }
function getHomeDisplayPets() {
    // Stable saved IDs; every candidate must still be an actually unlocked animal.
    var result = [];
    function add(id) {
        if (!Object.prototype.hasOwnProperty.call(PET_INDEX_BY_ID, id)) return;
        var index = PET_INDEX_BY_ID[id];
        if (result.length < 3 && unlocked_pets[index] && getParkKind(index) !== "human" && result.indexOf(index) < 0) result.push(index);
    }
    home_display_pets.forEach(add);
    // Old saves did not record the original gift IDs. Only use owned animals as fallback.
    add("erbao");
    getPetOrder().forEach(function (pet) { add(PETS[pet].id); });
    return result;
}

function previewPet(id, pose, x, bottom, scale, left) {
    var index = -1;
    for (var i = 0; i < PETS.length; i++) if (PETS[i].id === id) index = i;
    if (index < 0 || !unlocked_pets[index] || getParkKind(index) === "human") return;
    drawCatchPet(index, pose, !!left, scale, Math.round(x), Math.round(bottom + 6), false, false);
}
function previewText(text, center, scale, color, width) {
    drawFittedText(text, center, width || 760, color || INK, scale || 2);
}
function drawHomePaw(x, y, color) {
    // Four toes and a stepped central pad: real pixel clusters, no text glyph or emoji.
    [[-14,-6,6,8],[-6,-12,6,8],[2,-12,6,8],[10,-6,6,8],
     [-8,2,16,4],[-12,6,24,8],[-8,14,16,4]].forEach(function (r) {
        fillRect(color, x+r[0], y+r[1], r[2], r[3]);
    });
}
function drawHomeController(x, y) {
    fillRect(FOREST,x-16,y-10,32,20);fillRect(FOREST,x-20,y-6,40,16);
    fillRect(CREAM,x-12,y-6,4,12);fillRect(CREAM,x-16,y-2,12,4);
    fillRect(RED,x+6,y-5,5,5);fillRect(SUN,x+12,y+2,5,5);
}

function drawHomeDoor(openAmount, hovered) {
    fillRect([66,56,41], 632, 412, 72, 112);
    fillRect([153,108,65], 636, 416, 64, 104);
    fillRect([246,207,136], 640, 420, 56, 100);
    fillRect([188,133,84], 640, 494, 56, 26);
    var width = Math.max(4, Math.round(56 * (1 - openAmount) / 4) * 4);
    var left = 696 - width;
    fillRect([125,82,48], left, 420, width, 100);
    if (width > 8) fillRect([190,136,80], left + 4, 424, width - 8, 92);
    if (width > 24) {
        fillRect([213,159,97], left + 8, 428, width - 16, 30);
        fillRect([174,119,67], left + 8, 478, width - 16, 32);
        fillRect(hovered ? CREAM : SUN, left + width - 14, 464, 6, 6);
    }
}

// The game's name as the home page logo: the name in the player's language, and under it
// the other name in spaced capitals between two short lines, with a paw print in the middle.
function drawSpacedText(text, scale, x, y, color, gap, align, measureOnly) {
    // Capitals with air between the letters, the way brand names are often set.
    var letters = Array.from(text), total = 0, pieces = letters.map(function (letter) {
        return letter === " " ? null : renderGameText(letter, scale, color);
    });
    pieces.forEach(function (piece, index) {
        total += (piece ? piece.width : 3 * scale) + (index ? gap : 0);
    });
    if (measureOnly) return total;
    var left = align === "left" ? x : Math.round(x - total / 2);
    pieces.forEach(function (piece) {
        if (piece) screen.drawImage(piece, left, Math.round(y - piece.height / 2));
        left += (piece ? piece.width : 3 * scale) + gap;
    });
    return total;
}

function drawTinyPaw(x, y, color) {
    // A paw print about 12 pixels wide: four toes and a pad.
    [[-6,-5,3,3],[-2,-8,3,3],[2,-8,3,3],[6,-5,3,3],[-3,-2,7,2],[-4,0,9,3],[-2,3,5,1]].forEach(function (r) {
        fillRect(color, x + r[0], y + r[1], r[2], r[3]);
    });
}

function drawLogoSubtitle(text, x, y, color) {
    // The other name split in half, with a little paw print in the middle.
    var words = text.indexOf(" ") >= 0 ? text.split(" ") : [text.slice(0, text.length / 2), text.slice(text.length / 2)];
    var gap = /[㐀-鿿]/.test(text) ? 6 : 3;
    var leftW = drawSpacedText(words[0], 2, 0, 0, color, gap, "left", true);
    var rightW = drawSpacedText(words[1], 2, 0, 0, color, gap, "left", true);
    var pawRoom = 28, total = leftW + pawRoom + rightW, left = Math.round(x - total / 2);
    drawSpacedText(words[0], 2, left, y, color, gap, "left");
    drawTinyPaw(left + leftW + pawRoom / 2, y + 1, RED);
    drawSpacedText(words[1], 2, left + leftW + pawRoom, y, color, gap, "left");
    return total;
}

function drawTitleWithShadow(text, center, scale, face) {
    // Light letters with a dark edge and one soft see-through shadow below.
    screen.save();
    screen.globalAlpha = 0.22;
    drawText(text, scale, [center[0], center[1] + scale + 1], INK, INK);
    screen.restore();
    drawText(text, scale, center, face, INK);
}

var LOGO_DROP = 28;  // Pixels the home logo sits lower than the very top.

// The English logo is two lines in the game's own pixel font: FLUFFY in cream on top and
// PILOTS in red under it. The letters are never changed. 二宝 in a leather flying cap and blue
// goggles peeks out from behind the first F, both front paws hanging over its top edge, and two
// black paw prints walk away from the last Y. (After the user's reference picture, 2026-11-19.)
// Her pictures are made from her own park picture by tools/make_logo_puppy.py, so the fur and
// the pixel size match the 二宝 on the home screen.
var LOGO_PARTS = {paw: ["..k.k..", "..k.k..", "k.....k", "k.kkk.k", ".kkkkk.", ".kkkkk.", "..kkk.."]};
var LOGO_PART_COLORS = {k: INK};
var logoPuppyHead = new Image(), logoPuppyPaw = new Image();
logoPuppyHead.src = asset("preview/logo-puppy-head.png");
logoPuppyPaw.src = asset("preview/logo-puppy-paw.png");
var LOGO_LINE_TIGHTEN = 8;           // Pixels PILOTS moves up toward FLUFFY.
var LOGO_PUPPY_SCALE = 0.23;          // A little smaller than 二宝 on the home screen.
var LOGO_PUPPY_PAWS_X = [-61, 61];    // Her two paws, left and right of the middle of her face.
var LOGO_PUPPY_PAW_OVER = 14;         // Each paw just covers the F's top outline, so the F stays whole.
var logoLetterCache = {};

function drawLogoPart(rows, x, y, unit, mirror) {
    rows.forEach(function (row, r) {
        for (var c = 0; c < row.length; c++) {
            var key = row[mirror ? row.length - 1 - c : c];
            if (LOGO_PART_COLORS[key]) fillRect(LOGO_PART_COLORS[key], x + c * unit, y + r * unit, unit, unit);
        }
    });
}

function logoLetterBoxes(text, scale) {
    // Where each letter's painted pixels are inside the rendered word, found by looking at
    // the picture itself, so the ear and paws line up with the real font.
    var key = text + "|" + scale;
    if (logoLetterCache[key]) return logoLetterCache[key];
    var label = renderGameText(text, scale, CREAM, INK);
    var pixels = label.getContext("2d").getImageData(0, 0, label.width, label.height).data;
    var boxes = [];
    for (var i = 0; i < text.length; i++) {
        var from = i ? renderGameText(text.slice(0, i), scale, CREAM, INK).width - 2 * scale : 0;
        var to = renderGameText(text.slice(0, i + 1), scale, CREAM, INK).width;
        var box = null;
        for (var x = Math.max(0, from); x < Math.min(label.width, to); x++) {
            for (var y = 0; y < label.height; y++) {
                if (pixels[(y * label.width + x) * 4 + 3] < 128) continue;
                if (!box) box = {x0: x, x1: x, y0: y, y1: y};
                box.x0 = Math.min(box.x0, x); box.x1 = Math.max(box.x1, x);
                box.y0 = Math.min(box.y0, y); box.y1 = Math.max(box.y1, y);
            }
        }
        boxes.push(box);
    }
    logoLetterCache[key] = {boxes: boxes, width: label.width, height: label.height};
    return logoLetterCache[key];
}

function logoPictureReady(picture) { return picture.complete && picture.naturalWidth > 0; }

function drawEnglishLogo(top) {
    var scale = 6;
    while (scale > 4 && renderGameText("FLUFFY", scale, CREAM, INK).width > 240) scale -= 1;
    var small = scale - 1, size = LOGO_PUPPY_SCALE;
    var h1 = renderGameText("FLUFFY", scale, CREAM, INK).height, h2 = renderGameText("PILOTS", small, RED, INK).height;
    var found = logoLetterBoxes("FLUFFY", scale), f = found.boxes[0], y = found.boxes[5];
    // Room above FLUFFY for her head, which sits right on top of the F.
    var headW = Math.round(logoPuppyHead.naturalWidth * size), headH = Math.round(logoPuppyHead.naturalHeight * size);
    // Centre each word by its letters, not by its picture (the shadow makes the picture wider
    // on the right, which pushed the words a few pixels left of the middle).
    var found2 = logoLetterBoxes("PILOTS", small);
    function letterMiddle(word) { return Math.round(word.width / 2 - (word.boxes[0].x0 + word.boxes[word.boxes.length - 1].x1) / 2); }
    var line1 = [400 + letterMiddle(found), top + headH - f.y0 + Math.floor(h1 / 2)];
    // PILOTS sits close under FLUFFY so the two lines read as one name.
    var line2 = [400 + letterMiddle(found2), line1[1] + Math.floor(h1 / 2) + Math.floor(h2 / 2) - scale - LOGO_LINE_TIGHTEN];
    var left = line1[0] - Math.floor(found.width / 2), up = line1[1] - Math.floor(found.height / 2);
    var faceX = left + Math.round((f.x0 + f.x1) / 2), edge = up + f.y0;
    var headX = faceX - Math.round(headW / 2);
    // Head first, so the F covers her chin: she is behind the letter, looking over it.
    if (logoPictureReady(logoPuppyHead)) {
        screen.imageSmoothingEnabled = true;
        screen.drawImage(logoPuppyHead, headX, edge - headH + 2, headW, headH);
        screen.imageSmoothingEnabled = false;
    }
    drawTitleWithShadow("FLUFFY", line1, scale, CREAM);
    drawTitleWithShadow("PILOTS", line2, small, RED);
    // Then her paws, in front of the F, hanging over its top edge.
    if (logoPictureReady(logoPuppyPaw)) {
        var pawW = Math.round(logoPuppyPaw.naturalWidth * size), pawH = Math.round(logoPuppyPaw.naturalHeight * size);
        screen.imageSmoothingEnabled = true;
        LOGO_PUPPY_PAWS_X.forEach(function (x) {
            screen.drawImage(logoPuppyPaw, faceX + Math.round(x * size) - Math.round(pawW / 2),
                             edge + Math.round(LOGO_PUPPY_PAW_OVER * size) - pawH, pawW, pawH);
        });
        screen.imageSmoothingEnabled = false;
    }
    // Two paw prints step up and away right next to the Y.
    var paw = Math.max(2, Math.round(scale * 0.6));
    drawLogoPart(LOGO_PARTS.paw, left + y.x1 + paw, up + y.y1 - 7 * paw, paw);
    drawLogoPart(LOGO_PARTS.paw, left + y.x1 + 6 * paw, up + y.y1 - 15 * paw, paw);
    return line2[1] + Math.floor(h2 / 2);
}

function drawHomeLogo() {
    // The logo is the same in Chinese and in English: FLUFFY / PILOTS with 二宝, and
    // "— 飞行搭档 —" under it. Only the buttons and words around it change language.
    var bottom = drawEnglishLogo(LOGO_DROP);
    var line = drawLogoSubtitle("飞行搭档", 400, bottom + 13, INK);
    fillRect(INK, 400 - line / 2 - 42, bottom + 12, 28, 2);
    fillRect(INK, 400 + line / 2 + 14, bottom + 12, 28, 2);
}

function getHomePilots() {
    // Friends you have, in the album's order. A friend picked on the whole page takes the
    // last place, so the chosen one always shows here.
    var owned = getPetOrder().filter(function (pet) { return unlocked_pets[pet]; });
    var shown = owned.slice(0, HOME_PILOT_CHIPS);
    if (shown.indexOf(selected_character) < 0 && unlocked_pets[selected_character]) shown[shown.length - 1] = selected_character;
    return shown;
}

function drawHomePilots() {
    var now = ticks();
    getHomePilots().forEach(function (pet, index) {
        var rect = homePilotChips[index], selected = pet === selected_character;
        var hovered = !selected && rect.contains(mouseX, mouseY) && !isTouchScreen;
        var box = rect.move(0, selected ? -4 : hovered ? -2 : 0);
        drawPixelPanel(box, selected ? SUN : CREAM, selected ? FOREST : INK, selected ? 3 : 2);
        // The chosen friend's face does a small happy hop now and then, as on the pick page.
        var hop = selected && Math.floor(now / 140) % 12 === 0 ? 2 : 0;
        var face = getFittedPortrait(pet, 40, 38);
        drawPicture(face, Math.round(box.centerx() - W(face) / 2), Math.round(box.centery() - H(face) / 2) - hop);
    });
    var hovered = homeAllPilots.contains(mouseX, mouseY) && !isTouchScreen;
    var all = homeAllPilots.move(0, hovered ? -2 : 0);
    drawPixelPanel(all, hovered ? SUN : CREAM, INK, 2);
    previewText(homeWords("全部", "All"), [all.centerx(), all.y + 18], 2, INK, all.w - 12);
    previewText(countKeys(unlocked_pets) + "/" + PETS.length, [all.centerx(), all.y + 40], 1, FOREST, all.w - 12);
}

function chooseHomePilot(step) {
    // The arrow keys move between the friends you have.
    var owned = getPetOrder().filter(function (pet) { return unlocked_pets[pet]; });
    choosePickPet(owned[pmod(owned.indexOf(selected_character) + step, owned.length)]);
}

function getHomePlaneY() {
    return HOME_PLANE_Y + Math.sin(ticks() / 1000 * 3) * 4;
}

// Take off straight from the home page. In under a second the big plane rises to flying height
// and shrinks to flying size, and then the player is flying. The house and the pets stay
// behind on the grass and scroll away with it, behind the pillars, and the first pillar comes
// later than usual, so there is open sky to practise a few taps (with the beginner's hint).
//   hand_over: seconds until the player flies; speed_up: seconds for the world to reach flying
//   speed; ui_fade / picture_fade: seconds for the buttons / the home picture around the
//   house to fade; free_sky: how much farther away the first pillar starts than usual (pixels).
var HOME_TAKE_OFF = {hand_over: .8, speed_up: .6, ui_fade: .35, picture_fade: .6, free_sky: 670};
var homeGroundTrail = null;  // The house and pets left behind on the ground after a take-off.
// The house stands on the near grass and trees, so it moves at their speed (blitWrapped's 0.4 in
// drawBackground). At the full world speed it slid across the grass like it was on ice.
var HOME_HOUSE_SCROLL = 0.4;

function beginHomeTakeOff() {
    if (homeTransition) return;
    homeTransition = {kind: "fly", since: ticks(), fromHome: true, fromY: getHomePlaneY(), fromX: HOME_PLANE_X - homeShift};
    // The picture and the shift it starts from: the flight takes over before the trail is gone.
    homeGroundTrail = {since: ticks(), fromScroll: world_scroll, home: getHomePicture(), shift: homeShift};
}

function smooth(amount) {
    // 0 to 1, starting and ending gently.
    var t = Math.min(1, Math.max(0, amount));
    return t * t * (3 - 2 * t);
}

function getHomeLaunchY(seconds) {
    var from = homeTransition.fromY;
    return from + (300 - from) * smooth(seconds / HOME_TAKE_OFF.hand_over);
}

function getHomeLaunchPose(seconds) {
    var plan = HOME_TAKE_OFF, along = smooth(seconds / plan.hand_over);
    var y = getHomeLaunchY(seconds);
    // The nose follows the climb, then lines up with the tilt of the first flap.
    var speed = getHomeLaunchY(seconds + 1 / 60) - y;
    var lineUp = smooth((seconds - (plan.hand_over - .25)) / .25);
    return {progress: Math.min(1, seconds / plan.hand_over), camera: 0,
            x: homeTransition.fromX + (bird_x - homeTransition.fromX) * along, y: y,
            scale: HOME_PLANE_SCALE + (1 - HOME_PLANE_SCALE) * along,
            tilt: speed * plane_tilt_per_speed * (1 - lineUp) + jump_strength * plane_tilt_per_speed * lineUp};
}

function drawHomeGroundTrail() {
    // Drawn with the world, in flight too: the house moves with the grass it stands on, until it
    // has gone past the left edge.
    if (!homeGroundTrail) return;
    var scrolled = (world_scroll - homeGroundTrail.fromScroll) * HOME_HOUSE_SCROLL;
    if (scrolled > WIDTH + SIDE + 120) { homeGroundTrail = null; return; }
    // The rest of the home picture (its sky, sun, path and fence) fades where it is.
    var time = (ticks() - homeGroundTrail.since) / 1000;
    var picture = 1 - smooth(time / HOME_TAKE_OFF.picture_fade);
    if (picture > 0) {
        screen.save();
        screen.globalAlpha = picture;
        var home = homeGroundTrail.home;
        var rest = getHomePictureWithoutHouse(home, homeGroundTrail.shift);
        screen.drawImage(rest, home.left, 0, (rest.naturalWidth || rest.width) * 600 / (rest.naturalHeight || rest.height), 600);
        screen.restore();
    }
    // The home page is drawn twice as big as the flight. While the plane shrinks to flying size,
    // the house and the pets shrink the same way around the foot of the steps, which stays on
    // the flight's ground line, so they end up the size of the trees and deer around them.
    var zoom = 1 + (1 / HOME_PLANE_SCALE - 1) * smooth(time / HOME_TAKE_OFF.hand_over);
    var foot = HOME_HOUSE_FOOT;
    screen.save();
    screen.translate(foot[0] + homeGroundTrail.shift - Math.round(scrolled), foot[1]);
    screen.scale(zoom, zoom);
    screen.translate(-foot[0], -foot[1]);
    // A soft shadow on the grass, so the house stands on the ground.
    screen.fillStyle = "rgba(38,64,30,.28)";
    screen.fillRect(foot[0] - 160, foot[1] - 6, 320, 10);
    screen.fillRect(foot[0] - 144, foot[1] + 4, 288, 6);
    drawHomeScene(0, true);
    screen.restore();
}

function getLaunchSeconds() {
    return Math.max(0, (ticks() - homeTransition.since) / 1000);
}

function drawPreviewHome(withUI, transitionTime) {
    drawHomeScene(transitionTime);
    drawHomePlane();
    if (withUI) drawHomeUI();
}

function drawHomePlane() {
    var plane = homePlane = makePlaneSprite(true, homePlane, HOME_PLANE_SCALE);
    // Logical display size is fixed; backing pixels only raise image fidelity on Retina screens.
    screen.save();
    screen.imageSmoothingEnabled = false;
    screen.drawImage(plane, Math.round(HOME_PLANE_X - homeShift - W(plane)), Math.round(getHomePlaneY() - H(plane)),
                     W(plane) * HOME_PLANE_SCALE, H(plane) * HOME_PLANE_SCALE);
    screen.restore();
}

// The home picture's ground, path and sun do not match the flight world, so when the plane
// takes off only the house itself (cut out by tools/make_home_house.py, drawn where it was
// cut from) moves away with the world. The rest of the picture fades where it is, with a
// house-shaped hole, so no faded copy of the house stays behind.
var homeHouseImage = new Image();
homeHouseImage.src = asset("preview/home-house.png");
// The home picture with 320 more pixels of countryside on each side (tools/make_home_wide.py).
// Downloaded after the game starts; until it arrives the sides show the flying world.
var homeWideImage = new Image();
homeWideImage.src = asset("preview/home-world-wide.png");
var HOME_WIDE_SIDE = 320;
function homeWideReady() { return homeWideImage.complete && homeWideImage.naturalWidth > 0; }
var HOME_HOUSE_AT = [476, 304];
// The middle of the house's steps at ground level: it stays put while the house shrinks.
var HOME_HOUSE_FOOT = [624, 542];
var homeWithoutHouse = null;

// Wide screens: the home page uses the width. When there is room, the plane half of the page
// (plane, Start flying, pilot chips) moves HOME_SPREAD pixels left and the house half (house,
// pets, bubble, sun) as far right, on a picture pulled apart the same way
// (tools/make_home_wide.py), and the corner buttons go to the real corners of the screen.
var HOME_SPREAD = 96;
var homeSpreadImage = new Image();
homeSpreadImage.src = asset("preview/home-world-spread.png");
function homeSpreadReady() { return homeSpreadImage.complete && homeSpreadImage.naturalWidth > 0; }
var homeShift = 0;        // How far each half of the home page has moved (0 or HOME_SPREAD).
var homeLayout = null;    // Every rectangle that moves, with where it is on a 4:3 screen.
function onHomePage() {
    return link_page_pet === null && onCharacterScreen() && !park_open && !quiz_open && !box_open && !flip_open &&
           !catch_open && !album_open && homeStage === "home";
}
// On a wide screen the park room carries on past both sides of the 800-wide middle (its
// picture is the wide one): the buttons go to the window's real corners, the side panel and
// the storage bin to the right edge, and pets and furniture may use the extra floor.
var parkLayout = null, parkShift = 0;
function layOutPark() {
    if (!parkLayout) {
        var keep = function (side) { return function (rect) { return {rect: rect, x: rect.x, side: side}; }; };
        parkLayout = [park_back_button, park_shop_button, park_pets_button, park_feed_button, park_room_left].map(keep(-1))
            .concat([park_room_right, park_trashcan, park_side, park_close_button, like_button, hoodie_button,
                     park_choice_previous, park_choice_next].map(keep(1)));
    }
    var shift = park_open && onCharacterScreen() && link_page_pet === null ? SIDE : 0;
    if (shift === parkShift) return;
    parkShift = shift;
    parkLayout.forEach(function (item) { item.rect.x = item.x + item.side * parkShift; });
    park_floor[0] = PARK_FLOOR[0] - parkShift;
    park_floor[1] = PARK_FLOOR[1] + parkShift;
    // A narrower screen than before: pets out on the old extra floor come back inside.
    park_pets.forEach(function (walker) {
        if (walker === park_held || walker.seat) return;
        var x = Math.min(Math.max(walker.x, park_floor[0]), park_floor[1]);
        if (x !== walker.x) {
            walker.x = x;
            if (walker.target) walker.target = [Math.min(Math.max(walker.target[0], park_floor[0]), park_floor[1]), walker.target[1]];
        }
    });
}

function layOutHome() {
    if (!homeLayout) {
        var keep = function (side) { return function (rect) { return {rect: rect, x: rect.x, side: side}; }; };
        homeLayout = [homeFly, homeAllPilots].concat(homePilotChips).map(keep("plane"))
            .concat([homePark, homeParkHint, homeDoor].map(keep("house")))
            .concat([language_button, homeBack, catch_back_button, boxBackButton, quiz_back_button].map(keep("left corner")))
            .concat([upload_button, sound_button, homeGames].map(keep("right corner")));
    }
    var home = onHomePage();
    homeShift = home && SIDE >= HOME_SPREAD + 16 && homeSpreadReady() ? HOME_SPREAD : 0;
    // Every menu screen (home, the games list, the park, the mini-games) puts its corner
    // buttons in the window's real corners on a wide screen; a flight keeps them by the play area.
    var corner = onCharacterScreen() && link_page_pet === null ? SIDE : 0;
    homeLayout.forEach(function (item) {
        item.rect.x = item.x + {"plane": -homeShift, "house": homeShift, "left corner": -corner, "right corner": corner}[item.side];
    });
}
function getHomePicture() {
    // Which home picture fits the screen, and where its left edge goes.
    if (homeShift) return {picture: homeSpreadImage, left: -HOME_WIDE_SIDE, kind: "spread"};
    if (SIDE && homeWideReady()) return {picture: homeWideImage, left: -HOME_WIDE_SIDE, kind: "wide"};
    return {picture: previewHomeWorld, left: 0, kind: "plain"};
}
var homeWithoutHouseBy = {};
function getHomePictureWithoutHouse(home, shift) {
    // The picture with a house-shaped hole, for the take-off: the house flies off with the world.
    if (home.kind === "plain") return getHomeWithoutHouse();
    if (!homeHouseReady()) return home.picture;
    if (homeWithoutHouseBy[home.kind]) return homeWithoutHouseBy[home.kind];
    var picture = makeCanvas(home.picture.naturalWidth, 600), pen = picture.getContext("2d");
    pen.drawImage(home.picture, 0, 0);
    pen.globalCompositeOperation = "destination-out";
    pen.drawImage(homeHouseImage, HOME_HOUSE_AT[0] - home.left + shift, HOME_HOUSE_AT[1]);
    homeWithoutHouseBy[home.kind] = picture;
    return picture;
}
function homeHouseReady() { return homeHouseImage.complete && homeHouseImage.naturalWidth > 0; }
function getHomeWithoutHouse() {
    if (!homeHouseReady()) return previewHomeWorld;
    if (homeWithoutHouse) return homeWithoutHouse;
    var width = previewHomeWorld.naturalWidth || previewHomeWorld.width, pixel = width / 800;
    var picture = makeCanvas(width, 600 * pixel), pen = picture.getContext("2d");
    pen.drawImage(previewHomeWorld, 0, 0, width, 600 * pixel);
    pen.globalCompositeOperation = "destination-out";
    pen.drawImage(homeHouseImage, HOME_HOUSE_AT[0] * pixel, HOME_HOUSE_AT[1] * pixel,
                  homeHouseImage.naturalWidth * pixel, homeHouseImage.naturalHeight * pixel);
    homeWithoutHouse = picture;
    return picture;
}

function drawHomeScene(transitionTime, houseOnly) {
    // The picture, the house with its paw sign and the pets: everything that belongs to the
    // place, so it can slide away as one piece when the plane takes off.
    var time = ticks() / 1000;
    var displayed = getHomeDisplayPets();
    var entering = homeTransition && homeTransition.kind === "enter";
    var progress = entering ? Math.min(1, Math.max(0, (transitionTime - .15) / .9)) : 0;
    if (!houseOnly) {
        // A wide window shows a wide picture: the same countryside carries on at both sides.
        var home = getHomePicture(), width = home.picture.naturalWidth || home.picture.width;
        screen.drawImage(home.picture, home.left, 0, width * 600 / (home.picture.naturalHeight || home.picture.height), 600);
    }
    else if (homeHouseReady()) screen.drawImage(homeHouseImage, HOME_HOUSE_AT[0], HOME_HOUSE_AT[1]);
    // The house half of a spread-out home page (houseOnly: the take-off moves it itself).
    screen.save();
    if (!houseOnly) screen.translate(homeShift, 0);
    var welcomeBeat = Math.sin(time * 2.4);
    var houseHovered = homeParkTapped(mouseX, mouseY);
    // The door swings open while the pointer is on the house and closes when it leaves; a click
    // opens it all the way. It never moves by itself. Drawn behind every foreground pet.
    homeDoorOpen += ((houseHovered && !isTouchScreen ? HOME_DOOR_HOVER_OPEN : 0) - homeDoorOpen) * .2;
    drawHomeDoor(entering ? Math.max(homeDoorOpen, Math.min(1, transitionTime / .45)) : homeDoorOpen, houseHovered);
    if (!entering && !houseOnly) drawHomeDoorArrow(time);
    // Sherry's feet rest on the ridge, visibly above the roof, never on the facade.
    if (displayed.length > 1) previewPet(PETS[displayed[1]].id, "sit" + Math.floor(time * 2) % 2, 610, 314, 1, false);
    if (progress < 1 && displayed.length) {
        var invites = !entering && time % 7 > 5.5;
        var pose = invites ? "happy" + Math.floor(time * 4) % 2 : "walk" + Math.floor(time * 6) % 2;
        previewPet(PETS[displayed[0]].id, pose,
                   474 + progress * 178, 535 - progress * 13, 2, !entering && time % 7 > 4.8);
    }
    // Cat is last in the foreground stack: opening the door cannot cover its face.
    if (displayed.length > 2) previewPet(PETS[displayed[2]].id, "play" + Math.floor(time * 3) % 2, 719, 543, 2, true);
    var pawLift = houseHovered ? -3 : welcomeBeat > .7 ? -2 : 0;
    drawPixelPanel(new Rect(592, 336 + pawLift, 48, 44), houseHovered ? SUN : [250,222,157], [105,76,48], 2);
    drawHomePaw(616, 356 + pawLift, welcomeBeat > .7 ? [142,92,44] : [95,66,43]);
    screen.restore();
}

function drawHomeUI() {
    drawHomeLogo();
    screen.save();
    screen.translate(homeShift, 0);    // The bubble belongs to the house half.
    drawPixelPanel(new Rect(452, 216, 308, 52), CREAM, FOREST, 3);
    // Drawn twice, a little apart, so the strokes are heavy and the words read from across the screen.
    // Chinese characters have finer strokes, so they move half as far or they turn muddy.
    // Once the player has been inside, an empty food bowl today turns the bubble into a reminder.
    var hungry = park_visited && getHungryBowls().length > 0, hintColor = hungry ? DARK_RED : FOREST;
    var hint = hungry ? tr("home_hungry") : homeWords("进屋陪宠物们玩", "Play with pets inside!"), nudge = language === "en" ? .5 : .25;
    previewText(hint, [606 - nudge, 242], 2, hintColor, 283);
    previewText(hint, [606 + nudge, 242], 2, hintColor, 283);
    fillRect(FOREST, 542, 268, 12, 4); fillRect(FOREST, 546, 272, 4, 8);
    screen.restore();
    var hovered = homeFly.contains(mouseX, mouseY);
    // Yellow means "go play" everywhere: Start flying, Take off, Fly again.
    drawPixelPanel(homeFly.move(0, hovered ? -2 : 0), hovered ? SAND : SUN, INK, 4);
    previewText(homeWords("开始飞行", "Start flying"), homeFly.center(), 3, INK, 256);
    drawHomePilots();
    if (UPLOAD_FORM_URL) {
        var uploadHover = upload_button.contains(mouseX, mouseY);
        drawPixelPanel(upload_button, uploadHover ? SUN : CREAM, INK, 3);
        previewText(homeWords("上传我的宠物", "Upload pet"), upload_button.center(), 2, INK, upload_button.w - 16);
    }
    var gamesHovered = homeGames.contains(mouseX, mouseY);
    // A side door, so it stays quiet next to the yellow Start flying.
    drawPixelPanel(homeGames.move(0, gamesHovered ? -2 : 0), gamesHovered ? SAND : CREAM, FOREST, 3);
    drawHomeController(homeGames.x + 28, homeGames.centery());
    previewText(homeWords("其他游戏", "Games"), [homeGames.x + 110, homeGames.centery()], 2, FOREST, 120);
    drawLanguageButton();
    drawChallengeBanner();
}
function homeParkTapped(x, y) {
    return homeDoor.contains(x, y) || homePark.contains(x, y) || homeParkHint.contains(x, y);
}
var homeDoorOpen = 0;              // How far the door is open now (0 shut, 1 wide open).
var HOME_DOOR_HOVER_OPEN = .6;      // How far it swings open while the pointer is on the house.
function drawHomeDoorArrow(time) {
    // A small bobbing arrow over the door, so it is clear where "inside" is.
    var x = 668, y = 386 + Math.round(Math.sin(time * 4) * 2);
    fillRect(INK, x - 10, y - 2, 20, 8); fillRect(INK, x - 14, y + 6, 28, 4);
    fillRect(INK, x - 10, y + 10, 20, 4); fillRect(INK, x - 6, y + 14, 12, 4); fillRect(INK, x - 2, y + 18, 4, 2);
    fillRect(SUN, x - 6, y, 12, 6); fillRect(SUN, x - 10, y + 6, 20, 4);
    fillRect(SUN, x - 6, y + 10, 12, 4); fillRect(SUN, x - 2, y + 14, 4, 2);
}
function beginHomeDoorEntry() {
    homeTransition = {kind:"enter", since:ticks()};
    playSound("door_open");
}
function handlePreviewHome(event) {
    if (event.type === "click") {
        if (language_button.contains(event.x,event.y)) switchLanguage();
        else if (homeFly.contains(event.x,event.y)) beginHomeTakeOff();
        else if (getHomeChipTapArea(homeAllPilots).contains(event.x,event.y)) homeStage = "pick";
        else if (UPLOAD_FORM_URL && upload_button.contains(event.x,event.y)) openUploadForm();
        else if (homeGames.contains(event.x,event.y)) { homeStage = "games"; otherGamesPage = 0; }
        else if (homeParkTapped(event.x, event.y)) beginHomeDoorEntry();
        else {
            getHomePilots().forEach(function (pet, index) {
                if (getHomeChipTapArea(homePilotChips[index]).contains(event.x,event.y)) choosePickPet(pet);
            });
        }
    } else if (event.type === "key") {
        if (event.key === " " || event.key === "Enter") beginHomeTakeOff();
        else if (event.key === "ArrowLeft" || event.key === "ArrowRight") chooseHomePilot(event.key === "ArrowLeft" ? -1 : 1);
        else if (event.key === "a" || event.key === "A") homeStage = "pick";
        else if (event.key === "g" || event.key === "G") { homeStage = "games"; otherGamesPage = 0; }
        else if (event.key === "h" || event.key === "H") beginHomeDoorEntry();
        else if (event.key === "l") switchLanguage();
    }
    return true;
}

function otherGameCard(index) {
    if (MINI_GAMES.length === 1) return new Rect(176, 178, 448, 268);
    return new Rect(128 + index % 2 * 280, 170 + Math.floor(index / 2) * 166, 264, 152);
}
function otherGamesPages() { return Math.max(1, Math.ceil(MINI_GAMES.length / 4)); }
function handleOtherGames(event) {
    if ((event.type === "key" && event.key === "Escape") ||
        (event.type === "click" && homeBack.contains(event.x,event.y))) {
        homeStage = "home";
        return true;
    }
    if (event.type === "click" && language_button.contains(event.x,event.y)) switchLanguage();
    var direction = 0;
    if (event.type === "key" && event.key === "ArrowLeft") direction = -1;
    if (event.type === "key" && event.key === "ArrowRight") direction = 1;
    if (event.type === "click" && otherGamesPrevious.contains(event.x,event.y)) direction = -1;
    if (event.type === "click" && otherGamesNext.contains(event.x,event.y)) direction = 1;
    if (direction && otherGamesPages() > 1) otherGamesPage = pmod(otherGamesPage + direction, otherGamesPages());
    var games = MINI_GAMES.slice(otherGamesPage * 4, otherGamesPage * 4 + 4);
    games.forEach(function (game, index) {
        if ((event.type === "click" && otherGameCard(index).contains(event.x,event.y)) ||
            (event.type === "key" && numberKey(event) === index)) game.open();
    });
    if (event.type === "key" && event.key === "l") switchLanguage();
    return true;
}
var snackCoverImage = new Image();
snackCoverImage.src = asset("preview/snack-game-scene.png");
var boxCoverImage = new Image();
boxCoverImage.src = asset("preview/box-found-scene.png");
function drawMiniGameCover(game, rect) {
    var picture = game.id === "snack_catch" ? snackCoverImage : game.id === "pet_flip" ? loadFlipPictures().cover : boxCoverImage;
    var x=rect.x+8,y=rect.y+8,w=rect.w-16,h=rect.h-16;
    if (picture.complete && picture.naturalWidth) {
        screen.save();
        screen.imageSmoothingEnabled = false;
        // A real frame of the snack game (tools/make_game_covers.py): Erbao and the falling snacks.
        if (game.id === "snack_catch") screen.drawImage(picture,140,300,520,285,x,y,w,h);
        // The café with two pairs found (tools/make_flip_scene.py).
        else if (game.id === "pet_flip") screen.drawImage(picture,24,160,752,412,x,y,w,h);
        else screen.drawImage(picture,28,170,744,408,x,y,w,h);
        screen.restore();
    }
    fillRect(INK,x,y,w,4);fillRect(INK,x,y,4,h);
    fillRect(INK,x+w-4,y,4,h);fillRect(INK,x,y+h-4,w,4);
}
function drawOtherGames() {
    drawPreviewHome(false);
    drawOverlay(130);
    drawPixelPanel(new Rect(104, 106, 592, 462), CREAM, INK, 4);
    drawPixelPanel(new Rect(244, 72, 312, 64), LEAF, INK, 4);
    previewText(homeWords("其他游戏", "More games"), [400, 104], 3, CREAM, 286);
    drawPixelPanel(homeBack, CREAM, INK, 3);
    previewText(homeWords("首页", "Home"), homeBack.center(), 2, INK, 88);
    drawLanguageButton();
    var games = MINI_GAMES.slice(otherGamesPage * 4, otherGamesPage * 4 + 4);
    var animals = getHomeDisplayPets();
    games.forEach(function (game, index) {
        var rect = otherGameCard(index), hovered = rect.contains(mouseX,mouseY);
        drawPixelPanel(rect.move(0, hovered ? -3 : 0), hovered ? SUN : CREAM, INK, 3);
        drawMiniGameCover(game, rect, animals);
        var label = new Rect(rect.x + 12, rect.y + 8, rect.w - 24, 42);
        drawPixelPanel(label, CREAM, INK, 1);
        previewText(game.title[language === "en" ? 1 : 0],label.center(),2,INK,label.w - 12);
    });;
    if (otherGamesPages() > 1) {
        [[otherGamesPrevious, "<"], [otherGamesNext, ">"]].forEach(function (pair) {
            drawPixelPanel(pair[0], CREAM, INK, 2);previewText(pair[1], pair[0].center(), 2);
        });
        previewText((otherGamesPage + 1) + " / " + otherGamesPages(), [400, 528], 1, FOREST);
    } else {
        previewText(homeWords("更多小游戏，慢慢加入", "More games coming soon"), [400, 518], 2, FOREST, 550);
    }
}

function getLaunchPose() {
    var seconds = Math.max(0, (ticks() - homeTransition.since) / 1000);
    var progress = Math.min(1, seconds / 1.45);
    var fall = Math.min(1, seconds / 1.0), fallEase = fall * fall * (3 - 2 * fall);
    var camera = Math.min(1, Math.max(0, (seconds - .95) / .5));
    var cameraEase = camera * camera * (3 - 2 * camera);
    return {progress: progress, camera: camera,
            x: FLIGHT_PREVIEW_X + (bird_x - FLIGHT_PREVIEW_X) * cameraEase,
            y: homeTransition.fromY + (300 - homeTransition.fromY) * fallEase,
            tilt: jump_strength * plane_tilt_per_speed * fallEase};
}
function getLaunchScrollSpeed() {
    if (homeTransition.fromHome) {
        // From the home page's slow drift up to flying speed, so the flight starts without a jump.
        var up = smooth(getLaunchSeconds() / HOME_TAKE_OFF.speed_up);
        return .8 + (getDifficulty(score)[1] - .8) * up;
    }
    var pose = getLaunchPose(), ease = pose.progress * pose.progress * (3 - 2 * pose.progress);
    // The view follows the falling plane; keep this camera motion in the real world scroll.
    var follow = (FLIGHT_PREVIEW_X - bird_x) * 6 * pose.camera * (1 - pose.camera) / 30;
    return .8 + (getDifficulty(score)[1] - .8) * ease + follow;
}

function drawHomeTakeOff(time) {
    // The house, pets and sky are drawn with the world (drawHomeGroundTrail). The buttons are
    // not part of the place: they fade quickly where they are.
    var plan = HOME_TAKE_OFF;
    var ui = 1 - time / plan.ui_fade;
    if (ui > 0) {
        screen.save();
        screen.globalAlpha = ui;
        drawHomeUI();
        screen.restore();
    }
    // The home page's big sharp plane, shrinking to flying size as it drops into the flight.
    var pose = getHomeLaunchPose(time);
    homePlane = makePlaneSprite(true, homePlane, HOME_PLANE_SCALE);
    screen.save();
    screen.translate(pose.x, pose.y);
    screen.scale(pose.scale, pose.scale);
    drawTurned(homePlane, 0, 0, pose.tilt);
    screen.restore();
}

function updatePreviewTransition() {
    if (!homeTransition) return;
    var seconds = (ticks() - homeTransition.since) / 1000;
    var fromHome = homeTransition.fromHome;
    var length = homeTransition.kind === "enter" ? 1.55 : fromHome ? HOME_TAKE_OFF.hand_over : 1.45;
    if (seconds < length) return;
    var kind = homeTransition.kind;
    homeTransition = null;
    homeStage = "home";
    if (kind === "enter") openPark();
    else flapOrStart();
    if (fromHome) {
        // Open sky over the house first: the first pillar starts farther away.
        pipes.forEach(function (pair) {
            pair[0].x += HOME_TAKE_OFF.free_sky;
            pair[1].x += HOME_TAKE_OFF.free_sky;
        });
    }
}
function drawPreviewTransition() {
    var time = (ticks() - homeTransition.since) / 1000;
    if (homeTransition.kind === "enter") {
        drawPreviewHome(true, time);
        if (time > 1.15) drawOverlay(Math.min(230, (time - 1.15) / .4 * 230));
        return;
    }
    if (homeTransition.fromHome) {
        drawHomeTakeOff(time);
        return;
    }
    // drawWholeFrame already drew the real game world. Fade only the selection UI.
    var pose = getLaunchPose();
    var ui = Math.max(0, 1 - time / .4);
    if (ui > 0) {
        screen.save();
        screen.globalAlpha = ui;
        drawCharacterSelection();
        screen.restore();
    }
    framePlane = makePlaneSprite(true, framePlane);
    // Same sprite, same logical size, same world: there is no image replacement or cut.
    drawTurned(framePlane, pose.x, pose.y, pose.tilt);
}

function loadImage(name) {
    return new Promise(function (resolve, reject) {
        var tries = 0;
        function attempt() {
            // A download that stalls is started again. Each try waits longer (15, 30, 60 seconds),
            // so a slow phone that is still downloading is not cut off for good.
            var image = new Image(), settled = false;
            // The loading page shows a few pets through CSS masks, which browsers fetch in CORS
            // mode. Asking for masks the same way lets the game reuse those downloads.
            if (/\.mask\.png$/.test(name)) image.crossOrigin = "anonymous";
            var timer = setTimeout(function () { finish(false); }, 15000 * Math.pow(2, tries));
            function finish(ok) {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                image.onload = image.onerror = null;
                if (ok) { resolve(image); return; }
                image.src = "";
                tries += 1;
                if (tries < 3) setTimeout(attempt, 500 * tries);
                else reject(new Error("Image load timed out or failed: " + name));
            }
            image.onload = function () { finish(true); };
            image.onerror = function () { finish(false); };
            image.src = asset(name) + (tries ? "&try=" + tries : "");
        }
        attempt();
    });
}

function loadStartupImages(names, quiet) {
    // Limit simultaneous downloads so weak mobile connections can make progress.
    return new Promise(function (resolve, reject) {
        var results = [], next = 0, completed = 0, failed = false;
        if (!names.length) { resolve(results); return; }
        function worker() {
            if (failed || next >= names.length) return;
            var index = next++;
            loadImage(names[index]).then(function (image) {
                if (failed) return;
                results[index] = image;
                completed++;
                // The statistics read this too, to tell a slow download from one that stopped.
                window.flightFriendsLoaded = completed + "/" + names.length;
                var box = document.getElementById("infobox");
                if (box && !quiet) box.textContent = (language === "zh" ? "正在加载游戏 " : "Loading game ") + completed + " / " + names.length;
                if (completed === names.length) resolve(results);
                else worker();
            }, function (error) { failed = true; reject(error); });
        }
        // 16 at once: far-away servers (China to GitHub) answer slowly, so waiting for one small
        // group after another would add seconds. Still few enough that each picture finishes in time.
        for (var i = 0; i < Math.min(16, names.length); i++) worker();
    });
}

function toCanvas(image) {
    var picture = makeCanvas(image.width, image.height);
    picture.getContext("2d").drawImage(image, 0, 0);
    return picture;
}

function joinPhoto(colors, outline) {
    // The colors come from a small JPEG; the outline keeps only the pet's head visible.
    var picture = toCanvas(colors), pen = picture.getContext("2d");
    pen.globalCompositeOperation = "destination-in";
    pen.drawImage(outline, 0, 0, picture.width, picture.height);
    return picture;
}

var lastTick = 0;

function tellApp(what) {
    // The phone app card (app.js) waits for the first finished flight before it shows.
    try {
        if (window.flightFriendsApp && window.flightFriendsApp[what]) window.flightFriendsApp[what]();
    } catch (error) {}  // The card must never get in the way of the game.
}

function finishCrash() {
    if (death_started_at === null || ticks() - death_started_at < death_duration) return;
    if (!game_over) {
        results_shown_at = ticks();
        if (newly_found_dogs.length) playSound("new_friend");  // The crash card shows the new friend.
        tellApp("afterRun");
    }
    game_over = true;
}

function frame() {
    var account = window.flightFriendsAccount;
    if (account && account.isOpen()) {
        events = [];
        catch_keys = {};
        lastTick = ticks();
        window.requestAnimationFrame(frame);
        return;
    }
    while (events.length) handleEvent(events.shift());
    var now = ticks();
    var steps = getStepsDue(now - lastTick);
    for (var i = 0; i < steps; i++) updateGameStep();
    lastTick = now;
    finishCrash();
    if (game_over) checkBoardPlace();
    drawFrame();
    updateMusic();
    updateAnimalSounds();
    if (park_open) refreshLikes(false);
    window.requestAnimationFrame(frame);
}

function showProblem(message) {
    var box = document.getElementById("infobox");
    if (box) {
        box.style.display = "block";
        box.textContent = message;
        var retry = document.createElement("button");
        retry.textContent = language === "zh" ? "重新加载" : "Try again";
        retry.style.cssText = "display:block;margin:16px auto;padding:10px 24px;font-size:18px;cursor:pointer";
        retry.onclick = function () { window.location.reload(); };
        box.appendChild(retry);
    }
}

function start() {
    var names = ["preview/home-world.png", "preview/home-ground.png", "font.png", "plane.png", "scenery/fog.png", "scenery/blossom.png", "scenery/osmanthus.png", "scenery/autumn.png", "scenery/weather.png"];
    var layers = ["sky", "body", "clouds", "far", "near", "foreground", "rain_clouds"];
    SKY_THEMES.forEach(function (theme, index) {
        layers.forEach(function (layer) { names.push("scenery/" + layer + "_" + index + ".png"); });
    });
    names.push("park/room.png", "park/garden.png", "quiz/tracks.png", "quiz/animals.png");
    CATCH_BACKGROUNDS.forEach(function (kind) { names.push("catch/" + kind + ".png"); });
    PETS.forEach(function (pet) {
        names.push(pet.image + ".jpg", pet.image + ".mask.png");
    });
    loadStartupImages(names).then(function (images) {
        var byName = {};
        names.forEach(function (name, index) { byName[name] = images[index]; });
        previewHomeWorld = byName["preview/home-world.png"];
        previewHomeGround = byName["preview/home-ground.png"];
        fontSheet = byName["font.png"];
        planeImage = byName["plane.png"];
        fogLayer = byName["scenery/fog.png"];
        blossomLayer = byName["scenery/blossom.png"];
        osmanthusLayer = byName["scenery/osmanthus.png"];
        autumnLayer = byName["scenery/autumn.png"];
        weatherSheet = byName["scenery/weather.png"];
        scenery = SKY_THEMES.map(function (theme, index) {
            var scene = {};
            layers.forEach(function (layer) { scene[layer] = byName["scenery/" + layer + "_" + index + ".png"]; });
            return scene;
        });
        CATCH_BACKGROUNDS.forEach(function (kind) { catchBackgrounds[kind] = byName["catch/" + kind + ".png"]; });
        parkRoom = byName["park/room.png"];
        gardenPicture = byName["park/garden.png"];
        trackSheet = byName["quiz/tracks.png"];
        quizAnimalSheet = byName["quiz/animals.png"];
        characterImages = PETS.map(function (pet) {
            return joinPhoto(byName[pet.image + ".jpg"], byName[pet.image + ".mask.png"]);
        });
        RES = 0;  // Forces the first measurement to make the photos.
        updateResolution();

        try {
            best_score = loadBestScore();
        } catch (error) {
            score_storage_available = false;
        }
        dev_mode = isDevLink();
        backupBeforeAccounts();
        loadProgress();
        loadVolume();
        askForSkinPictures(plane_skin);  // the saved plane, so the first flight uses it
        if (dev_mode) giveEverything();
        layout_mode = dev_mode && getQueryValue("layout") === "1";
        if (layout_mode) startLayoutMode();
        showPageLanguage();
        resetGame();
        applyPetLink(getLinkedPetId(), isOwnerLink());
        challenge = readChallengeLink();
        if (challenge) track("challenge_open", {score: challenge.score, pet: challenge.pet === null ? "none" : PETS[challenge.pet].id});
        giveStarterGift();
        home_display_pets = getHomeDisplayPets().map(function (pet) { return PETS[pet].id; });
        giveStarterFurniture();
        saveProgress();
        // The pets standing on the first screen are fetched before it shows; the rest come later.
        return Promise.all(getHomeDisplayPets().map(loadParkSheet));
    }).then(function () {
        track("game_ready", {pet: getPilotId(), pets_unlocked: countKeys(unlocked_pets)});
        document.getElementById("infobox").style.display = "none";
        keepBoardFresh();
        account_progress_ready = true;
        drawFrame(); // The old-player login prompt opens over the game, not an empty canvas.
        window.dispatchEvent(new CustomEvent("flight-game-ready"));
        lastTick = ticks();
        window.requestAnimationFrame(frame);
        loadOtherParkSheets();
    })["catch"](function (error) {
        showProblem(tr("load_failed"));
        // Which picture failed, so the statistics show a broken file and not only "stuck".
        track("load_failed", {reason: String(error && error.message || error).slice(0, 200),
                              loaded: window.flightFriendsLoaded || "none"});
        if (window.console) console.error(error);
    });
}

// A small window for checking the game from the browser's console.
window.flightFriends = {
    volumePercent: function () { return volume_percent; },
    changeVolume: function (percent) {
        if (percent % 1 !== 0 || percent < 0 || percent > 100) return;
        setVolume(percent);
        try { window.localStorage.setItem(VOLUME_KEY, String(percent)); } catch (error) {}
    },
    accountSnapshot: accountSnapshot,
    applyAccountSnapshot: applyAccountSnapshot,
    cleanAccountSnapshot: cleanAccountSnapshot,
    accountProgressReady: function () { return account_progress_ready && !dev_mode; },
    textWidth: function (text, scale) { return renderGameText(String(text), scale || 2, INK).width; },
    state: function () {
        return {score: score, started: started, game_over: game_over, selected: getPilotId(),
                sound: {on: sound_on, music: music_playing, played: sound_log.slice(), animals: animal_log.slice()},
                unlocked: sortedIds(unlocked_pets), slots: getSlotPets().map(function (pet) { return PETS[pet].id; }),
                link_page: link_page_pet === null ? null : PETS[link_page_pet].id, owned: sortedIds(owned_pets),
                bonus: link_page_bonus.map(function (pet) { return PETS[pet].id; }), weather: weather,
                coins: coins, coins_this_run: coins_this_run, medal_banner: null,
                hangar: {open: hangar_open, tab: hangar_tab, page: hangar_page, skin: plane_skin, trail: plane_trail, skins: Object.keys(owned_skins).sort(), trails: Object.keys(owned_trails).sort(), note: hangar_note && hangar_note.text},
                language: language,
                share: {open: share_open, loading: share_loading, link: getChallengeLink(score)},
                challenge: challenge && {score: challenge.score, pet: challenge.pet === null ? null : PETS[challenge.pet].id,
                                         beaten: challenge.beaten, run_beaten: challenge.run_beaten},
                home_preview: {stage: homeStage, transition: homeTransition && homeTransition.kind, pets: getHomeDisplayPets().map(function (pet) { return PETS[pet].id; }), results_offset: RESULTS_OFFSET_X, games: MINI_GAMES.map(function (game) { return game.id; }), image_resolution: RES, home_plane: homePlane ? {display_width: W(homePlane) * 2, backing_width: homePlane.width} : null, scroll: world_scroll, launch: homeTransition && homeTransition.kind === "fly" ? (homeTransition.fromHome ? getHomeLaunchPose(getLaunchSeconds()) : getLaunchPose()) : null},
                park: {open: park_open, message: park_message && park_message[0], room: park_room, garden: garden_owned,
                       garden_pets: getShownPets(GARDEN).map(function (pet) { return PETS[pet].id; }),
                       frames: getPlacedFurniture().reduce(function (all, item) { all[item.id] = getFurnitureFrame(item); return all; }, {}),
                       furniture: Object.keys(owned_furniture).sort(), places: furniture_places,
                       carrying: park_carrying, panel: park_panel, feeding: park_feeding,
                       pour: park_pour && park_pour.frame, fed: fed_day,
                       hungry: getHungryBowls().map(function (item) { return item.id; }),
                       hoodie: Object.keys(hoodie_pets).sort(),
                       liked: Object.keys(liked_pets).sort(),
                       likes: park_selected ? getLikeCount(park_selected.pet) : null,
                       shown: getShownPets().map(function (pet) { return PETS[pet].id; }),
                       selected: park_selected ? PETS[park_selected.pet].id : null,
                       card: park_selected ? describeParkAction(park_selected) : null,
                       pets: park_pets.map(function (walker) {
                           function id(pet) { return PETS[pet].id; }
                           return {id: id(walker.pet), action: walker.action, seat: walker.seat, toy: walker.toy,
                                   held: walker === park_held, fall: walker.fall,
                                   partner: walker.partner ? id(walker.partner.pet) : null,
                                   x: Math.round(walker.x), y: Math.round(walker.y),
                                   hit: getParkPetHitRect(walker).center()};
                       })},
                pipes: pipes.length, bird_y: bird_y, velocity: bird_velocity,
                next_gap: (function () {
                    for (var i = 0; i < pipes.length; i++) {
                        if (pipes[i][0].right() > bird_x - bird_radius) return getGapCenter(pipes[i]);
                    }
                    return null;
                })(), best: best_score, pillars: pillars_since_dog,
                found: newly_found_dogs.map(function (pet) { return PETS[pet].id; })};
    },
    difficulty: getDifficulty,
    pillarsNeeded: getPillarsNeeded,
    petGoal: getPetGoal,
    setScore: function (value) { score = value; },
    setSkin: function (skin, trail) { plane_skin = skin; if (trail) plane_trail = trail; askForSkinPictures(skin); },
    passPillar: function () { score += 1; checkChallenge(); },
    setCoins: function (value) { coins = value; },
    furnitureCenter: function (id) { return getFurnitureRect(FURNITURE_BY_ID[id]).center(); },
    shopRow: function (index) { return getShopRow(index).center(); },
    choiceCard: function (index) { return getChoiceCard(index).center(); },
    quizChoice: function (index) { return getQuizChoiceButton(index).center(); },
    quiz: function () {
        if (quiz === null) return {open: quiz_open};
        var question = getQuizQuestion();
        return {open: quiz_open, number: quiz.number, done: quiz.done, earned: quiz.earned, right: countQuizRight(),
                answer: question.answer, choices: question.choices.slice(), picked: question.picked, frames: quiz.frames};
    },
    catchGame: function () {
        if (catch_round === null) return {open: catch_open};
        var round = catch_round;
        return {open: catch_open, stage: round.stage, background: round.background, pet: round.pet === null ? null : PETS[round.pet].id,
                x: round.x, hearts: round.hearts, caught: round.caught, score: round.score, frames: round.frames, earned: round.earned,
                food: (round.food || []).map(function (item) { return [item.food, Math.round(item.x), Math.round(item.y)]; }),
                mouth: round.stage === "play" ? getCatchMouth().center() : null};
    },
    catchCard: function (index) { return getCatchCard(index).center(); },
    flipGame: function () {
        // 宠物翻翻乐 for tests: every card with what it is, where to tap it and whether it is up.
        if (flip_round === null) return {open: flip_open};
        var round = flip_round;
        return {open: flip_open, stage: round.stage, combo: round.combo, earned: round.earned,
                moves: round.moves, seconds_left: flipSecondsLeft(), pairs_left: flipPairsLeft(), panel: flipPanelShown(),
                button: flipButton.center(), back: flipBackButton.center(),
                cards: round.cards.map(function (card) {
                    return {pet: PETS[card.pet].id, at: card.rect.center(), up: flipFaceUp(card), matched: card.matched};
                })};
    },
    dropSnack: function (food) {
        // Puts one snack right above the pet's mouth, for testing.
        var mouth = getCatchMouth();
        catch_round.food = [{food: food, x: mouth.centerx(), y: mouth.y - 4, speed: 3}];
        catch_round.next_food = 999;
    },
    buttons: function () {
        return {language: language_button.center(), pets: park_pets_button.center(),
                homeFly: homeFly.center(), homeAll: homeAllPilots.center(), homePilots: homePilotChips.map(function (chip) { return chip.center(); }), homePark: homeDoor.center(), homeDoor: homeDoor.center(), homeParkHint: homeParkHint.center(), homeBack: homeBack.center(), homeGames: homeGames.center(), homeUpload: upload_button.center(), flightStart: flightStartButton.center(), flightAlbum: flightAlbumCard.center(), pickHangar: pickHangarButton.center(), hangarButton: hangarButton.center(), hangarTabs: hangarTabs.map(function (tab) { return tab.center(); }), hangarCards: getHangarCards().map(function (card) { return card && card.center(); }), hangarPrevious: hangarPrevious.center(), hangarNext: hangarNext.center(), firstOtherGame: otherGameCard(0).center(),
                shop: park_shop_button.center(), feed: park_feed_button.center(), park: park_button.center(), quiz: quiz_button.center(), catchGame: catch_button.center(),
                catchAgain: catch_again_button.center(), catchChange: catch_change_button.center(), catchLeave: catch_leave_button.center(),
                next: quiz_next_button.center(), again: quiz_again_button.center(), hoodie: hoodie_button.center(), like: like_button.center(),
                settings: sound_button.center(), sound: sound_button.center(), room: getRoomArrow().center(),
                crashAgain: getCrashButtons().again.move(game_over ? RESULTS_OFFSET_X : 0, 0).center(), crashFriends: getCrashButtons().friends.move(game_over ? RESULTS_OFFSET_X : 0, 0).center(),
                crashShare: getCrashButtons().share.move(game_over ? RESULTS_OFFSET_X : 0, 0).center()};
    },
    up: function (x, y) { handleEvent({type: "up", x: x, y: y}); },
    screenPoint: function (x, y) {
        // The opposite of toGamePosition: where a game point is on the screen, for real taps.
        var box = canvas.getBoundingClientRect(), across = (x + SIDE + .5) / getFullWidth(), down = (y + .5) / HEIGHT;
        if (isTurned()) return [box.right - down * box.width, box.top + across * box.height];
        return [box.left + across * box.width, box.top + down * box.height];
    },
    move: function (x, y) {
        mouseX = x;
        mouseY = y;
        handleEvent({type: "move", x: x, y: y});
    },
    seedPlay: function (a, b) {
        function find(id) {
            return park_pets.filter(function (walker) { return PETS[walker.pet].id === id; })[0];
        }
        startPlay(find(a), find(b));
    },
    setPillars: function (value) { pillars_since_dog = value; },
    setWeather: function (value) { weather = value; next_weather = null; weather_amount = 1; },
    crash: handleDeath,
    key: function (key) { handleEvent({type: "key", key: key}); },
    click: function (x, y) { handleEvent({type: "click", x: x, y: y}); },
    // Runs whole game steps right now, even while the page is in a background tab.
    steps: function (count, autopilot) {
        for (var i = 0; i < count; i++) {
            if (autopilot && started) {
                var gap = window.flightFriends.state().next_gap || 300;
                if (bird_y > gap + 25 && bird_velocity > -1) flapOrStart();
            }
            updateGameStep();
            finishCrash();
            if (game_over) checkBoardPlace();
        }
        drawFrame();
        return window.flightFriends.state();
    },
    flap: flapOrStart
};

if (!window.Promise || !window.requestAnimationFrame || !canvas.getContext) {
    showProblem(tr("old_browser"));
} else {
    start();
}
})();
