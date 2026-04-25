import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const units = {
  "Unit 1 到户外去": [
    ["露营","lu ying","camp","⛺"],["探险","tan xian","adventure","🧭"],["袜子","wa zi","socks","🧦"],["手电筒","shou dian tong","torchlight","🔦"],["防止","fang zhi","prevent","🛡️"],["单独","dan du","alone","🚶"],["禁止","jin zhi","prohibit","🚫"],["贵重","gui zhong","valuable","💎"],["安排","an pai","arrange","📋"],["野外","ye wai","field / outdoors","🏞️"],["营火会","ying huo hui","campfire","🔥"],["营地","ying di","camp site","🏕️"],["物品清单","wu pin qing dan","checklist","✅"],["卫生用品","wei sheng yong pin","toiletries","🧴"],["内衣","nei yi","underclothes","👕"],["内裤","nei ku","underwear","🩳"],["睡袋","shui dai","sleeping bag","🛌"],["防蚊用品","fang wen yong pin","mosquito repellent","🦟"],["注意事项","zhu yi shi xiang","items to take note of","⚠️"],["露营期间","lu ying qi jian","during camping","📅"],["行动","xing dong","move / action","🏃"],["保管","bao guan","safeguard","🔐"],["竞赛","jing sai","race","🏁"],["绑","bang","tie","🪢"],["齐心协力","qi xin xie li","work as one","🤝"],["配合","pei he","co-ordinate","🧩"],["狼吞虎咽","lang tun hu yan","gobble up food","🍽️"],["顿","dun","measure word for meals","🍱"],["红烧排骨","hong shao pai gu","braised pork ribs","🍖"],["椰树","ye shu","coconut tree","🌴"],["黄昏","huang hun","dusk","🌇"],["同伴","tong ban","partner","👫"],["住处","zhu chu","lodging","🏠"],["不管三七二十一","bu guan san qi er shi yi","regardless of consequences","😤"],["闪着","shan zhe","shining","✨"],["景色","jing se","scenery","🌄"]
  ],
  "Unit 2 身体会说话": [
    ["测试","ce shi","test","📝"],["正确","zheng que","correct","✔️"],["号码","hao ma","number","🔢"],["填写","tian xie","fill in","✍️"],["格子","ge zi","box","⬜"],["昏暗","hun an","dim","🌘"],["距离","ju li","distance","📏"],["户外","hu wai","outdoors","🌳"],["强烈","qiang lie","intense","☀️"],["明亮","ming liang","well-lit","💡"],["平板","ping ban","tablet","📱"],["电脑","dian nao","computer","💻"],["定期","ding qi","regularly","🗓️"],["而且","er qie","moreover","➕"],["隔","ge","after an interval of","⏱️"],["惨","can","miserable","😣"],["盯","ding","stare at","👀"],["头疼","tou teng","headache","🤕"],["咳嗽","ke sou","cough","😷"],["诊所","zhen suo","clinic","🏥"],["下降","xia jiang","decline","📉"],["模糊","mo hu","blur","🌫️"],["瞎","xia","blind","🙈"],["用心","yong xin","attentive","💗"],["光线","guang xian","light","🔆"],["充足","chong zu","adequate","✅"],["放松","fang song","relax","😌"],["目不转睛","mu bu zhuan jing","look with fixed gaze","👁️"],["无精打采","wu jing da cai","listless","😴"],["常客","chang ke","frequent customer","🙋"],["发黑","fa hei","turn black","⚫"],["痛苦","tong ku","agony","😭"],["伤害","shang hai","hurt / harm","💔"]
  ],
  "Unit 3 懂事的你": [
    ["材料","cai liao","materials","🥣"],["紫菜","zi cai","seaweed","🟩"],["调味料","tiao wei liao","seasoning","🧂"],["盐","yan","salt","🧂"],["形状","xing zhuang","shape","🔺"],["搅拌","jiao ban","stir","🥄"],["锅","guo","pan","🍳"],["营养","ying yang","nutritious","🥦"],["鸡蛋","ji dan","egg","🥚"],["去皮","qu pi","peel off skin","🍌"],["作为","zuo wei","use something as","➡️"],["嘴巴","zui ba","mouth","👄"],["惊喜","jing xi","surprise","🎁"],["异口同声","yi kou tong sheng","in unison","🗣️"],["聚会","ju hui","gathering","🎉"],["犯","fan","commit a mistake","❌"],["错误","cuo wu","mistake","❎"],["似的","shi de","as if","💭"],["烦恼","fan nao","troubled","😟"],["安慰","an wei","console","🤗"],["爱惜","ai xi","treasure","💖"],["劳累","lao lei","tired","😫"],["可贵","ke gui","valuable","🌟"],["沉默","chen mo","silence","🤐"],["当然","dang ran","of course","👍"],["谈论","tan lun","discuss","💬"],["祝福","zhu fu","well-wishes","🙏"],["七嘴八舌","qi zui ba she","everybody talking at once","🗯️"],["身份证","shen fen zheng","identification card","🪪"],["养育","yang yu","raise","👨‍👩‍👧"],["回想","hui xiang","recall","🧠"]
  ],
  "Unit 4 分享是快乐的": [
    ["捐","juan","donate","🎁"],["有效期","you xiao qi","validity period","📆"],["肉类","rou lei","meat type","🥩"],["存放","cun fang","storage","📦"],["冷冻","leng dong","freeze","🧊"],["蔬菜","shu cai","vegetable","🥬"],["水饺","shui jiao","dumpling","🥟"],["酒类","jiu lei","alcohol type","🍷"],["查看","cha kan","check","🔍"],["包装袋","bao zhuang dai","packaging bag","🛍️"],["确保","que bao","ensure","✅"],["完好","wan hao","intact","👌"],["新鲜","xin xian","fresh","🌱"],["食品","shi pin","food","🍲"],["蛋类","dan lei","egg type","🥚"],["速冻","su dong","quick-freeze","❄️"],["汤圆","tang yuan","glutinous rice balls","⚪"],["熟食","shu shi","cooked food","🍛"],["饼干","bing gan","biscuits","🍪"],["村子","cun zi","village","🏘️"],["自私","zi si","selfish","🙅"],["井","jing","well","🕳️"],["愁眉苦脸","chou mei ku lian","wear a worried frown","☹️"],["撒","sa","sprinkle","🤏"],["捧","peng","carry in both hands","🤲"],["缺少","que shao","lack","📉"],["愉快","yu kuai","joyful","😊"],["聊天","liao tian","chat","💬"],["从前","cong qian","in the past","📜"],["互不来往","hu bu lai wang","no interaction","🚷"],["村民","cun min","villagers","👥"],["改变","gai bian","change","🔄"],["点火","dian huo","light a fire","🔥"],["围观","wei guan","look on","👀"],["妇女","fu nv","woman","👩"],["一溜烟","yi liu yan","very quickly","💨"],["肉丸","rou wan","meatball","🧆"],["鲜美","xian mei","delicious","😋"],["感受","gan shou","feel","❤️"],["幸福","xing fu","happiness","🥰"]
  ],
  "Unit 5 我的东西找到了": [
    ["小贩中心","xiao fan zhong xin","hawker centre","🍜"],["银色","yin se","silver","🥈"],["车资卡","che zi ka","Ez-link card","💳"],["一叠","yi die","a stack","📚"],["钞票","chao piao","notes / money","💵"],["硬币","ying bi","coins","🪙"],["联系","lian xi","contact","📞"],["早晨","zao chen","morning","🌅"],["丢失","diu shi","lose","❓"],["招领","zhao ling","find a lost item","📢"],["员工","yuan gong","staff","👨‍💼"],["收银台","shou yin tai","cashier","🧾"],["失主","shi zhu","owner of lost property","🙋"],["认领","ren ling","claim","☝️"],["摇晃","yao huang","wobble","🫨"],["争先恐后","zheng xian kong hou","strive to be first","🏃"],["呆住","dai zhu","stunned","😳"],["傻傻地","sha sha de","in a silly manner","😅"],["阻拦","zu lan","obstruct","⛔"],["麻烦","ma fan","trouble somebody","🙇"],["诚实","cheng shi","honest","🫶"],["善良","shan liang","kind","💗"],["天色","tian se","colour of the sky","🌌"],["阴沉沉","yin chen chen","gloomy","☁️"],["只顾","zhi gu","pre-occupied with","🎯"],["银行","yin hang","bank","🏦"],["高声","gao sheng","loudly","📣"],["情景","qing jing","scene","🎬"],["回过神","hui guo shen","come back to one's senses","😮"],["不约而同","bu yue er tong","act together without discussion","🤝"],["喜出望外","xi chu wang wai","overjoyed","🤩"],["连声","lian sheng","say repeatedly","🔁"],["数一数","shu yi shu","count","🔢"]
  ],
  "Unit 6 一千桶水": [
    ["海洋","hai yang","ocean","🌊"],["鼻孔","bi kong","nostril","👃"],["浮","fu","float","🛟"],["皮肤","pi fu","skin","🧴"],["一层","yi ceng","a layer of","🧅"],["厚","hou","thick","📚"],["深海","shen hai","deep sea","🐋"],["浅海","qian hai","shallow sea","🏖️"],["头顶","tou ding","crown of the head","👑"],["水面","shui mian","water surface","💧"],["呼吸","hu xi","breathe","🌬️"],["水柱","shui zhu","water spout","⛲"],["保温","bao wen","heat preservation","♨️"],["大多","da duo","mostly","➕"],["死","si","die","🥀"],["泼","po","splash","💦"],["大概","da gai","estimate","🤔"],["喘着气","chuan zhe qi","panting","🥵"],["透","tou","thorough","🔎"],["抽水机","chou shui ji","water pump","🚰"],["载","zai","load","🚚"],["涨潮","zhang chao","high tide","🌊"],["一波一波","yi bo yi bo","wave after wave","〰️"],["激动","ji dong","excitement","😃"],["无意间","wu yi jian","unexpectedly","✨"],["拍打","pai da","flap","👏"],["团团转","tuan tuan zhuan","run around in circles","🔄"],["来来回回","lai lai hui hui","back and forth","↔️"],["到底","dao di","in the end","❔"],["有救","you jiu","able to rescue","🛟"],["打过来","da guo lai","hit over","🌊"],["波浪","bo lang","waves","🌊"],["道谢","dao xie","express thanks","🙏"],["依依不舍","yi yi bu she","reluctantly","🥹"],["道别","dao bie","bid farewell","👋"]
  ],
  "Unit 7 和时间赛跑": [
    ["陆地","lu di","land","🌍"],["汉字","han zi","Chinese characters","字"],["制造","zhi zao","manufacture","🏭"],["足迹","zu ji","footprint","👣"],["网络","wang luo","the Internet","🌐"],["未来","wei lai","future","🚀"],["恐龙","kong long","dinosaur","🦖"],["灭绝","mie jue","extinct","💀"],["发明","fa ming","invent","💡"],["飞行","fei xing","fly","✈️"],["天才","tian cai","genius","🧠"],["百分之一","bai fen zhi yi","one percent","1%"],["灵感","ling gan","inspiration","💡"],["汗水","han shui","sweat","💦"],["世纪","shi ji","century","100"],["年代","nian dai","decade","📅"],["美国","mei guo","United States of America","🇺🇸"],["太空人","tai kong ren","astronaut","🧑‍🚀"],["月球","yue qiu","moon","🌕"],["人类","ren lei","mankind","👨‍👩‍👧‍👦"],["遍布","bian bu","spread over","🗺️"],["瘦弱","shou ruo","frail","🪶"],["永远","yong yuan","forever","♾️"],["曾经","ceng jing","once","🕰️"],["年龄","nian ling","age","🎂"],["一眨眼","yi zha yan","in a blink of an eye","😉"],["输","shu","lose","😞"],["赢","ying","win","🏆"],["节省","jie sheng","save","💰"],["珍惜","zhen xi","treasure","💖"],["赛跑","sai pao","race","🏃"],["去世","qu shi","pass away","🕯️"],["难过","nan guo","sad","😢"],["身影","shen ying","figure","👤"],["浮现","fu xian","emerge","🌫️"],["脑海","nao hai","brain / mind","🧠"],["睡着","shui zhao","fell asleep","😴"],["世上","shi shang","in the world","🌏"],["所有","suo you","all","🌟"],["事物","shi wu","things","📦"],["年纪","nian ji","age","👵"],["光阴","guang yin","time","⏳"],["每当","mei dang","whenever","🔁"],["钟声","zhong sheng","sound of the bell","🔔"],["想法","xiang fa","idea","💭"],["上气不接下气","shang qi bu jie xia qi","out of breath","🥵"],["露着","lu zhe","exposing","👀"],["禁不住","jin bu zhu","cannot help but","🙊"],["此后","ci hou","thereafter","➡️"],["宝贵","bao gui","valuable","💎"],["似乎","si hu","seems like","🤔"],["作用","zuo yong","effect","⚙️"]
  ],
  "Unit 8 很久很久以前": [
    ["增添","zeng tian","add","➕"],["花木兰","hua mu lan","Mulan","⚔️"],["票价","piao jia","ticket price","🎫"],["免费","mian fei","free","🆓"],["订票","ding piao","book tickets","🎟️"],["装扮","zhuang ban","dress up as","👗"],["打仗","da zhang","go to war","⚔️"],["露天","lu tian","open air","🌤️"],["举办","ju ban","hold an event","🎪"],["兰花","lan hua","orchid","🌸"],["成人","cheng ren","adult","🧑"],["儿童","er tong","children","🧒"],["网站","wang zhan","website","🌐"],["领取","ling qu","receive","📥"],["简介","jian jie","synopsis","📄"],["父亲","fu qin","father","👨"],["敌人","di ren","enemy","🦹"],["攻打","gong da","attack","🏹"],["爹","die","father","👨"],["孝心","xiao xin","filial piety","❤️"],["战场","zhan chang","battlefield","🏟️"],["杀","sha","kill","⚔️"],["胜仗","sheng zhang","victory","🏆"],["打败","da bai","defeat","🥊"],["家乡","jia xiang","hometown","🏡"],["英雄","ying xiong","hero","🦸"],["从军","cong jun","join the army","🪖"],["第一场","di yi chang","first scene","🎭"],["边关","bian guan","border","🚧"],["一身","yi shen","a body of","👕"],["可惜","ke xi","unfortunately","😔"],["退场","tui chang","exit scene","🚪"],["母亲","mu qin","mother","👩"],["进场","jin chang","enter scene","➡️"],["免礼","mian li","dispense with formalities","🙇"],["娘","niang","mother","👩"],["女扮男装","nv ban nan zhuang","woman dressed as man","🎭"],["放心","fang xin","rest assured","😌"],["将军","jiang jun","general","🫡"],["金子","jin zi","gold","🥇"],["银子","yin zi","silver","🥈"],["多谢","duo xie","thank you","🙏"],["各位","ge wei","everyone","👥"],["开玩笑","kai wan xiao","joke","😂"],["当年","dang nian","then","📜"],["剧终","ju zhong","end of play","🎬"]
  ]
};

