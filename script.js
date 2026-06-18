// MCQ Questions Data for Grade 11 History - Lesson 2
const DEFAULT_QUIZ_DATA = [
    {
        id: 1,
        question: "බ්‍රිතාන්‍යයන් ශ්‍රී ලංකාව කෙරෙහි අවධානය යොමු කිරීමට බලපෑ ප්‍රධානතම භූගෝලීය සාධකය කුමක්ද?",
        options: [
            "දිවයිනේ සාරවත් පස",
            "ලංකාව සතු ස්වභාවික වරායන්, විශේෂයෙන්ම ත්‍රිකුණාමල වරාය",
            "ගංගා පද්ධතියේ පිහිටීම",
            "රට මැද පිහිටි කඳුවැටි"
        ],
        answer: 1, // index of option (0-3), so 1 is Option 2
        explanation: "ඉන්දියන් සාගරයේ නාවික මාර්ගවල මධ්‍යගතව පිහිටීම සහ ස්වභාවික ආරක්ෂාව සහිත ගැඹුරු ත්‍රිකුණාමල වරාය සතුවීම බ්‍රිතාන්‍යයන්ගේ ප්‍රධාන අවධානයට ලක් විය."
    },
    {
        id: 2,
        question: "ලන්දේසි පාලක 5 වන විලියම් ස්ටැඩ්හෝල්ඩර් කුමරු විසින් බ්‍රිතාන්‍යයන් වෙත නිකුත් කරන ලද, ලංකාවේ මුහුදුබඩ ප්‍රදේශ බ්‍රිතාන්‍යයන්ට භාර දෙන ලෙස ලියන ලද ලිපි හැඳින්වෙන්නේ කුමන නමකින්ද?",
        options: [
            "අමියන්ස් ලිපි",
            "ලන්ඩන් ලිපි",
            "ක්‍රියූ ලිපි (Kew Letters)",
            "පැරිස් ලිපි"
        ],
        answer: 2,
        explanation: "ප්‍රංශ ආක්‍රමණය හමුවේ එංගලන්තයට පලාගිය 5 වන විලියම් රජු, බ්‍රිතාන්‍යයේ ක්‍රියූ (Kew) මාළිගයේ සිට ලංකාවේ ලන්දේසි පාලකයන්ට ලියා යැවූ ලිපි මෙසේ හැඳින්වේ."
    },
    {
        id: 3,
        question: "උඩරට රාජධානිය සමඟ රාජ්‍ය තාන්ත්‍රික සබඳතා ඇති කර ගැනීම සඳහා බ්‍රිතාන්‍යයන් විසින් මුලින්ම (1762 දී) එවනු ලැබූ දූතයා කවුද?",
        options: [
            "හියු බොයිඩ්",
            "ජෝන් පයිබස්",
            "රොබට් ඇන්ඩෲස්",
            "ජෝන් ඩොයිලි"
        ],
        answer: 1,
        explanation: "කීර්ති ශ්‍රී රාජසිංහ රජු හමුවී ලන්දේසීන්ට එරෙහිව සහාය දීමට සාකච්ඡා කිරීමට මදුරාසි ආණ්ඩුව විසින් ජෝන් පයිබස් මුලින්ම එවන ලදී."
    },
    {
        id: 4,
        question: "ක්‍රි.ව. 1782 දී දෙවන වරට උඩරටට පැමිණි බ්‍රිතාන්‍ය දූතයා වූයේ කවුද?",
        options: [
            "හියු බොයිඩ්",
            "රොබට් ඇන්ඩෲස්",
            "ජෝන් පයිබස්",
            "ෆ්‍රෙඩරික් නෝත්"
        ],
        answer: 0,
        explanation: "රාජාධි රාජසිංහ රජු සිහසුනට පත් වූ මුල් භාගයේදී සහාය පැතීමට හියු බොයිඩ් පැමිණි නමුත් රජු ලන්දේසීන් කෙරෙහි කලකිරීමෙන් සිටි නිසා සාකච්ඡා අසාර්ථක විය."
    },
    {
        id: 5,
        question: "ක්‍රි.ව. 1795 දී උඩරට රාජධානිය සමඟ ගිවිසුමක් ඇති කර ගැනීමට උත්සාහ කළ බ්‍රිතාන්‍ය දූතයා කවුද?",
        options: [
            "ජෝන් පයිබස්",
            "හියු බොයිඩ්",
            "රොබට් ඇන්ඩෲස්",
            "තෝමස් මේට්ලන්ඩ්"
        ],
        answer: 2,
        explanation: "රොබට් ඇන්ඩෲස් විසින් රජු සමඟ තාවකාලික ගිවිසුමක් සකස් කළත්, පසුව ඇති වූ දේශපාලන වෙනස්කම් මත උඩරට පාර්ශවය එය ප්‍රතික්ෂේප කළේය."
    },
    {
        id: 6,
        question: "ලංකාවේ ලන්දේසීන් සතු මුහුදුබඩ ප්‍රදේශ බ්‍රිතාන්‍යයන් විසින් නිල වශයෙන් අත්පත් කරගනු ලැබුවේ කුමන වර්ෂයේදීද?",
        options: [
            "ක්‍රි.ව. 1796",
            "ක්‍රි.ව. 1802",
            "ක්‍රි.ව. 1815",
            "ක්‍රි.ව. 1818"
        ],
        answer: 0,
        explanation: "ක්‍රි.ව. 1796 පෙබරවාරි මාසයේදී ලන්දේසි ආණ්ඩුකාර වැන් ඇන්ගල්බෙක් කොළඹ කොටුව බ්‍රිතාන්‍යයන්ට භාර දීමත් සමඟ මුහුදුබඩ පාලනය අවසන් විය."
    },
    {
        id: 7,
        question: "ලන්දේසීන්ගෙන් ලබාගත් මුහුදුබඩ ප්‍රදේශ මුලින්ම (1796 - 1798) පාලනය කරනු ලැබුවේ කවුරුන් විසින්ද?",
        options: [
            "බ්‍රිතාන්‍ය කිරීටය සෘජුවම",
            "ඉංග්‍රීසි පෙරදිග වෙළෙඳ සමාගමේ මදුරාසි පාලනය",
            "ලන්දේසි පෙරදිග වෙළෙඳ සමාගම",
            "උඩරට රජතුමා"
        ],
        answer: 1,
        explanation: "අලුතින් අත්පත් කරගත් ප්‍රදේශ මුලින්ම පාලනය කරන ලද්දේ ඉන්දියාවේ පිහිටි බ්‍රිතාන්‍ය පෙරදිග වෙළෙඳ සමාගමේ මදුරාසි ආණ්ඩුව මඟිනි."
    },
    {
        id: 8,
        question: "මදුරාසි පාලන සමයේදී ලංකාවේ ජනතාව පීඩාවට පත් කරමින් පැනවූ අසාධාරණ බද්ද කුමක්ද?",
        options: [
            "ඇඟ බද්ද",
            "කරත්ත බද්ද",
            "පොල්ගස් බද්ද",
            "වී බද්ද"
        ],
        answer: 2,
        explanation: "පොල් ගසකට සත 1 බැගින් අය කළ 'පොල් බද්ද' සහ බදු එකතු කිරීමට දකුණු ඉන්දියානු නිලධාරීන් (අමල්දාරිවරුන්) යෙදවීම මුහුදුබඩ වැසියන්ගේ දැඩි කෝපයට හේතු විය."
    },
    {
        id: 9,
        question: "මදුරාසි පාලනයේ බදු ප්‍රතිපත්තියට සහ නිලධාරීන්ගේ තාඩන පීඩනවලට එරෙහිව ලංකාවේ මුහුදුබඩ ප්‍රදේශවල ජනතාව කැරලි ගැසුවේ කුමන වර්ෂයේදීද?",
        options: [
            "ක්‍රි.ව. 1797",
            "ක්‍රි.ව. 1803",
            "ක්‍රි.ව. 1815",
            "ක්‍රි.ව. 1818"
        ],
        answer: 0,
        explanation: "අසාධාරණ බදු ක්‍රමයට එරෙහිව 1797 දී මුහුදුබඩ ප්‍රදේශවල මහා ජනතා කැරැල්ලක් ඇති වූ අතර එය මර්දනය කිරීමට බ්‍රිතාන්‍යයන්ට සිදු විය."
    },
    {
        id: 10,
        question: "ලංකාවේ ප්‍රථම බ්‍රිතාන්‍ය ආණ්ඩුකාරවරයා ලෙස පත්ව ආවේ කවුද?",
        options: [
            "තෝමස් මේට්ලන්ඩ්",
            "රොබට් බ්‍රවුන්රිග්",
            "ෆ්‍රෙඩරික් නෝත්",
            "එඩ්වඩ් බාන්ස්"
        ],
        answer: 2,
        explanation: "1798 ඔක්තෝබර් මස ලංකාවට පැමිණි ප්‍රෙඩරික් නෝත් (Frederick North) ප්‍රථම බ්‍රිතාන්‍ය ආණ්ඩුකාරවරයා වේ."
    },
    {
        id: 11,
        question: "ලංකාවේ මුහුදුබඩ ප්‍රදේශ බ්‍රිතාන්‍යයේ න්‍යායානුකූල යටත් විජිතයක් (Crown Colony) බවට පත් කළ ජාත්‍යන්තර ගිවිසුම කුමක්ද?",
        options: [
            "උඩරට ගිවිසුම",
            "අමියන්ස් ගිවිසුම (Treaty of Amiens)",
            "පැරිස් ගිවිසුම",
            "වර්සේල්ස් ගිවිසුම"
        ],
        answer: 1,
        explanation: "ප්‍රංශය සහ බ්‍රිතාන්‍යය අතර ඇතිවූ අමියන්ස් සාම ගිවිසුම මඟින් ලංකාවේ මුහුදුබඩ ප්‍රදේශ බ්‍රිතාන්‍ය කිරීටයට සෘජුවම අයත් යටත් විජිතයක් ලෙස පිළිගනු ලැබීය."
    },
    {
        id: 12,
        question: "අමියන්ස් ගිවිසුම අත්සන් කරනු ලැබුවේ කුමන වර්ෂයේදීද?",
        options: [
            "1796",
            "1798",
            "1802",
            "1815"
        ],
        answer: 2,
        explanation: "අමියන්ස් සාම ගිවිසුම අත්සන් කරන ලද්දේ ක්‍රි.ව. 1802 දීය."
    },
    {
        id: 13,
        question: "උඩරට සිහසුන ලබා ගැනීම සඳහා පිළිමතලාවුවේ මහා අධිකාරම් විසින් කුමන කුමාරයාව ශ්‍රී වික්‍රම රාජසිංහ නමින් රජ කරවන ලද්දේ ද?",
        options: [
            "කන්නසාමි කුමරු",
            "මුත්තුසාමි කුමරු",
            "ශ්‍රී වීරපරාක්‍රම නරේන්ද්‍රසිංහ කුමරු",
            "දොරේසාමි කුමරු"
        ],
        answer: 0,
        explanation: "1798 දී රාජාධි රාජසිංහ රජුගේ මරණයෙන් පසු පිළිමතලාවුවේ විසින් රහසිගත උපක්‍රම මඟින් 18 හැවිරිදි කන්නසාමි කුමරු ශ්‍රී වික්‍රම රාජසිංහ නමින් රජ කරවන ලදී."
    },
    {
        id: 14,
        question: "ෆ්‍රෙඩරික් නෝත් ආණ්ඩුකාරවරයා විසින් උඩරට ආක්‍රමණය කිරීමට මූලික වශයෙන් යොදාගත් ප්‍රෝඩාව කුමක්ද?",
        options: [
            "ශ්‍රී වික්‍රම රාජසිංහ රජු බ්‍රිතාන්‍යයන්ට පහර දීම",
            "උඩරට රාජධානියට අයත් වෙළෙඳුන් පිරිසකගේ බඩු බාහිරාදිය උඩරටදී රාජසන්තක කිරීම",
            "පිළිමතලාවුවේගේ ආරාධනය",
            "ලන්දේසීන් උඩරට ආක්‍රමණය කිරීම"
        ],
        answer: 1,
        explanation: "පුත්තලමෙන් උඩරටට ගිය බ්‍රිතාන්‍ය යටත් වැසියන් වූ වෙළෙඳුන්ගේ පුවක් තොගයක් රාජසන්තක කිරීමට උඩරට රජු කටයුතු කිරීම යුද්ධය ප්‍රකාශ කිරීමට බ්‍රිතාන්‍යයන් නිදහසට කරුණක් කර ගත්තේය."
    },
    {
        id: 15,
        question: "1803 බ්‍රිතාන්‍යයන් උඩරට ආක්‍රමණය කළ අවස්ථාවේදී ඔවුන් විසින් සිහසුනට පත් කිරීමට උත්සාහ කළ රජුගේ ඥාති කුමාරයා කවුද?",
        options: [
            "කන්නසාමි",
            "මුත්තුසාමි",
            "දොරේසාමි",
            "රංගසාමි"
        ],
        answer: 1,
        explanation: "ශ්‍රී වික්‍රම රාජසිංහ රජුට එරෙහිව සිහසුන ඉල්ලා පලා ගොස් බ්‍රිතාන්‍ය රැකවරණය ලැබූ මුත්තුසාමි කුමරු බ්‍රිතාන්‍යයන්ගේ රූකඩ පාලකයෙකු ලෙස පත් කිරීමට උත්සාහ කෙරිණි."
    },
    {
        id: 16,
        question: "1803 උඩරට ආක්‍රමණය මෙහෙයවූ බ්‍රිතාන්‍ය සෙන්පතියා කවුද?",
        options: [
            "මේජර් ජෙනරාල් මැක්ඩොවල්",
            "මේජර් ඩේවි",
            "කර්නල් හුක්",
            "සර් රොබට් බ්‍රවුන්රිග්"
        ],
        answer: 0,
        explanation: "1803 පෙබරවාරියේදී කොළඹින් හා ත්‍රිකුණාමලයෙන් ගමන් ආරම්භ කළ බ්‍රිතාන්‍ය සේනාව මෙහෙයවන ලද්දේ මේජර් ජෙනරාල් මැක්ඩොවල් විසිනි."
    },
    {
        id: 17,
        question: "1803 උඩරට සටනේදී බ්‍රිතාන්‍ය හමුදාව අසාර්ථක වූ පසු, සිංහල හමුදා අතින් සිරකරුවෙකු බවට පත් වූ බ්‍රිතාන්‍ය නිලධාරියා කවුද?",
        options: [
            "මේජර් මැක්ඩොවල්",
            "මේජර් ඩේවි",
            "රොබට් ඇන්ඩෲස්",
            "ජෝන් ඩොයිලි"
        ],
        answer: 1,
        explanation: "උඩරට රඳවා සිටි හමුදාව භාරව සිටි මේජර් ඩේවි (Major Davie) යටත් වීමෙන් පසු ඔහුගේ හමුදාව වටකර විනාශ කරන ලද අතර ඔහුව සිරකරුවෙකු ලෙස රඳවා ගන්නා ලදී."
    },
    {
        id: 18,
        question: "ශ්‍රී වික්‍රම රාජසිංහ රජු විසින් පිළිමතලාවුවේ මහා අධිකාරම්වරයාව මරණ දණ්ඩනයට පත් කළේ කුමන වර්ෂයේදීද?",
        options: [
            "ක්‍රි.ව. 1803",
            "ක්‍රි.ව. 1811",
            "ක්‍රි.ව. 1815",
            "ක්‍රි.ව. 1818"
        ],
        answer: 1,
        explanation: "රජු ඝාතනය කිරීමට කුමන්ත්‍රණය කළ බවට වරදකරු වී පිළිමතලාවුවේ මහා අධිකාරම්වරයාව 1811 දී හිස ගසා මරා දැමීමට රජු නියෝග කළේය."
    },
    {
        id: 19,
        question: "පිළිමතලාවුවේගේ මරණයෙන් පසු උඩරට රාජධානියේ මහා අධිකාරම් ධූරයට පත් වූයේ කවුද?",
        options: [
            "ඇහැලේපොල අධිකාරම්",
            "කැප්පෙටිපොල දිසාවේ",
            "මඩුගල්ලේ දිසාවේ",
            "මිල්ලව දිසාවේ"
        ],
        answer: 0,
        explanation: "පිළිමතලාවුවේගේ මරණයෙන් පසු ඔහුගේ බෑණනුවන් වූ ඇහැලේපොල දිසාවේ මහා අධිකාරම් තනතුරට පත් විය."
    },
    {
        id: 20,
        question: "උඩරට සිංහල රදළයන් සහ රජු අතර ගැටුම් වර්ධනය කිරීමටත්, රහසිගත ඔත්තු සේවයක් පවත්වාගෙන යමින් උඩරට බ්‍රිතාන්‍යයන්ට නතු කරගැනීමටත් මූලිකව ක්‍රියා කළ ඉංග්‍රීසි නිලධාරියා කවුද?",
        options: [
            "රොබට් ඇන්ඩෲස්",
            "ජෝන් ඩොයිලි",
            "මේජර් ඩේවි",
            "රොබට් බ්‍රවුන්රිග්"
        ],
        answer: 1,
        explanation: "ලංකාවේ බ්‍රිතාන්‍ය ඔත්තු සේවයේ ප්‍රධානියා ලෙස කටයුතු කළ සිංහල භාෂාව හා සිරිත් විරිත් ප්‍රගුණ කළ ජෝන් ඩොයිලි විසින් රදළයන් හා රජු අතර භේද ඇති කරවීය."
    },
    {
        id: 21,
        question: "ඇහැලේපොල අධිකාරම්වරයා රජුට එරෙහිව සබරගමුවේදී කැරලි ගැසුවේ කුමන වර්ෂයේදීද?",
        options: [
            "1811",
            "1814",
            "1815",
            "1818"
        ],
        answer: 1,
        explanation: "රජු තමා කෙරෙහි ඇති කරගත් සැකය හා දඬුවම් දීමට උත්සාහ කිරීම නිසා 1814 දී ඇහැලේපොල සබරගමුවේදී රජුට එරෙහිව කැරලි ගසා බ්‍රිතාන්‍යයන් හා එක් විය."
    },
    {
        id: 22,
        question: "ඇහැලේපොල අධිකාරම්වරයා රජුට එරෙහිව කැරලි ගැසීම නිසා කෝපයට පත් ශ්‍රී වික්‍රම රාජසිංහ රජු විසින් කරන ලද අමානුෂික ක්‍රියාව කුමක්ද?",
        options: [
            "ඇහැලේපොලගේ ඥාතීන් සිරගත කිරීම",
            "ඇහැලේපොලගේ බිරිඳ, දරුවන් ඇතුළු පවුලේ සාමාජිකයන් ඝාතනය කිරීම",
            "සබරගමුවේ වැසියන් පිටුවහල් කිරීම",
            "ඇහැලේපොලගේ දේපළ බ්‍රිතාන්‍යයන්ට පැවරීම"
        ],
        answer: 1,
        explanation: "ඇහැලේපොල කොළඹට පලා යාම නිසා කෝප වූ රජු, මහනුවර ඉතිරිව සිටි ඔහුගේ බිරිඳ (ඇහැලේපොල කුමාරිහාමි), දරුවන් සහ පවුලේ ඥාතීන් කෲර ලෙස වද දී මරා දැමීය."
    },
    {
        id: 23,
        question: "රොබට් බ්‍රවුන්රිග් ආණ්ඩුකාරවරයා විසින් උඩරට ආක්‍රමණය කිරීමට නිල වශයෙන් යුද්ධ ප්‍රකාශ කළේ කුමන සිදුවීම මුල් කරගෙනද?",
        options: [
            "බ්‍රිතාන්‍ය වෙළෙඳුන් පිරිසක් මැරීම",
            "බ්‍රිතාන්‍ය යටත් වැසියන් වූ සිංහල වෙළෙඳුන් 10 දෙනෙකුගේ අත්පා කපා වධහිංසා පමුණුවා පිටුවහල් කිරීම",
            "ඇහැලේපොල පවුල ඝාතනය කිරීම",
            "රජු විසින් ත්‍රිකුණාමල වරායට ප්‍රහාරයක් එල්ල කිරීම"
        ],
        answer: 1,
        explanation: "බ්‍රිතාන්‍ය මුහුදුබඩ සීමාවේ සිට වෙළෙඳාමට ගිය සිංහලයන් 10 දෙනෙකු ඔත්තුකරුවන් යැයි සැක කොට රජු විසින් කෲර ලෙස වධහිංසා පමුණුවා එවීමේ සිද්ධිය බ්‍රවුන්රිග් ආක්‍රමණයට හේතුවක් කර ගත්තේය."
    },
    {
        id: 24,
        question: "ශ්‍රී වික්‍රම රාජසිංහ රජු බ්‍රිතාන්‍ය හමුදා අත්අඩංගුවට පත් වූයේ උඩරට කුමන ස්ථානයේදීද?",
        options: [
            "හඟුරන්කෙතදී",
            "මැදමහනුවර ගල්ලැල්ල නිවසේදී",
            "කුණ්ඩසාලේදී",
            "බඹරගලදී"
        ],
        answer: 1,
        explanation: "1815 පෙබරවාරි 18 වන දින මැදමහනුවර ගල්ලැල්ලේ පිහිටි අප්පල්ලාගොඩ ආරච්චිගේ නිවසේ සැඟවී සිටියදී එක්නාගොඩ නිලමේ ඇතුළු පිරිස විසින් රජුව අත්අඩංගුවට ගෙන බ්‍රිතාන්‍යයන්ට භාර දෙන ලදී."
    },
    {
        id: 25,
        question: "ශ්‍රී වික්‍රම රාජසිංහ රජුව බ්‍රිතාන්‍යයන් විසින් පිටුවහල් කරනු ලැබුවේ කුමන රටට / ප්‍රදේශයටද?",
        options: [
            "එංගලන්තයට",
            "ඉන්දියාවේ වෙල්ලෝරයට (Vellore)",
            "මුරුසියට (Mauritius)",
            "මාලදිවයිනට"
        ],
        answer: 1,
        explanation: "අත්අඩංගුවට ගත් ශ්‍රී වික්‍රම රාජසිංහ රජු සහ ඔහුගේ බිසෝවරුන් ඉන්දියාවේ වෙල්ලෝර් කොටුව වෙත පිටුවහල් කරනු ලැබීය. රජු 1832 දී එහිදී මියගියේය."
    },
    {
        id: 26,
        question: "ඓතිහාසික 'උඩරට ගිවිසුම' (Kandyan Convention) අත්සන් කරනු ලැබුවේ කුමන දිනයේදීද?",
        options: [
            "1815 පෙබරවාරි 18",
            "1815 මාර්තු 2",
            "1815 මාර්තු 10",
            "1818 නොවැම්බර් 26"
        ],
        answer: 1,
        explanation: "උඩරට නියෝජිතයන් හා බ්‍රිතාන්‍ය ආණ්ඩුකාරවරයා අතර උඩරට ගිවිසුම අත්සන් කිරීම 1815 මාර්තු 2 වන දින මහනුවරදී සිදුවිය."
    },
    {
        id: 27,
        question: "උඩරට ගිවිසුම අත්සන් කළ ස්ථානය කුමක්ද?",
        options: [
            "මහනුවර ශ්‍රී දළදා මාළිගාවේ පත්තිරිප්පුව",
            "මහනුවර රජ මාලිගාවේ මඟුල් මඩුව",
            "මැදමහනුවර රජ මාලිගය",
            "කොළඹ ආණ්ඩුකාර නිල නිවස"
        ],
        answer: 1,
        explanation: "මෙම ඓතිහාසික ගිවිසුම කියවා අත්සන් තැබීම සිදුවූයේ මහනුවර රාජ මාලිගා පරිශ්‍රයේ පිහිටි මඟුල් මඩුවේදීය."
    },
    {
        id: 28,
        question: "උඩරට ගිවිසුමට අනුව රටේ පාලන බලය පැවරුණේ කා වෙතටද?",
        options: [
            "ඇහැලේපොල අධිකාරම් වෙත",
            "බ්‍රිතාන්‍යයේ තුන්වන ජෝර්ජ් රජු වෙත",
            "පිළිමතලාවුවේ පරපුර වෙත",
            "උඩරට වැසියන්ගේ නියෝජිතයන් වෙත"
        ],
        answer: 1,
        explanation: "ගිවිසුමේ පළමු වගන්තියට අනුව උඩරට රාජධානියේ පරමාධිපත්‍ය බලය මහා බ්‍රිතාන්‍යයේ තුන්වන ජෝර්ජ් රජු වෙත පැවරුණි."
    },
    {
        id: 29,
        question: "උඩරට ගිවිසුමේ අඩංගු වූ, සිංහල බෞද්ධ ජනතාවගේ දැඩි ප්‍රසාදයට හේතු වූ වැදගත්ම වගන්තිය කුමක්ද?",
        options: [
            "උඩරට වැසියන්ට තනතුරු ලබා දීම",
            "බුද්ධ ශාසනය හා දේවාගම ආරක්ෂා කිරීම සහ පෝෂණය කිරීම",
            "බදු සහන ලබා දීම",
            "බ්‍රිතාන්‍ය නීතිය රටට හඳුන්වා දීම"
        ],
        answer: 1,
        explanation: "ගිවිසුමේ 5 වන වගන්තිය මඟින් බුද්ධාගම, දේවාගම සහ දළදා වහන්සේ රැකබලා ගැනීම සහ ආරක්ෂා කිරීම බ්‍රිතාන්‍යයන් විසින් පොරොන්දු විය."
    },
    {
        id: 30,
        question: "උඩරට ගිවිසුම අත්සන් කිරීමට පෙර මඟුල් මඩුවේ ඔසවා තිබූ ඉංග්‍රීසි ධජය (Union Jack) බිම හෙළා සිංහල ජාතික ධජය එසවීමට තරම් නිර්භීත වූ හිමි නම කවුද?",
        options: [
            "තිබ්බටුවාවේ ශ්‍රී සිද්ධාර්ථ සුමංගල හිමි",
            "වාරියපොළ ශ්‍රී Sumangala හිමි",
            "හික්කඩුවේ ශ්‍රී සුමංගල හිමි",
            "වැලිවිට සරණංකර හිමි"
        ],
        answer: 1,
        explanation: "ගිවිසුම අත්සන් කිරීමට පෙර ඉංග්‍රීසි ධජය එසවීමට විරෝධය පාමින් වාරියපොළ ශ්‍රී සුමංගල හිමියන් එය බිම හෙළා සිංහල ධජය එසවීමට කටයුතු කළහ."
    },
    {
        id: 31,
        question: "උඩරට ගිවිසුමෙන් පසු බ්‍රිතාන්‍යයන් විසින් උඩරට පාලනය කිරීම සඳහා පත් කරන ලද 'උඩරට නේවාසික කොමසාරිස්' (Resident of Kandy) කවුද?",
        options: [
            "රොබට් බ්‍රවුන්රිග්",
            "ජෝන් ඩොයිලි",
            "තෝමස් මේට්ලන්ඩ්",
            "මේජර් මැක්ඩොවල්"
        ],
        answer: 1,
        explanation: "උඩරට පාලන කටයුතු අධීක්ෂණය කිරීම සඳහා උඩරට දේශපාලන ක්‍රමය හොඳින් දැන සිටි ජෝන් ඩොයිලිව නේවාසික කොමසාරිස් ලෙස පත් කරන ලදී."
    },
    {
        id: 32,
        question: "1818 ඌව වෙල්ලස්ස නිදහස් අරගලයට ආසන්නතම හේතුව වූයේ බ්‍රිතාන්‍යයන් විසින් වෙල්ලස්ස ප්‍රදේශයට පත් කළ මුස්ලිම් මුහන්දිරම්වරයෙකු නිසා ඇති වූ නොසන්සුන්තාවයයි. එම මුහන්දිරම්වරයා කවුද?",
        options: [
            "හාජි මරික්කාර්",
            "අලි මුහන්දිරම්",
            "සෙයිදු මරික්කාර්",
            "ඊබ්‍රාහිම් ලෙබ්බේ"
        ],
        answer: 0,
        explanation: "ඌව වෙල්ලස්ස ප්‍රදේශයේ බදු එකතු කිරීම ඇතුළු කටයුතු සඳහා සම්ප්‍රදායික රදළයන් වෙනුවට බ්‍රිතාන්‍යයන් විසින් හාජි මරික්කාර් නම් මුහන්දිරම්වරයා පත් කිරීම ජනතා නොසන්සුන්තාවයට හේතු විය."
    },
    {
        id: 33,
        question: "1818 කැරැල්ල ආරම්භ වූයේ කුමන ප්‍රදේශයෙන්ද?",
        options: [
            "සබරගමුව",
            "ඌව වෙල්ලස්ස",
            "හතර කෝරළය",
            "තුන් කෝරළය"
        ],
        answer: 1,
        explanation: "හාජි මරික්කාර්ගේ පත්වීමට එරෙහිව සහ ස්වදේශික පාලනයක් පැතූ ඌව වෙල්ලස්ස වැසියන් විසින් 1817 අග භාගයේදී කැරැල්ල ආරම්භ කරන ලදී."
    },
    {
        id: 34,
        question: "1818 කැරැල්ල මර්දනය කිරීමට බ්‍රිතාන්‍යයන් විසින් මුලින්ම යැවූ, පසුව කැරලිකරුවන් හා එක්වී කැරැල්ලේ නායකත්වය ගත් සිංහල වීරවරයා කවුද?",
        options: [
            "මඩුගල්ලේ දිසාවේ",
            "කැප්පෙටිපොල දිසාවේ (මොනරවිල)",
            "කිවුලේගෙදර මොහොට්ටාල",
            "බූටෑවේ රටේරාල"
        ],
        answer: 1,
        explanation: "කැරැල්ල මැඩපැවැත්වීමට යැවූ කැප්පෙටිපොල දිසාවේ, එහි සිටි ජනතාවගේ සාධාරණ සටන දැක තමා සතු බ්‍රිතාන්‍ය ආයුධ ආපසු යවා කැරැල්ලේ ප්‍රධාන නායකත්වය ගත්තේය."
    },
    {
        id: 35,
        question: "1818 කැරලිකරුවන් විසින් උඩරට රජු ලෙස ප්‍රකාශයට පත් කරන ලද, ව්‍යාජ නමකින් පෙනී සිටි පුද්ගලයා කවුද?",
        options: [
            "විල්බාවේ (දොරේසාමි)",
            "මුත්තුසාමි",
            "කන්නසාමි",
            "රංගසාමි"
        ],
        answer: 0,
        explanation: "රජ පවුලට නෑකම් කියන බව පවසා කැරලිකරුවන් විසින් දොරේසාමි (විල්බාවේ) නම් වූ පුද්ගලයා කැරලිකාර රජු ලෙස අභිෂේක කරන ලදී."
    },
    {
        id: 36,
        question: "1818 ඌව වෙල්ලස්ස කැරැල්ල මර්දනය කිරීම සඳහා බ්‍රිතාන්‍යයන් අනුගමනය කළ අමානුෂික උපායමාර්ගය හැඳින්වෙන්නේ කුමන නමකින්ද?",
        options: [
            "බෙදා වෙන් කර පාලනය කිරීමේ ප්‍රතිපත්තිය",
            "පොළොව පාළු කිරීමේ ප්‍රතිපත්තිය (Scorched Earth Policy)",
            "ව්‍යවස්ථානුකූල ප්‍රතිපත්තිය",
            "බදු ලිහිල් කිරීමේ ප්‍රතිපත්තිය"
        ],
        answer: 1,
        explanation: "ජනතාවගේ ආහාර, ගෙවල් දොරවල්, කෙත් වතු, ගවයන් සහ වාරිමාර්ග මුළුමනින්ම විනාශ කිරීමෙන් බ්‍රිතාන්‍යයන් කැරැල්ල මැඩපැවැත්වීය."
    },
    {
        id: 37,
        question: "1818 කැරැල්ල මර්දනය කිරීමට බ්‍රිතාන්‍ය ආණ්ඩුකාර රොබට් බ්‍රවුන්රිග් හට අතිරේක හමුදාවන් ලැබුණේ කුමන රටින්ද?",
        options: [
            "එංගලන්තයෙන්",
            "ඉන්දියාවෙන්",
            "ඕස්ට්‍රේලියාවෙන්",
            "දකුණු අප්‍රිකාවෙන්"
        ],
        answer: 1,
        explanation: "කැරැල්ල උඩරට පුරා පැතිර ගිය නිසා බ්‍රිතාන්‍ය පාලනය රැක ගැනීමට ඉන්දියාවේ මදුරාසි ආණ්ඩුවෙන් අතිරේක හමුදා රැගෙන ඒමට සිදුවිය."
    },
    {
        id: 38,
        question: "1818 නිදහස් අරගලයේ ප්‍රධාන නායකයන් වූ මොනරවිල කැප්පෙටිපොල සහ මඩුගල්ලේ දිසාවේ යන වීරවරයන් දෙදෙනා බ්‍රිතාන්‍යයන් විසින් හිස ගසා මරා දමනු ලැබුවේ කුමන ස්ථානයේදීද?",
        options: [
            "මහනුවර බෝගම්බරදී",
            "කොළඹ කොටුවේදී",
            "ත්‍රිකුණාමලයේදී",
            "බදුල්ලේදී"
        ],
        answer: 0,
        explanation: "කැරැල්ලේ පරාජයෙන් පසු අත්අඩංගුවට ගත් කැප්පෙටිපොල සහ මඩුගල්ලේ වීරවරුන්ව මහනුවර බෝගම්බර පිටියේදී හිස ගසා මරා දමන ලදී."
    },
    {
        id: 39,
        question: "මොනරවිල කැප්පෙටිපොල සහ මඩුගල්ලේ දිසාවේ හිස ගසා මරා දමන ලද දිනය කුමක්ද?",
        options: [
            "1815 මාර්තු 2",
            "1818 නොවැම්බර් 26",
            "1818 ඔක්තෝබර් 15",
            "1819 ජනවාරි 1"
        ],
        answer: 1,
        explanation: "මෙම ශ්‍රේෂ්ඨ වීරවරුන් දෙදෙනා 1818 නොවැම්බර් 26 වන දින රට වෙනුවෙන් තම ජීවිත පූජා කළහ."
    },
    {
        id: 40,
        question: "1818 කැරැල්ලෙන් පසු උඩරට සිංහල රදළයන්ගේ බලය මුළුමනින්ම බිඳ දමමින් සහ උඩරට ගිවිසුමේ පොරොන්දු උල්ලංඝනය කරමින් බ්‍රිතාන්‍යයන් විසින් නිකුත් කරන ලද ප්‍රකාශනය කුමක්ද?",
        options: [
            "1818 නොවැම්බර් 21 ප්‍රකාශනය (1818 Proclamation)",
            "1815 මාර්තු 2 ගිවිසුම",
            "කෝල්බෲක් ව්‍යවස්ථාව",
            "මුහුදුබඩ පාලන ප්‍රකාශනය"
        ],
        answer: 0,
        explanation: "1818 නොවැම්බර් 21 දින නිකුත් කළ ප්‍රකාශනයෙන් උඩරට ස්වදේශික නිලධාරීන්ගේ බලතල කපා හැර සම්පූර්ණ බලය බ්‍රිතාන්‍ය සිවිල් නිලධාරීන්ට පවරනු ලැබීය."
    }
];

let quizData = [];
// Load custom quiz data if it exists in local storage
const customData = localStorage.getItem("customQuizData");
if (customData) {
    quizData = JSON.parse(customData);
} else {
    quizData = JSON.parse(JSON.stringify(DEFAULT_QUIZ_DATA)); // deep copy
}

// State variables
let currentQuestionIndex = 0;
let userAnswers = [];
let userName = "ශිෂ්‍යයා";
let timerInterval = null;
let timeElapsed = 0; // in seconds

// DOM elements
const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const txtStudentName = document.getElementById("student-name");
const btnStart = document.getElementById("btn-start");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnSubmit = document.getElementById("btn-submit");
const btnRestart = document.getElementById("btn-restart");
const themeToggle = document.getElementById("theme-toggle");

// Teacher Mode DOM Elements
const btnEditMode = document.getElementById("btn-edit-mode");
const btnCloseModal = document.getElementById("btn-close-modal");
const btnSaveQ = document.getElementById("btn-save-q");
const btnAddQ = document.getElementById("btn-add-q");
const btnDeleteQ = document.getElementById("btn-delete-q");
const btnResetDefaults = document.getElementById("btn-reset-defaults");
const teacherModal = document.getElementById("teacher-modal");

// Passcode DOM Elements
const passcodeModal = document.getElementById("passcode-modal");
const passcodeModalContent = document.getElementById("passcode-modal-content");
const passcodeInput = document.getElementById("passcode-input");
const passcodeError = document.getElementById("passcode-error");
const btnPasscodeSubmit = document.getElementById("btn-passcode-submit");
const btnPasscodeCancel = document.getElementById("btn-passcode-cancel");