const unitNames = Object.keys(units);

const tonePinyin = {
  "露营":"lù yíng", "探险":"tàn xiǎn", "袜子":"wà zi", "手电筒":"shǒu diàn tǒng", "防止":"fáng zhǐ", "单独":"dān dú", "禁止":"jìn zhǐ", "贵重":"guì zhòng", "安排":"ān pái", "野外":"yě wài", "营火会":"yíng huǒ huì", "营地":"yíng dì", "物品清单":"wù pǐn qīng dān", "卫生用品":"wèi shēng yòng pǐn", "内衣":"nèi yī", "内裤":"nèi kù", "睡袋":"shuì dài", "防蚊用品":"fáng wén yòng pǐn", "注意事项":"zhù yì shì xiàng", "露营期间":"lù yíng qī jiān", "行动":"xíng dòng", "保管":"bǎo guǎn", "竞赛":"jìng sài", "绑":"bǎng", "齐心协力":"qí xīn xié lì", "配合":"pèi hé", "狼吞虎咽":"láng tūn hǔ yàn", "顿":"dùn", "红烧排骨":"hóng shāo pái gǔ", "椰树":"yē shù", "黄昏":"huáng hūn", "同伴":"tóng bàn", "住处":"zhù chù", "不管三七二十一":"bù guǎn sān qī èr shí yī", "闪着":"shǎn zhe", "景色":"jǐng sè",
  "测试":"cè shì", "正确":"zhèng què", "号码":"hào mǎ", "填写":"tián xiě", "格子":"gé zi", "昏暗":"hūn àn", "距离":"jù lí", "户外":"hù wài", "强烈":"qiáng liè", "明亮":"míng liàng", "平板":"píng bǎn", "电脑":"diàn nǎo", "定期":"dìng qī", "而且":"ér qiě", "隔":"gé", "惨":"cǎn", "盯":"dīng", "头疼":"tóu téng", "咳嗽":"ké sou", "诊所":"zhěn suǒ", "下降":"xià jiàng", "模糊":"mó hu", "瞎":"xiā", "用心":"yòng xīn", "光线":"guāng xiàn", "充足":"chōng zú", "放松":"fàng sōng", "目不转睛":"mù bù zhuǎn jīng", "无精打采":"wú jīng dǎ cǎi", "常客":"cháng kè", "发黑":"fā hēi", "痛苦":"tòng kǔ", "伤害":"shāng hài",
  "材料":"cái liào", "紫菜":"zǐ cài", "调味料":"tiáo wèi liào", "盐":"yán", "形状":"xíng zhuàng", "搅拌":"jiǎo bàn", "锅":"guō", "营养":"yíng yǎng", "鸡蛋":"jī dàn", "去皮":"qù pí", "作为":"zuò wéi", "嘴巴":"zuǐ ba", "惊喜":"jīng xǐ", "异口同声":"yì kǒu tóng shēng", "聚会":"jù huì", "犯":"fàn", "错误":"cuò wù", "似的":"shì de", "烦恼":"fán nǎo", "安慰":"ān wèi", "爱惜":"ài xī", "劳累":"láo lèi", "可贵":"kě guì", "沉默":"chén mò", "当然":"dāng rán", "谈论":"tán lùn", "祝福":"zhù fú", "七嘴八舌":"qī zuǐ bā shé", "身份证":"shēn fèn zhèng", "养育":"yǎng yù", "回想":"huí xiǎng",
  "捐":"juān", "有效期":"yǒu xiào qī", "肉类":"ròu lèi", "存放":"cún fàng", "冷冻":"lěng dòng", "蔬菜":"shū cài", "水饺":"shuǐ jiǎo", "酒类":"jiǔ lèi", "查看":"chá kàn", "包装袋":"bāo zhuāng dài", "确保":"què bǎo", "完好":"wán hǎo", "新鲜":"xīn xiān", "食品":"shí pǐn", "蛋类":"dàn lèi", "速冻":"sù dòng", "汤圆":"tāng yuán", "熟食":"shú shí", "饼干":"bǐng gān", "村子":"cūn zi", "自私":"zì sī", "井":"jǐng", "愁眉苦脸":"chóu méi kǔ liǎn", "撒":"sǎ", "捧":"pěng", "缺少":"quē shǎo", "愉快":"yú kuài", "聊天":"liáo tiān", "从前":"cóng qián", "互不来往":"hù bù lái wǎng", "村民":"cūn mín", "改变":"gǎi biàn", "点火":"diǎn huǒ", "围观":"wéi guān", "妇女":"fù nǚ", "一溜烟":"yī liù yān", "肉丸":"ròu wán", "鲜美":"xiān měi", "感受":"gǎn shòu", "幸福":"xìng fú",
  "小贩中心":"xiǎo fàn zhōng xīn", "银色":"yín sè", "车资卡":"chē zī kǎ", "一叠":"yī dié", "钞票":"chāo piào", "硬币":"yìng bì", "联系":"lián xì", "早晨":"zǎo chen", "丢失":"diū shī", "招领":"zhāo lǐng", "员工":"yuán gōng", "收银台":"shōu yín tái", "失主":"shī zhǔ", "认领":"rèn lǐng", "摇晃":"yáo huàng", "争先恐后":"zhēng xiān kǒng hòu", "呆住":"dāi zhù", "傻傻地":"shǎ shǎ de", "阻拦":"zǔ lán", "麻烦":"má fan", "诚实":"chéng shí", "善良":"shàn liáng", "天色":"tiān sè", "阴沉沉":"yīn chén chén", "只顾":"zhǐ gù", "银行":"yín háng", "高声":"gāo shēng", "情景":"qíng jǐng", "回过神":"huí guò shén", "不约而同":"bù yuē ér tóng", "喜出望外":"xǐ chū wàng wài", "连声":"lián shēng", "数一数":"shǔ yi shǔ",
  "海洋":"hǎi yáng", "鼻孔":"bí kǒng", "浮":"fú", "皮肤":"pí fū", "一层":"yī céng", "厚":"hòu", "深海":"shēn hǎi", "浅海":"qiǎn hǎi", "头顶":"tóu dǐng", "水面":"shuǐ miàn", "呼吸":"hū xī", "水柱":"shuǐ zhù", "保温":"bǎo wēn", "大多":"dà duō", "死":"sǐ", "泼":"pō", "大概":"dà gài", "喘着气":"chuǎn zhe qì", "透":"tòu", "抽水机":"chōu shuǐ jī", "载":"zài", "涨潮":"zhǎng cháo", "一波一波":"yī bō yī bō", "激动":"jī dòng", "无意间":"wú yì jiān", "拍打":"pāi dǎ", "团团转":"tuán tuán zhuàn", "来来回回":"lái lái huí huí", "到底":"dào dǐ", "有救":"yǒu jiù", "打过来":"dǎ guò lái", "波浪":"bō làng", "道谢":"dào xiè", "依依不舍":"yī yī bù shě", "道别":"dào bié",
  "陆地":"lù dì", "汉字":"hàn zì", "制造":"zhì zào", "足迹":"zú jì", "网络":"wǎng luò", "未来":"wèi lái", "恐龙":"kǒng lóng", "灭绝":"miè jué", "发明":"fā míng", "飞行":"fēi xíng", "天才":"tiān cái", "百分之一":"bǎi fēn zhī yī", "灵感":"líng gǎn", "汗水":"hàn shuǐ", "世纪":"shì jì", "年代":"nián dài", "美国":"měi guó", "太空人":"tài kōng rén", "月球":"yuè qiú", "人类":"rén lèi", "遍布":"biàn bù", "瘦弱":"shòu ruò", "永远":"yǒng yuǎn", "曾经":"céng jīng", "年龄":"nián líng", "一眨眼":"yī zhǎ yǎn", "输":"shū", "赢":"yíng", "节省":"jié shěng", "珍惜":"zhēn xī", "赛跑":"sài pǎo", "去世":"qù shì", "难过":"nán guò", "身影":"shēn yǐng", "浮现":"fú xiàn", "脑海":"nǎo hǎi", "睡着":"shuì zháo", "世上":"shì shàng", "所有":"suǒ yǒu", "事物":"shì wù", "年纪":"nián jì", "光阴":"guāng yīn", "每当":"měi dāng", "钟声":"zhōng shēng", "想法":"xiǎng fǎ", "上气不接下气":"shàng qì bù jiē xià qì", "露着":"lù zhe", "禁不住":"jīn bu zhù", "此后":"cǐ hòu", "宝贵":"bǎo guì", "似乎":"sì hū", "作用":"zuò yòng",
  "增添":"zēng tiān", "花木兰":"huā mù lán", "票价":"piào jià", "免费":"miǎn fèi", "订票":"dìng piào", "装扮":"zhuāng bàn", "打仗":"dǎ zhàng", "露天":"lù tiān", "举办":"jǔ bàn", "兰花":"lán huā", "成人":"chéng rén", "儿童":"ér tóng", "网站":"wǎng zhàn", "领取":"lǐng qǔ", "简介":"jiǎn jiè", "父亲":"fù qīn", "敌人":"dí rén", "攻打":"gōng dǎ", "爹":"diē", "孝心":"xiào xīn", "战场":"zhàn chǎng", "杀":"shā", "胜仗":"shèng zhàng", "打败":"dǎ bài", "家乡":"jiā xiāng", "英雄":"yīng xióng", "从军":"cóng jūn", "第一场":"dì yī chǎng", "边关":"biān guān", "一身":"yī shēn", "可惜":"kě xī", "退场":"tuì chǎng", "母亲":"mǔ qīn", "进场":"jìn chǎng", "免礼":"miǎn lǐ", "娘":"niáng", "女扮男装":"nǚ bàn nán zhuāng", "放心":"fàng xīn", "将军":"jiāng jūn", "金子":"jīn zi", "银子":"yín zi", "多谢":"duō xiè", "各位":"gè wèi", "开玩笑":"kāi wán xiào", "当年":"dāng nián", "剧终":"jù zhōng"
};

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function makeCards(unitName) {
  const rows = units[unitName] || [];
  return rows.map(([word, pinyin, english, emoji], i) => ({
    word,
    pinyin: tonePinyin[word] || pinyin,
    english,
    emoji,
    id: `${unitName}-${i}`,
  }));
}

function runDataTests() {
  console.assert(unitNames.length === 8, "There should be exactly 8 units.");
  console.assert(units["Unit 1 到户外去"].length === 36, "Unit 1 should have 36 cards.");
  console.assert(units["Unit 7 和时间赛跑"].length === 52, "Unit 7 should have 52 cards.");
  console.assert(makeCards("Unit 8 很久很久以前")[0].word === "增添", "Unit 8 first card should be 增添.");
  console.assert(makeCards("Unit 5 我的东西找到了").some((card) => card.word === "小贩中心"), "Unit 5 should include 小贩中心.");
  console.assert(makeCards("Unit 1 到户外去")[0].pinyin === "lù yíng", "Pinyin should include tone marks.");
  console.assert(makeCards("Unit 8 很久很久以前").some((card) => card.pinyin.includes("ǚ")), "Pinyin should support ü tone marks.");
}
runDataTests();

export default function FlashcardApp() {
  const [unit, setUnit] = useState(unitNames[0]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const cards = useMemo(() => {
    const list = makeCards(unit);
    return shuffle ? shuffleArray(list) : list;
  }, [unit, shuffle]);

  const safeIndex = Math.min(index, Math.max(cards.length - 1, 0));
  const card = cards[safeIndex] || { word: "", pinyin: "", english: "", emoji: "❔", id: "empty" };
  const progress = cards.length ? Math.round(((safeIndex + 1) / cards.length) * 100) : 0;

  function changeUnit(event) {
    setUnit(event.target.value);
    setIndex(0);
    setFlipped(false);
  }

  function toggleShuffle() {
    setShuffle((current) => !current);
    setIndex(0);
    setFlipped(false);
  }

  function next() {
    setIndex((current) => (current + 1) % cards.length);
    setFlipped(false);
  }

  function prev() {
    setIndex((current) => (current - 1 + cards.length) % cards.length);
    setFlipped(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-sky-50 p-4 md:p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl">P5 Chinese Flash Cards</h1>
          <p className="text-slate-600">Front: Chinese word + picture · Back: Hanyu Pinyin + English</p>
        </div>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="space-y-4 p-4 md:p-6">
            <div className="grid gap-3 md:grid-cols-[1fr_auto_auto] md:items-center">
              <label className="sr-only" htmlFor="unit-select">Choose unit</label>
              <select
                id="unit-select"
                value={unit}
                onChange={changeUnit}
                className="h-10 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-slate-400"
              >
                {unitNames.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <Button variant="outline" className="rounded-xl" onClick={toggleShuffle}>
                {shuffle ? "Original Order" : "Shuffle"}
              </Button>
              <Button variant="outline" className="rounded-xl" onClick={() => setShowAll((current) => !current)}>
                {showAll ? "Hide Word List" : "Show Word List"}
              </Button>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full bg-slate-900 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <div className="text-center text-sm text-slate-600">Card {safeIndex + 1} / {cards.length}</div>
          </CardContent>
        </Card>

        <button type="button" className="block w-full text-left" onClick={() => setFlipped((current) => !current)}>
          <motion.div
            key={`${card.id}-${flipped}`}
            initial={{ rotateY: flipped ? -90 : 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="cursor-pointer"
          >
            <Card className="min-h-[360px] rounded-3xl border-2 bg-white shadow-lg">
              <CardContent className="flex min-h-[360px] flex-col items-center justify-center p-8 text-center">
                {!flipped ? (
                  <>
                    <div className="mb-6 text-8xl md:text-9xl" aria-label="picture">{card.emoji}</div>
                    <div className="mb-4 text-5xl font-bold md:text-7xl">{card.word}</div>
                    <p className="text-slate-500">Click card to flip</p>
                  </>
                ) : (
                  <>
                    <div className="mb-6 text-3xl font-bold md:text-5xl">{card.pinyin}</div>
                    <div className="mb-8 text-2xl text-slate-700 md:text-4xl">{card.english}</div>
                    <div className="text-6xl">{card.emoji}</div>
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </button>

        <div className="flex justify-center gap-3">
          <Button className="rounded-xl px-8" variant="outline" onClick={prev}>Previous</Button>
          <Button className="rounded-xl px-8" onClick={() => setFlipped((current) => !current)}>Flip</Button>
          <Button className="rounded-xl px-8" variant="outline" onClick={next}>Next</Button>
        </div>

        {showAll && (
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4 md:p-6">
              <h2 className="mb-4 text-xl font-bold">Word List</h2>
              <div className="grid gap-2 md:grid-cols-2">
                {cards.map((c, i) => (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => {
                      setIndex(i);
                      setFlipped(false);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="rounded-xl border p-3 text-left transition hover:bg-slate-50"
                  >
                    <span className="mr-2 text-2xl">{c.emoji}</span>
                    <span className="font-semibold">{c.word}</span>
                    <span className="text-slate-500"> · {c.pinyin} · {c.english}</span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