const qSidebar = document.getElementById("q-sidebar");
const editQText = document.getElementById("edit-q-text");
const editOpt0 = document.getElementById("edit-opt-0");
const editOpt1 = document.getElementById("edit-opt-1");
const editOpt2 = document.getElementById("edit-opt-2");
const editOpt3 = document.getElementById("edit-opt-3");
const editQCorrect = document.getElementById("edit-q-correct");
const editQExp = document.getElementById("edit-q-exp");

// Teacher Mode State
let editorSelectedQIndex = 0;

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
    // Theme setup
    const savedTheme = localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeToggleUI(savedTheme);

    // Initial check for custom indicator
    if (localStorage.getItem("customQuizData")) {
        document.getElementById("custom-indicator").style.display = "inline-flex";
    }

    themeToggle.addEventListener("click", toggleTheme);
    btnStart.addEventListener("click", startQuiz);
    btnPrev.addEventListener("click", showPreviousQuestion);
    btnNext.addEventListener("click", showNextQuestion);
    btnSubmit.addEventListener("click", submitQuiz);
    btnRestart.addEventListener("click", restartQuiz);

    // Passcode events
    btnEditMode.addEventListener("click", showPasscodeModal);
    btnPasscodeSubmit.addEventListener("click", verifyPasscode);
    btnPasscodeCancel.addEventListener("click", closePasscodeModal);
    passcodeInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            verifyPasscode();
        }
    });

    // Teacher mode bindings
    btnCloseModal.addEventListener("click", closeTeacherModal);
    btnSaveQ.addEventListener("click", saveQuestionEdits);
    btnAddQ.addEventListener("click", addNewQuestion);
    btnDeleteQ.addEventListener("click", deleteQuestion);
    btnResetDefaults.addEventListener("click", resetToDefaults);
});

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
    updateThemeToggleUI(newTheme);
}

function updateThemeToggleUI(theme) {
    themeToggle.innerHTML = theme === "dark" 
        ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 100 10 5 5 0 000-10z"/></svg> Light Mode`
        : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg> Dark Mode`;
}

function startQuiz() {
    // Validate if quiz has questions
    if (quizData.length === 0) {
        alert("ප්‍රශ්නාවලියේ ප්‍රශ්න කිසිවක් නැත! කරුණාකර ප්‍රශ්න ඇතුළත් කරන්න.");
        return;
    }

    const inputName = txtStudentName.value.trim();
    if (inputName) {
        userName = inputName;
    }
    
    welcomeScreen.style.display = "none";
    quizScreen.style.display = "block";
    quizScreen.classList.add("animate-fade");
    
    currentQuestionIndex = 0;
    userAnswers = new Array(quizData.length).fill(null); // Correctly dynamic!
    timeElapsed = 0;
    
    // Start timer
    timerInterval = setInterval(() => {
        timeElapsed++;
        updateTimerUI();
    }, 1000);
    
    renderQuestion();
}

function updateTimerUI() {
    const minutes = Math.floor(timeElapsed / 60).toString().padStart(2, '0');
    const seconds = (timeElapsed % 60).toString().padStart(2, '0');
    document.getElementById("timer").textContent = `${minutes}:${seconds}`;
}

function renderQuestion() {
    const q = quizData[currentQuestionIndex];
    
    // Update Question text and indicators
    document.getElementById("q-number").textContent = `ප්‍රශ්නය ${currentQuestionIndex + 1} / ${quizData.length}`;
    document.getElementById("question-text").textContent = q.question;
    
    // Update Progress bar
    const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
    document.getElementById("progress-bar").style.width = `${progressPercent}%`;
    
    // Options List
    const optionsList = document.getElementById("options-list");
    optionsList.innerHTML = "";
    
    q.options.forEach((opt, index) => {
        const optionItem = document.createElement("div");
        optionItem.className = "option-item";
        if (userAnswers[currentQuestionIndex] === index) {
            optionItem.classList.add("selected");
        }
        
        optionItem.innerHTML = `
            <div class="option-badge">${index + 1}</div>
            <div class="option-content">${opt}</div>
        `;
        
        optionItem.addEventListener("click", () => selectOption(index));
        optionsList.appendChild(optionItem);
    });
    
    // Handle Navigation Buttons
    btnPrev.style.visibility = currentQuestionIndex === 0 ? "hidden" : "visible";
    
    if (currentQuestionIndex === quizData.length - 1) {
        btnNext.style.display = "none";
        btnSubmit.style.display = "inline-flex";
    } else {
        btnNext.style.display = "inline-flex";
        btnSubmit.style.display = "none";
    }
}

function selectOption(index) {
    userAnswers[currentQuestionIndex] = index;
    
    // Update selected styling instantly
    const options = document.querySelectorAll(".option-item");
    options.forEach((opt, idx) => {
        if (idx === index) {
            opt.classList.add("selected");
        } else {
            opt.classList.remove("selected");
        }
    });
}

function showNextQuestion() {
    if (currentQuestionIndex < quizData.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    }
}

function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}

function submitQuiz() {
    // Check if user answered all questions
    const unansweredCount = userAnswers.filter(ans => ans === null).length;
    if (unansweredCount > 0) {
        const confirmSubmit = confirm(`ඔබ තවමත් ප්‍රශ්න ${unansweredCount} කට පිළිතුරු සපයා නැත. කෙසේ වුවත් ප්‍රශ්නාවලිය අවසන් කරනවාද?`);
        if (!confirmSubmit) return;
    }
    
    clearInterval(timerInterval);
    showResults();
}

function showResults() {
    quizScreen.style.display = "none";
    resultScreen.style.display = "block";
    resultScreen.classList.add("animate-fade");
    
    let correctCount = 0;
    quizData.forEach((q, idx) => {
        if (userAnswers[idx] === q.answer) {
            correctCount++;
        }
    });
    
    const scorePercentage = Math.round((correctCount / quizData.length) * 100);
    
    // Setup circular progress gradient
    const progressDeg = (scorePercentage / 100) * 360;
    const progressEl = document.getElementById("circular-progress");
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const trackColor = currentTheme === "light" ? "rgba(0, 0, 0, 0.05)" : "rgba(255, 255, 255, 0.05)";
    progressEl.style.background = `conic-gradient(var(--success) ${progressDeg}deg, ${trackColor} 0deg)`;
    
    // Set text values
    document.getElementById("score-percentage").textContent = `${scorePercentage}%`;
    document.getElementById("correct-stats").textContent = `${correctCount} / ${quizData.length}`;
    document.getElementById("wrong-stats").textContent = `${quizData.length - correctCount}`;
    
    const minutes = Math.floor(timeElapsed / 60);
    const seconds = timeElapsed % 60;
    document.getElementById("time-stats").textContent = `${minutes}මි ${seconds}තත්`;
    
    // Generate detailed review
    generateReview();
}

function generateReview() {
    const reviewContainer = document.getElementById("review-container");
    reviewContainer.innerHTML = "";
    
    quizData.forEach((q, idx) => {
        const isCorrect = userAnswers[idx] === q.answer;
        const reviewItem = document.createElement("div");
        reviewItem.className = `review-item ${isCorrect ? 'correct-item' : 'incorrect-item'}`;
        
        let answerText = "පිළිතුරක් සපයා නැත";
        if (userAnswers[idx] !== null) {
            answerText = `${userAnswers[idx] + 1}) ${q.options[userAnswers[idx]]}`;
        }
        
        const correctText = `${q.answer + 1}) ${q.options[q.answer]}`;
        
        reviewItem.innerHTML = `
            <div class="review-q-header">${idx + 1}. ${q.question}</div>
            <div class="review-ans-info">
                <div class="ans-selected ${isCorrect ? 'is-correct' : ''}">
                    <strong>ඔබේ පිළිතුර:</strong> ${answerText}
                </div>
                ${!isCorrect ? `
                <div class="ans-correct">
                    <strong>නිවැරදි පිළිතුර:</strong> ${correctText}
                </div>` : ''}
            </div>
            <div class="review-exp">
                <strong>පැහැදිලි කිරීම:</strong> ${q.explanation}
            </div>
        `;
        
        reviewContainer.appendChild(reviewItem);
    });
}

function restartQuiz() {
    resultScreen.style.display = "none";
    welcomeScreen.style.display = "block";
    welcomeScreen.classList.add("animate-fade");
    txtStudentName.value = "";
}

// --- TEACHER EDIT MODE FUNCTIONS ---

function openTeacherModal() {
    teacherModal.style.display = "flex";
    editorSelectedQIndex = 0;
    renderSidebarQuestions();
    loadQuestionToEditor();
}

function closeTeacherModal() {
    teacherModal.style.display = "none";
}

function renderSidebarQuestions() {
    qSidebar.innerHTML = "";
    quizData.forEach((q, idx) => {
        const item = document.createElement("div");
        item.className = `q-sidebar-item ${idx === editorSelectedQIndex ? 'active' : ''}`;
        item.textContent = `${idx + 1}. ${q.question || 'හිස් ප්‍රශ්නයක්'}`;
        item.addEventListener("click", () => {
            editorSelectedQIndex = idx;
            const items = document.querySelectorAll(".q-sidebar-item");
            items.forEach((el, i) => {
                if (i === idx) el.classList.add("active");
                else el.classList.remove("active");
            });
            loadQuestionToEditor();
        });
        qSidebar.appendChild(item);
    });
}

function loadQuestionToEditor() {
    if (quizData.length === 0) {
        editQText.value = "";
        editOpt0.value = "";
        editOpt1.value = "";
        editOpt2.value = "";
        editOpt3.value = "";
        editQCorrect.value = "0";
        editQExp.value = "";
        return;
    }
    const q = quizData[editorSelectedQIndex];
    editQText.value = q.question || "";
    editOpt0.value = q.options[0] || "";
    editOpt1.value = q.options[1] || "";
    editOpt2.value = q.options[2] || "";
    editOpt3.value = q.options[3] || "";
    editQCorrect.value = q.answer !== undefined ? q.answer.toString() : "0";
    editQExp.value = q.explanation || "";
}

function saveQuestionEdits() {
    if (quizData.length === 0) {
        alert("සුරැකීමට ප්‍රශ්න කිසිවක් නැත! නව ප්‍රශ්නයක් එක් කරන්න.");
        return;
    }
    
    // Validate inputs
    const qText = editQText.value.trim();
    const opt0 = editOpt0.value.trim();
    const opt1 = editOpt1.value.trim();
    const opt2 = editOpt2.value.trim();
    const opt3 = editOpt3.value.trim();
    const correctAns = parseInt(editQCorrect.value);
    const expText = editQExp.value.trim();
    
    if (!qText || !opt0 || !opt1 || !opt2 || !opt3) {
        alert("කරුණාකර ප්‍රශ්නය සහ සියලුම පිළිතුරු ලියන්න!");
        return;
    }
    
    quizData[editorSelectedQIndex] = {
        id: quizData[editorSelectedQIndex].id || (editorSelectedQIndex + 1),
        question: qText,
        options: [opt0, opt1, opt2, opt3],
        answer: correctAns,
        explanation: expText
    };
    
    localStorage.setItem("customQuizData", JSON.stringify(quizData));
    document.getElementById("custom-indicator").style.display = "inline-flex";
    
    renderSidebarQuestions();
    alert("ප්‍රශ්නය සාර්ථකව සුරකින ලදී!");
}

function addNewQuestion() {
    const newQ = {
        id: quizData.length > 0 ? Math.max(...quizData.map(q => q.id)) + 1 : 1,
        question: "නව ප්‍රශ්නය",
        options: ["පිළිතුර 1", "පිළිතුර 2", "පිළිතුර 3", "පිළිතුර 4"],
        answer: 0,
        explanation: "පැහැදිලි කිරීම..."
    };
    quizData.push(newQ);
    editorSelectedQIndex = quizData.length - 1;
    renderSidebarQuestions();
    loadQuestionToEditor();
    
    // Auto scroll sidebar to bottom
    qSidebar.scrollTop = qSidebar.scrollHeight;
}

function deleteQuestion() {
    if (quizData.length === 0) return;
    
    const confirmDel = confirm(`මෙම ප්‍රශ්නය (${editorSelectedQIndex + 1}) මකා දැමීමට අවශ්‍යද?`);
    if (!confirmDel) return;
    
    quizData.splice(editorSelectedQIndex, 1);
    localStorage.setItem("customQuizData", JSON.stringify(quizData));
    
    if (quizData.length === 0) {
        editorSelectedQIndex = 0;
        document.getElementById("custom-indicator").style.display = "none";
    } else {
        document.getElementById("custom-indicator").style.display = "inline-flex";
        if (editorSelectedQIndex >= quizData.length) {
            editorSelectedQIndex = quizData.length - 1;
        }
    }
    
    renderSidebarQuestions();
    loadQuestionToEditor();
}

function resetToDefaults() {
    const confirmReset = confirm("සංශෝධනය කරන ලද සියලුම ප්‍රශ්න මකා දමා මුල් ප්‍රශ්න 40 නැවත ලබා ගැනීමට අවශ්‍යද?");
    if (!confirmReset) return;
    
    localStorage.removeItem("customQuizData");
    document.getElementById("custom-indicator").style.display = "none";
    quizData = JSON.parse(JSON.stringify(DEFAULT_QUIZ_DATA));
    
    editorSelectedQIndex = 0;
    renderSidebarQuestions();
    loadQuestionToEditor();
    alert("මුල් සැකසුම් සාර්ථකව සක්‍රීය කරන ලදී!");
}

// --- PASSCODE MODAL LOGIC ---

function showPasscodeModal() {
    passcodeModal.style.display = "flex";
    passcodeInput.value = "";
    passcodeError.style.display = "none";
    passcodeModalContent.classList.remove("shake");
    setTimeout(() => passcodeInput.focus(), 100);
}

function closePasscodeModal() {
    passcodeModal.style.display = "none";
}

function verifyPasscode() {
    const inputVal = passcodeInput.value.trim();
    if (inputVal === "4112") {
        closePasscodeModal();
        openTeacherModal();
    } else {
        passcodeError.style.display = "block";
        passcodeModalContent.classList.add("shake");
        // Remove shake class after animation completes so it can be re-triggered
        setTimeout(() => {
            passcodeModalContent.classList.remove("shake");
        }, 300);
        passcodeInput.value = "";
        passcodeInput.focus();
    }
}
