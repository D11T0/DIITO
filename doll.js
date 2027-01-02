/* How a DIITO is drawn: one small 3D skeleton, dressed and drawn straight to pixels, in the style of Mya's IIVE. Nothing is fetched: every hair, hat, piece of clothing and
   animal part is a few lines of shapes here, so it can have any color, sways by itself and always sits on the body.
   This file runs twice: in a worker, which draws the pictures so the page never waits, and in the page, for the lists of what there is. fig.js asks for pictures and keeps them. */
const Doll=(()=>{
const HEADS={"pal":[[124,31,38],[236,153,158],[236,154,159],[237,156,161],[238,157,162],[238,158,163],[234,150,155],[239,159,164],[240,160,165],[245,170,175],[243,167,172],[240,161,166],[238,156,161],[244,167,172],[249,176,181],[252,182,186],[252,183,187],[246,171,176],[237,155,160],[244,168,173],[249,177,181],[253,185,189],[250,180,184],[240,161,165],[235,152,157],[248,176,180],[253,184,188],[254,186,190],[245,170,174],[239,159,163],[241,163,167],[251,181,185],[246,173,177],[234,151,156],[239,158,163],[243,166,170],[235,151,156],[235,153,158],[233,149,154],[230,146,151],[234,149,154],[231,146,151],[227,141,146],[227,139,145],[228,140,146],[228,141,146],[228,141,147],[229,142,147],[230,144,149],[232,147,152],[232,148,152],[233,148,153],[232,148,153],[210,124,129],[216,122,127],[212,117,123],[213,118,124],[216,124,129],[220,129,134],[221,131,137],[220,128,133],[219,128,133],[220,130,135],[222,133,138],[225,136,141],[225,137,142],[224,135,140],[223,133,138],[222,132,137],[212,126,131],[190,100,107],[211,115,121],[189,94,100],[191,97,104],[217,125,131],[217,124,129],[197,104,110],[195,103,109],[221,130,135],[193,100,107],[190,97,103],[190,95,101],[190,94,101],[178,88,94],[215,121,127],[216,123,128],[173,80,86],[174,82,88],[220,128,134],[217,124,130],[167,72,79],[177,82,88],[181,87,93],[215,121,126],[216,123,129],[217,125,130],[219,127,133],[181,86,92],[227,138,144],[228,142,147],[230,143,148],[207,112,118],[139,48,54],[199,111,117],[203,116,122],[140,48,55],[130,39,45],[129,38,45],[128,38,45],[128,36,43],[242,165,169],[244,169,173],[248,175,179],[127,36,43],[126,36,43],[127,34,41],[241,162,167],[246,172,176],[251,179,184],[254,187,191],[125,34,41],[125,33,40],[240,162,166],[239,160,164],[243,167,171],[252,184,188],[255,187,191],[125,32,39],[241,162,166],[242,163,168],[246,172,177],[253,184,189],[124,32,39],[244,166,171],[246,170,175],[245,171,175],[238,157,161],[240,162,167],[242,164,169],[242,167,171],[244,168,172],[247,174,178],[124,32,38],[226,141,146],[181,92,98],[195,108,114],[174,85,91],[209,122,128],[227,140,145],[221,130,136],[218,126,132],[229,143,148],[227,139,144],[175,87,93],[191,102,109],[218,125,131],[216,122,128],[193,99,105],[192,99,105],[193,100,106],[224,134,140],[202,112,117],[200,110,115],[196,108,114],[192,99,104],[223,134,139],[176,86,91],[177,86,92],[217,123,129],[179,90,96],[200,107,113],[212,116,122],[183,90,96],[218,126,131],[225,136,142],[203,112,118],[219,127,132],[203,111,116],[187,95,101],[172,79,85],[156,63,69],[140,47,54],[173,82,89],[211,123,128],[180,92,98],[202,115,121],[126,33,40],[236,153,157],[238,156,160],[251,180,185],[251,180,184],[250,179,183],[247,173,177],[236,152,157],[237,154,159],[243,166,171],[235,150,155],[213,128,133],[162,72,78],[184,96,102],[200,108,114],[226,139,144],[231,145,150],[199,109,115],[190,96,101],[190,96,102],[195,99,105],[181,86,93],[233,148,154],[199,107,113],[194,99,105],[170,76,82],[214,121,127],[197,103,109],[202,107,113],[206,111,117],[180,85,92],[200,105,111],[196,109,115],[165,75,82],[246,171,175],[244,167,171],[239,157,162],[243,165,170],[247,173,178],[237,155,159],[229,144,149],[225,135,141],[209,120,126],[195,101,107],[191,101,107],[209,114,119],[150,58,65],[210,115,120],[223,138,143],[231,147,152],[230,145,150],[222,137,143],[205,118,124],[208,122,127],[182,94,99],[245,171,176],[245,168,173],[248,174,178],[249,178,182],[252,181,185],[249,179,183],[241,165,170],[248,174,179],[247,175,179],[247,174,179],[250,178,183],[243,168,173],[241,163,168],[244,169,174],[250,181,185],[251,183,187],[246,170,174],[236,156,161],[242,165,170],[245,172,176],[249,178,183],[247,172,177],[239,161,166],[245,169,173],[237,156,160],[238,158,162],[240,159,164],[239,161,165],[240,163,168],[239,160,165],[236,154,158],[132,39,46],[236,155,160],[234,152,157],[201,109,114],[228,143,149],[203,111,118],[186,94,100],[225,140,145],[228,144,149],[134,41,48],[185,91,97],[217,131,137],[226,142,147],[227,143,148],[229,145,150],[220,135,140],[214,128,133],[192,105,110],[136,44,51],[168,78,84],[187,99,105]],"v":[[-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,1,2,3,4,5,5,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,6,2,3,7,8,9,10,11,7,4,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,6,6,6,3,12,8,13,14,15,16,17,11,3,6,0,-1,-1,-1,-1,-1,-1,-1,-1,0,6,6,6,18,12,8,19,20,15,21,21,22,23,24,0,-1,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,24,5,11,19,25,26,27,26,28,1,6,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,18,29,8,11,30,25,31,32,24,6,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,33,1,2,18,34,35,30,36,6,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,37,3,12,24,6,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,36,36,36,6,0,-1,-1,-1,-1,-1,0,0,6,6,38,39,40,38,38,6,6,6,6,6,6,6,6,6,0,0,-1,-1,-1,0,6,0,41,42,43,44,45,46,44,43,45,47,48,49,50,51,52,38,0,6,0,-1,-1,0,53,0,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,64,0,69,0,-1,-1,0,70,0,71,72,72,72,73,74,75,76,77,78,78,79,80,81,82,55,0,83,0,-1,-1,-1,0,-1,0,72,72,71,55,84,85,86,87,88,89,55,71,72,72,0,-1,0,-1,-1,-1,-1,-1,-1,0,90,91,71,92,93,94,95,96,88,84,97,71,72,90,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,71,71,71,71,71,71,71,71,71,71,71,71,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,85,59,98,44,99,100,62,101,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,102,103,104,105,0,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,106,106,107,107,108,108,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,109,109,6,24,30,110,111,112,113,114,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,115,115,6,33,7,5,4,116,35,117,118,119,120,120,-1,-1,-1,-1,-1,-1,-1,-1,-1,121,6,6,6,24,8,122,11,123,11,110,124,125,126,27,120,-1,-1,-1,-1,-1,-1,-1,-1,127,6,6,6,6,18,8,128,116,116,129,19,130,131,126,121,-1,-1,-1,-1,-1,-1,-1,132,6,6,6,6,6,6,36,7,11,116,116,133,134,135,16,27,127,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,18,136,1,24,137,138,139,140,27,127,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,24,116,8,141,127,-1,-1,-1,-1,-1,-1,0,38,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,142,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,-1,-1,-1,-1,-1,-1,-1,0,6,6,0,6,6,6,6,6,6,6,6,6,6,6,6,143,-1,-1,-1,-1,-1,-1,-1,0,6,144,6,145,6,6,6,6,6,6,6,6,6,6,6,6,-1,-1,-1,-1,-1,-1,-1,0,143,146,147,148,149,150,150,149,66,151,46,152,44,47,47,149,-1,-1,-1,-1,-1,-1,-1,-1,0,153,154,155,156,157,158,157,159,149,160,161,162,78,81,72,-1,-1,-1,-1,-1,-1,-1,-1,0,163,0,94,156,164,81,55,84,89,165,166,167,168,72,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,169,170,156,84,171,55,172,173,165,160,174,95,91,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,175,96,85,85,176,177,178,179,180,181,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,182,183,48,51,6,6,6,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,184,185,186,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,36,12,129,28,112,14,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,40,187,188,7,14,31,189,190,191,192,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,40,40,193,194,194,18,129,19,195,28,112,141,116,40,0,-1,-1,-1,-1,-1,-1,-1,-1,0,40,40,194,18,18,18,18,18,18,18,8,116,18,6,0,-1,-1,-1,-1,-1,-1,-1,0,40,40,40,36,1,194,194,194,194,194,194,194,1,40,40,40,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,6,36,24,36,36,36,36,36,196,40,40,40,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,6,6,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,40,40,40,40,40,40,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,197,6,6,6,6,6,6,0,6,6,6,6,40,40,40,143,198,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,0,6,145,6,6,6,6,6,6,199,-1,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,0,53,6,40,52,151,43,44,44,200,-1,-1,-1,-1,-1,-1,-1,0,201,201,6,6,6,6,0,145,6,202,203,157,204,205,56,206,207,-1,-1,-1,-1,-1,-1,-1,0,201,201,6,6,6,6,0,208,201,209,210,71,71,71,211,0,-1,-1,-1,-1,-1,-1,-1,0,212,212,6,6,6,6,6,51,64,213,214,215,71,71,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,212,212,201,201,201,201,201,65,156,71,71,216,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,212,201,201,201,201,68,217,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,218,218,219,186,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,26,21,131,26,16,189,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,26,21,16,14,25,25,112,220,221,138,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,222,223,141,224,138,4,12,12,12,12,18,18,18,194,0,-1,-1,-1,-1,-1,-1,-1,-1,0,4,222,4,12,18,18,18,18,18,18,18,194,194,1,0,-1,-1,-1,-1,-1,-1,-1,0,196,1,1,193,18,188,18,18,18,225,194,193,36,24,36,6,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,24,1,193,193,193,193,24,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,40,40,40,40,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,40,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,40,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,6,0,6,6,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,0,51,226,227,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,0,228,89,229,0,-1,-1,-1,-1,-1,-1,0,201,201,6,6,6,6,6,6,6,6,6,6,0,230,231,207,0,-1,-1,-1,-1,-1,-1,-1,0,201,201,6,6,6,6,6,6,6,6,6,49,232,233,0,-1,-1,-1,-1,-1,-1,-1,-1,0,212,212,6,6,6,6,6,6,6,6,6,6,151,75,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,212,212,201,201,201,234,226,235,236,41,237,41,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,212,201,201,201,238,239,197,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,240,219,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,127,127,127,127,127,132,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,127,127,241,130,117,135,242,110,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,127,0,243,112,244,245,16,125,246,25,32,247,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,248,249,250,25,112,20,251,245,26,21,26,112,252,253,0,-1,-1,-1,-1,-1,-1,-1,-1,0,195,13,10,254,19,28,140,117,255,21,26,256,257,258,0,-1,-1,-1,-1,-1,-1,-1,0,116,110,259,259,35,221,19,254,254,260,261,22,244,262,253,1,0,-1,-1,-1,-1,-1,-1,0,116,11,8,123,29,34,263,138,195,124,28,224,112,224,264,265,0,-1,-1,-1,-1,-1,-1,0,266,7,5,4,2,2,2,18,267,30,195,9,220,264,221,34,0,-1,-1,-1,-1,-1,-1,0,3,5,4,18,18,18,18,18,12,29,268,35,35,269,8,270,0,-1,-1,-1,-1,-1,-1,0,4,266,271,2,225,2,2,2,1,1,3,7,137,270,3,2,0,-1,-1,-1,-1,-1,0,0,2,2,24,33,6,6,6,6,33,24,24,2,34,8,3,33,0,0,-1,-1,-1,0,67,272,1,24,33,6,6,6,6,6,6,6,6,36,273,4,18,274,0,151,0,-1,-1,0,275,0,235,33,6,6,6,6,6,6,6,6,6,6,36,37,274,276,127,277,0,-1,-1,0,278,0,279,6,52,6,6,6,6,6,6,6,6,6,6,6,6,280,281,282,0,-1,-1,-1,0,-1,0,280,38,6,38,6,6,6,6,6,6,6,6,52,279,0,-1,0,-1,-1,-1,-1,-1,-1,0,218,283,284,41,285,236,286,41,39,235,285,287,197,218,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,218,218,197,197,197,288,197,197,197,197,218,218,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,218,218,218,218,218,218,218,289,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,290,291,292,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,189,16,26,131,21,26,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,138,221,220,112,25,25,14,16,21,26,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,194,18,18,18,12,12,12,12,4,138,224,141,223,222,0,-1,-1,-1,-1,-1,-1,-1,-1,0,1,194,194,18,18,18,18,18,18,18,12,4,222,4,0,-1,-1,-1,-1,-1,-1,-1,0,6,36,24,36,193,194,225,18,18,18,188,18,193,1,1,196,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,24,193,193,193,193,1,24,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,40,40,40,40,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,40,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,40,0,-1,-1,-1,-1,-1,-1,0,6,6,0,6,6,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,227,226,51,0,6,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,229,89,228,0,6,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,0,207,231,230,0,6,6,6,6,6,6,6,6,6,6,201,201,0,-1,-1,-1,-1,-1,-1,-1,0,233,232,49,6,6,6,6,6,6,6,6,6,201,201,0,-1,-1,-1,-1,-1,-1,-1,-1,0,75,151,6,6,6,6,6,6,6,6,6,6,212,212,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,41,237,41,236,235,226,234,201,201,201,212,212,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,197,239,238,201,201,201,212,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,219,240,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,14,112,28,129,12,36,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,192,191,190,189,31,14,7,188,187,40,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,40,116,141,112,28,195,19,129,18,194,194,193,40,40,0,-1,-1,-1,-1,-1,-1,-1,-1,0,6,18,116,8,18,18,18,18,18,18,18,194,40,40,0,-1,-1,-1,-1,-1,-1,-1,0,40,40,40,1,194,194,194,194,194,194,194,1,36,40,40,40,0,-1,-1,-1,-1,-1,-1,0,40,40,40,196,36,36,36,36,36,24,36,6,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,40,40,40,40,40,40,40,40,40,40,6,6,0,-1,-1,-1,-1,-1,-1,0,40,40,40,40,40,40,40,40,40,40,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,198,143,40,40,40,6,6,6,6,0,6,6,6,6,6,6,197,0,-1,-1,-1,-1,-1,-1,-1,199,6,6,6,6,6,6,145,6,0,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,-1,200,44,44,43,151,52,40,6,53,0,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,207,206,56,205,204,157,203,202,6,145,0,6,6,6,6,201,201,0,-1,-1,-1,-1,-1,-1,0,211,71,71,71,210,209,201,208,0,6,6,6,6,201,201,0,-1,-1,-1,-1,-1,-1,-1,-1,0,71,71,215,214,213,64,51,6,6,6,6,6,212,212,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,216,71,71,156,65,201,201,201,201,201,212,212,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,217,68,201,201,201,201,212,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,186,219,218,218,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1,-1,-1,-1,108,108,107,107,106,106,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,114,113,112,111,110,30,24,6,109,109,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,120,120,119,118,117,35,116,4,5,7,33,6,115,115,-1,-1,-1,-1,-1,-1,-1,-1,-1,120,27,126,125,124,110,11,123,11,122,8,24,6,6,6,121,-1,-1,-1,-1,-1,-1,-1,-1,121,126,131,130,19,129,116,116,128,8,18,6,6,6,6,127,-1,-1,-1,-1,-1,-1,-1,127,27,16,135,134,133,116,116,11,7,36,6,6,6,6,6,6,132,-1,-1,-1,-1,-1,-1,127,27,140,139,138,137,24,1,136,18,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,127,141,8,116,24,6,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,142,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,38,0,-1,-1,-1,-1,-1,-1,-1,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,6,0,-1,-1,-1,-1,-1,-1,-1,143,6,6,6,6,6,6,6,6,6,6,6,6,0,6,6,0,-1,-1,-1,-1,-1,-1,-1,6,6,6,6,6,6,6,6,6,6,6,6,145,6,144,6,0,-1,-1,-1,-1,-1,-1,-1,149,47,47,44,152,46,151,66,149,150,150,149,148,147,146,143,0,-1,-1,-1,-1,-1,-1,-1,72,81,78,162,161,160,149,159,157,158,157,156,155,154,153,0,-1,-1,-1,-1,-1,-1,-1,-1,0,72,168,167,166,165,89,84,55,81,164,156,94,0,163,0,-1,-1,-1,-1,-1,-1,-1,-1,0,91,95,174,160,165,173,172,55,171,84,156,170,169,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,181,180,179,178,177,176,85,85,96,175,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,6,6,6,51,48,183,182,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,186,185,184,0,-1,-1,-1,-1,-1,-1,-1,-1,-1]]};
// IIVE + ATOM: a small 3D skeleton drawn straight to pixels, shaped and coloured after Mya's IIVE art.
// One unit = one art pixel. y is up, feet at 0. Yaw 0 faces the viewer, 90 faces screen right.
const W=92,H=116,H_=116,CX=46,GY=106;
const rad=Math.PI/180,sin=Math.sin,cos=Math.cos,TAU=Math.PI*2;
const SKIN={
  iive:[[124,31,38],[158,64,71],[187,92,98],[211,118,124],[234,150,155],[246,174,178]],
  atom:[[28,84,46],[56,122,70],[86,156,92],[122,190,122],[164,224,154],[198,242,184]]};
const LOOK={
  iive:{skin:SKIN.iive,top:[[126,92,112],[176,142,158],[216,190,200],[242,226,230],[255,246,247],[255,255,255]],
    bot:[[74,18,48],[104,30,66],[136,44,86],[164,60,104],[188,80,122],[206,104,142]],
    bust:1,seat:1,sh:5.6,shW:5.4,chW:5.4,chD:3.4,waW:4.2,waD:2.8,hiW:6.9,hiD:3.7,hip:3.7,th:4.0,kn:2.5,ca:2.4,an:1.5,ar:1.75,wr:1.35,sleeve:0},
  atom:{skin:SKIN.atom,top:[[86,112,104],[136,166,152],[186,210,196],[224,240,228],[246,254,246],[255,255,255]],
    bot:[[12,52,50],[20,72,68],[30,94,86],[44,116,104],[62,138,122],[86,160,140]],
    pec:1,sh:7.1,shW:6.9,chW:6.9,chD:3.6,waW:5.2,waD:3,hiW:5.8,hiD:3.4,hip:3.3,th:3.3,kn:2.3,ca:2.2,an:1.5,ar:1.9,wr:1.45,sleeve:.5}};
const THIGH=12,SHIN=12.3,UP=8,FO=8;

/* ---------- small maths ---------- */
const add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],sub=(a,b)=>add(a,b,-1);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix=(a,b,t)=>a+(b-a)*t,mix3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
// roll leans to screen right, pitch leans forward, yaw turns to screen right (degrees)
function turn(v,yaw,roll,pitch){let[x,y,z]=v,c,s;
  c=cos(pitch*rad);s=sin(pitch*rad);[y,z]=[y*c-z*s,y*s+z*c];
  c=cos(roll*rad);s=sin(roll*rad);[x,y]=[x*c+y*s,-x*s+y*c];
  c=cos(yaw*rad);s=sin(yaw*rad);return[x*c+z*s,y,-x*s+z*c]}
function bend(a,b,l1,l2,pole){let d=sub(b,a),L=Math.hypot(...d),st=L>(l1+l2)*.998?L/((l1+l2)*.998):1;l1*=st;l2*=st;
  const u=norm(d),x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),p=norm(add(pole,u,-dot(pole,u)));
  return add(add(a,u,x),p,h)}
// smooth looping curve through [time,value] keys; flat at peaks so nothing overshoots
function K(t,k){t=((t%1)+1)%1;const n=k.length;let i=n-1;for(let j=0;j<n;j++)if(k[j][0]<=t)i=j;if(t<k[0][0]){i=n-1}
  const g=j=>{const q=Math.floor(j/n);const e=k[j-q*n];return[e[0]+q,e[1]]};
  if(t<k[0][0])i=-1;const a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),h=c[0]-b[0],s0=(b[1]-a[1])/(b[0]-a[0]),s1=(c[1]-b[1])/h,s2=(d[1]-c[1])/(d[0]-c[0]);
  const m=(p,q)=>p*q<=0?0:2*p*q/(p+q),m0=m(s0,s1),m1=m(s1,s2),u=(t-b[0])/h,u2=u*u,u3=u2*u;
  return(2*u3-3*u2+1)*b[1]+(u3-2*u2+u)*h*m0+(-2*u3+3*u2)*c[1]+(u3-u2)*h*m1}

/* ---------- drawing ---------- */
const zb=new Float32Array(W*H),lv=new Int8Array(W*H),mt=new Int8Array(W*H),pt=new Int8Array(W*H);
const sm=new Float32Array(W*H),kd=new Uint8Array(W*H); // light as a fine number, and which pixels are shaded finely: 1 body, 2 head
const CHROME=[[34,38,66],[92,100,140],[206,216,238],[128,138,178],[240,246,255],[255,255,255]];
const hu=new Float32Array(W*H);let uH=0,uHf=null; // how far the skin has shifted in hue: 0 none, 1 hands and feet
// the same skin, a step to the left on the colour wheel: orange goes red, green goes yellow
const s00=c=>Math.max(...c)-Math.min(...c)<34;
const hueL=(c,d)=>{let[r,g,b]=c.map(v=>v/255);const M=Math.max(r,g,b),m=Math.min(r,g,b),D=M-m;if(D<.13&&s00(c)){const w=(M+m)/2>.72?1:.45;return[Math.min(255,c[0]*(1+.02*w)),c[1]*(1-.1*w),c[2]*(1-.065*w)]}let h=(M==r?((g-b)/D+6)%6:M==g?(b-r)/D+2:(r-g)/D+4)*60,l=(M+m)/2,s=D/(1-Math.abs(2*l-1));
  h=(h-d+360)%360;s=Math.min(1,s*1.06+.02);l*=.985;const C=(1-Math.abs(2*l-1))*s,x=C*(1-Math.abs(h/60%2-1)),q=l-C/2,k=Math.floor(h/60)%6;return[[C,x,0],[x,C,0],[0,C,x],[0,x,C],[x,0,C],[C,0,x]][k].map(v=>(v+q)*255)};
const HUE=17,BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5],huAt=i=>{const a=hu[i];if(a<=0)return 0;return Math.max(0,Math.min(4,Math.floor(a*4+(BAY[((i/W|0)&3)*4+(i%W&3)]+.5)/16)))/4}; // whole pixels, in four steps
const tu=new Float32Array(W*H),tv=new Float32Array(W*H),tw=new Float32Array(W*H);const tz=new Float32Array(W*H);let uT=0,uC=null,uX=0,uY=0,uD=null,uW=0,uZ=0,uA=6,uB=4,uc=1,us=0; // where on the cloth a pixel is
const LT=norm([.38,.66,.65]);
function makeView(yaw){const c=cos(yaw*rad),s=sin(yaw*rad);return v=>{const x=v[0]*c+v[2]*s,z=-v[0]*s+v[2]*c;return[CX+x,GY-v[1]+z*.16,z]}}
let V;
let BONES=0; // only work out where hands and head are, and draw nothing
function ball(p,r,m,part,bias=0){if(BONES)return;const[cx,cy,cz]=V(p);r=Math.max(r,.72);
  for(let y=Math.max(0,Math.ceil(cy-r-.5));y<=Math.min(H-1,cy+r-.5);y++)for(let x=Math.max(0,Math.ceil(cx-r-.5));x<=Math.min(W-1,cx+r-.5);x++){
    const dx=x+.5-cx,dy=y+.5-cy,q=r*r-dx*dx-dy*dy;if(q<0)continue;const dz=Math.sqrt(q),z=cz+dz,i=y*W+x;
    if(z<=zb[i])continue;zb[i]=z;const l=(dx*LT[0]-dy*LT[1]+dz*LT[2])/r;
    sm[i]=Math.max(1.5,Math.min(5,(l<.3?2+(l+.2)*2:l<.7?3+(l-.3)*2.5:4+(l-.7)*3.4)+bias));lv[i]=Math.max(1,Math.min(5,(l>.93&&r>2.6?5:l>.5?4:l>.12?3:2)+bias));mt[i]=m;pt[i]=part;hu[i]=uH;if(uD){tu[i]=Math.asin(Math.max(-1,Math.min(1,(-dx*uD[1]+dy*uD[0])/r)))*r;tv[i]=-(uT+dx*uD[0]+dy*uD[1]);tw[i]=uW}else{const X=x+.5-uX,Z=z-uZ;tu[i]=(X*uc-Z*us)/uA;tz[i]=(X*us+Z*uc)/uB;tv[i]=uY-y-.5;tw[i]=3}}}
let uK=0;
// whatever is drawn next lies round the point p, so wide and so deep, turned by yw
function round(p,A,B,yw){const v=V(p);uX=v[0];uZ=v[2];uA=A;uB=B;uc=cos(yw*rad);us=sin(yw*rad)}
function limb(a,b,r0,r1,m,part,bias=0,bulge=0){if(BONES)return;const n=Math.ceil(Math.hypot(...sub(b,a))/.3)+1;if(part>3&&part<8){const p=V(a),q=V(b),e=Math.hypot(q[0]-p[0],q[1]-p[1]);uD=e>1.5?[(q[0]-p[0])/e,(q[1]-p[1])/e]:[0,1]}
  for(let i=0;i<=n;i++){const t=i/n;uT=uK+t*n*.3;uW=uK/10+t;if(uHf)uH=uHf(t);ball(mix3(a,b,t),(typeof r0=='function'?r0(t):mix(r0,r1,t))+bulge*sin(t*Math.PI),typeof m=='function'?m(t):m,part,bias)}uD=null}

function draw(buf,who,P,L=LOOK[who]){
  const T=L.T,Bt=L.B,Sh=L.S,puff=T.pf||0,pad=L.top?T.pad??.55:0,boots=Sh.n;
  V=makeView(P.yaw);zb.fill(-1e9);mt.fill(-1);pt.fill(0);kd.fill(0);hu.fill(0);uH=0;uHf=null;buf.fill(0);
  const sq=P.sq,wd=1/Math.sqrt(sq),S=v=>[v[0]*wd,(v[1]-P.py)*1+P.py,v[2]*wd];
  const up=boots&&Sh.sole?Sh.sole*.8:0,pel=[P.px,27.4*sq+P.py+up,P.pz];
  const pv=v=>add(pel,turn(v,P.pyaw,P.proll,P.ppitch));
  const wa=pv([0,7.2*sq,.3]);const cv=v=>add(wa,turn([v[0],v[1]*sq,v[2]],P.cyaw,P.croll,P.cpitch));
  const chest=cv([0,4.3,.3]),neck=cv([0,7.6,-.2]);
  // torso: rows of balls from hips to shoulders
  const prof=[[0,0,L.hiW,L.hiD],[.0,2.2,L.hiW-.2,L.hiD],[0,4.6,mix(L.hiW,L.waW,.55),3.1],[0,7.2,L.waW,L.waD],[1,2.6,mix(L.waW,L.chW,.75),L.chD],[1,4.6,L.chW,L.chD],[1,6.4,L.shW,2.2]];
  const yp=P.yaw+P.pyaw,yc=P.yaw+P.cyaw;round(pel,L.hiW+1,L.hiD+1,yp);uY=V(pel)[1];
  for(let i=0;i<prof.length-1;i++){const A=prof[i],B=prof[i+1];for(let j=0;j<=5;j++){const t=j/5,w=mix(A[2],B[2],t)*wd,r=mix(A[3],B[3],t),k=5,ch=(A[0]?1:0)+((B[0]?1:0)-(A[0]?1:0))*t;round(mix3((A[0]?cv:pv)([0,A[1]*(A[0]?1:sq),0]),(B[0]?cv:pv)([0,B[1]*(B[0]?1:sq),0]),t),w+puff+pad,r+puff*.5+pad,mix(yp,yc,ch));
    for(let q=-k;q<=k;q++){const x=(w+puff*(i>1?1:.3)+pad*.9-r)*q/k,f=(A[0]?cv:pv),g=(B[0]?cv:pv);
      const a=f([x,A[1]*(A[0]?1:sq),0]),b=(B[0]?g([x,B[1],0]):g([x,B[1]*sq,0])),c=mix3(a,b,t),h=i+t;uT=40-h*2.2/2.3;
      // clothes by height (h: 0 hips .. 6 shoulders) and side to side (q)
      const lo=T.lo??2,hi=T.hi??9,cu=L.top?1:0;let m=h<lo?(T.legs?1:L.top&&T.len&&!T.open&&!T.peplum?T.lm||1:Bt.n?2:0):h>hi?(T.strap&&Math.abs(q)==3?T.strap:0):cu;if(h<2&&m==0&&Bt.n)m=2;if(h<2.4&&h>=2&&m==0&&Bt.n&&!T.low0)m=2;
      if(m==1){if(T.over&&h>1.6&&h<4.4)m=5;if(T.yoke&&h>4.9)m=5;if(T.hoop&&h>3.1&&h<4.1)m=5;if(T.bands&&Math.floor(h*1.55)%2)m=5;if(T.side&&Math.abs(q)>=4)m=5;if(T.vest&&(h>5||Math.abs(q)>=5))m=5;if(T.bib&&(h>4.3||Math.abs(q)>=4))m=Math.abs(q)==3?1:12;
        if(T.center&&Math.abs(q)<=1||T.cross&&Math.abs(q-(h-4.4)*2.2)<.9){ball(c,r,1,2);ball(add(c,turn([0,0,.35],P.cyaw,P.croll,P.cpitch)),r,5,2);continue}}
      ball(c,r+(m==1||m==5?pad*.75:0)+(T.quilt&&m==1?1.35*Math.abs(sin(h*1.75)):0),m,m==2?1:2,T.quilt&&m==1&&Math.abs(sin(h*1.75))<.3?-1.1:0)}}}
  uC=null;round(cv([0,4.5,0]),L.chW+1+pad+puff,L.chD+1+pad+puff*.5,yc);
  // a little shape in front and behind, under the clothes
  const tm=!L.top||T.hi<5?0:T.yoke||T.vest||T.bib?1:1;if(L.bust)for(const s of[-1,1]){const M=L.top?T.bib?12:1:0;limb(cv([s*2.3,5.6,1.7]),cv([s*2.5,3.7,2.7]),1.5,2.35,t=>M&&!(T.hi<5.2&&t<.25)?M:0,2,2);limb(cv([s*2.3,1.7,2.6]),cv([s*3.3,1.7,2.3]),.8,.8,M,2,0)}
  if(L.pec)for(const s of[-1,1]){const M=L.top&&!(T.hi<5)?T.bib?12:1:0;limb(cv([s*2.1,4.5,2.4]),cv([s*4.2,4.9,1.7]),2.3,2.1,M,2,2);limb(cv([s*2.2,2.3,2.7]),cv([s*4,2.6,2.2]),.8,.8,L.top?M||1:0,2,0)}
  round(pel,L.hiW+1+pad,L.hiD+1+pad,yp);if(L.seat)for(const s of[-1,1])limb(pv([s*2.2,1.6,-1.7]),pv([s*2.4,-1.2,-2.4]),2.3,2.7,T.legs?1:L.top&&T.len&&!T.open&&!T.peplum?T.lm||1:Bt.n?2:0,1,0);
  // a top hangs loose from the waist down to its hem, over the hips and the trousers, so nothing pokes through it
  if(L.top&&!T.len&&!T.legs&&!T.peplum&&!T.poncho&&T.rim!==0){const y0=T.rim??(T.lo??2)+1.5,hw=Math.max(L.hiW,Bt.skirt?0:L.hip+L.th+(Bt.w||0)-.6)+pad*.8+puff*.5+.9+(T.quilt?1.3:0),hd=Math.max(L.hiD,Bt.skirt?0:L.th+(Bt.w||0)-.1)+pad*.6+puff*.4+.9+(L.seat?.5:0)+(T.quilt?1.4:0);
    for(let y=y0-(T.band?.9:0);y<7;y+=.6){const q0=Math.min(1,Math.max(0,y/8)),k=Math.min(1,Math.max(0,(7-y)/4)),w=mix(mix(L.hiW,L.waW,q0)+puff*.7+pad,hw,k),d=mix(mix(L.hiD,L.waD,q0)+puff*.5+pad*.6,hd,k),m=T.band&&y<y0+1.1?5:1;round(pv([0,y*sq,0]),w,d,yp);
      for(let q=0;q<50;q++){const A=q/50*TAU;ball(pv([cos(A)*(w-1.1),y*sq,sin(A)*(d-1.1)]),m==5?1.05:1.25,m,m==5?8:2,y<y0+.3&&m==1?-.8:0)}}}
  round(cv([0,4.5,0]),L.chW+1+pad+puff,L.chD+1+pad+puff*.5,yc);
  if(T.hood){for(let r=0;r<4;r++)for(let a=-8;a<=8;a++){const e=a*.24;ball(cv([sin(e)*(L.shW+.1-r*.3),8.3-r*1.5-Math.abs(a)*.14,-cos(e)*(4+r*.5)+.9]),1.9-.12*r,1,8,r==0?.6:-.3*r)}for(let j=0;j<=12;j++){const t=j/12,w=4.9*Math.sqrt(1-(t*.94)**2);for(let x=-w;x<=w+.01;x+=.7)ball(cv([x,7.6-7.4*t,-4.1-puff-1.7*sin(Math.min(1,t*1.3+.15)*Math.PI)*(1-(x/6)**2)]),1.2,1,8,Math.abs(x)>w-.8||t>.9?-1.1:t<.2?.4:0)}for(const s of[-1,1]){limb(cv([s*(L.shW-.2),7.5,1]),cv([s*1.1,5,L.chD+.6+pad+puff*.5]),1.9,1.15,1,8,.5);limb(cv([s*(L.shW-2),7.8,1.6]),cv([s*.7,6.2,L.chD+.6+pad]),1.2,.9,5,3,-1.2)}}
  if(T.collar)for(const s of[-1,1]){const z=L.chD+pad+puff*.5;limb(cv([s*3.1,7.7,-1]),cv([s*2.6,7,z*.7]),1.1,1.2,5,8,.6);limb(cv([s*1.6,6.9,z*.8]),cv([s*2.5,5.1,z+.3]),1.25,.85,5,8,.6)}
  const hc=add(neck,[Math.max(-.4,Math.min(.4,P.hx)),1.1*sq+Math.max(-.9,Math.min(.15,P.hy*.4)),0]);draw.hc=hc;
  limb(cv([0,5.6,-.2]),add(hc,[0,1.8,0]),T.nk?2.5:2,T.nk?2.3:1.8,T.nk?1:0,3,T.nk?0:-1); // the neck always runs up inside the head
  const J={};
  for(const s of[-1,1]){const n=s<0?'r':'l',g=k=>P[n+k];
    // leg
    const hip=pv([s*L.hip,0,0]),an=[s*g('fx')+P.px*0,g('fy')+3.1+up,g('fz')],fy=g('fyaw')*s;
    const kn=bend(hip,an,THIGH*sq,SHIN*sq,[sin(fy*rad)*1+s*.12,0,1]);
    const lp=s<0?4:5,lg=T.legs||0,BL=lg?{n:1,len:lg,w:T.lw||.25,k:T.lk||.2,a:T.la,cuff:T.lcuff}:Bt,len=BL.n?BL.len:0,M=lg?1:2,tr=lg?5:9,sh0=1+(Sh.sh??9),over=Sh.sh!=null&&(!BL.wide||Sh.tuck&&!BL.bell&&!lg);
    const over0=t=>L.top&&T.len&&!T.open&&!T.peplum&&t<Math.min(1,T.len/12)*.86,under0=t=>Bt.skirt&&!T.legs&&t<Math.min(1,Bt.skirt/12)*.86;
    // one way to dress a leg: u runs 0..1 down the thigh and 1..2 down the shin
    const lm=u=>(u>sh0&&(over||u>=len))?(Sh.cuff&&u<sh0+.14?4:3):u<len?(BL.cuff&&u>len-BL.cuff?tr:BL.rip&&s*((u*9|0)%2?1:-1)>0&&u>.75&&u<1.35&&(u*9|0)%3==0?0:BL.tier&&(u*3|0)%2?tr:M):BL.warm&&u>1.38&&u<1.95?((u*12|0)%2?tr:4):Sh.sock&&u>1+Sh.sock?(u<1.12+Sh.sock?4:3):0;
    const lr=u=>{const sk=u<1?mix(L.th,L.kn,u):mix(L.kn,L.an,u-1)+.35*sin((u-1)*Math.PI);if(u>sh0&&(over||u>=len))return sk+(Sh.bulk??.45);if(u>=len||!len)return sk+(BL.warm&&u>1.38&&u<1.95?.9:0);const k1=L.kn+(BL.k||0),an=BL.a??L.an+.6;let r=u<1?mix(L.th+(BL.w||0),k1,u):mix(k1,an,BL.bell?(u-1)**1.6:u-1);if(BL.balloon)r+=BL.balloon*Math.sin(Math.min(1,u/len)*Math.PI);return Math.max(r,sk+.1)};
    uK=0;limb(hip,kn,t=>lr(t)*(t<.3?wd:1),0,t=>over0(t)?T.lm||1:under0(t)?2:lm(t),lp);
    (draw.foot??={})[s]=an;
    uHf=t=>Math.max(0,(t-.25)/.75)**1.3;uK=THIGH;limb(kn,an,t=>lr(1+t),0,t=>lm(1+t),lp);uHf=null;
    uK=0;if(BL.side&&len){const o=sx=>turn([s*sx,0,0],P.pyaw,0,0);const e=Math.min(1,len),p=mix3(hip,kn,.05),q=mix3(hip,kn,e);limb(add(p,o(lr(.05)-.5)),add(q,o(lr(e*.99)-.5)),.85,.85,tr,lp);if(len>1)limb(add(kn,o(lr(1)-.5)),add(mix3(kn,an,Math.min(.97,len-1)),o(lr(Math.min(1.97,len))-.5)),.85,.85,tr,lp)}
    if(BL.pocket)limb(add(mix3(hip,kn,.62),turn([s*(lr(.6)-.6),0,.4],P.pyaw,0,0)),add(mix3(hip,kn,.88),turn([s*(lr(.85)-.6),0,.4],P.pyaw,0,0)),1.5,1.5,tr,lp);
    (draw.k??={})[s]=[hip,kn];
    uHf=null;uH=1;const fd=v=>add(an,turn(turn(v,0,0,g('fp')),fy,0,0)),fm=boots&&!Sh.open?3:0,fr=boots&&!Sh.open?.35+(Sh.fat||0):0,so=Sh.sole||0;uH=fm?0:1;
    ball(fd([0,-1.3,-.8]),1.8+fr,fm,lp);limb(fd([0,-1.2,0]),fd([0,-1.8,4.8]),1.9+fr,1.4+fr,Sh.mary?t=>t<.3||t>.62?3:0:fm,lp,0);limb(fd([-1,-1.9+fr,5]),fd([1,-1.9+fr,5]),1.2+fr*1.7,1.2+fr*1.7,fm,lp,boots?0:-1);
    if(boots)for(let k=0;k<=so;k++)for(const x of[-1.5,-.7,0,.7,1.5])limb(fd([x*(1+fr*.3),-2.5-k*.8,-1.5-fr*.6]),fd([x*(1+fr*.3),-2.5-k*.8,5.7+fr]),.95,.95,4,lp);
    if(Sh.heel)limb(fd([0,-2,-1.6]),fd([0,-3.2-so*.8,-1.7]),Sh.heel==2?1:1.5,Sh.heel==2?.7:1.3,4,lp);if(Sh.shaft&&(over||!len||len<1.5)){const a=Sh.sh+.06,N=Math.round((.96-a)*12);for(let j=0;j<N;j++){const u=a+(.96-a)*j/N,p=mix3(kn,an,u),o=x=>add(p,turn([x,0,mix(L.kn,L.an,u)+(Sh.bulk||0)+.5],fy,0,0));limb(o(-.9),o(.9),.62,.62,4,lp)}}
    if(Sh.strap)for(const z of Sh.strap)limb(fd([-1.7,-1.1,z]),fd([1.7,-1.1,z]),1,1,3,lp,0),ball(fd([0,-.1+(z<2?.5:0),z]),1.25,3,lp,0);
    if(Sh.lace)for(const z of[1.2,2.6])limb(fd([-.9,.35-z*.28,z]),fd([.9,.35-z*.28,z]),.72,.72,4,lp);
    if(Sh.stripe)limb(fd([s*1.9,-.6,.2]),fd([s*1.9,-1.9,3]),.75,.75,4,lp);
    if(Sh.gem)ball(fd([0,.1,2.6]),1,8,lp,1);
    if(Sh.bunny)for(const q of[-1,1]){limb(fd([q*.9,0,3.6]),fd([q*1.5,2.9,2.4]),.95,.75,3,lp);ball(fd([q*.8,-.7,6.2]),.72,13,lp)}
    if(Sh.wheel)for(const z of[-.8,4.4])for(const q of[-1,1])ball(fd([q*1.1,-4-so*.6,z]),1.15,8,lp);
    // arm
    uH=0;const sh=cv([s*L.sh*wd,5.9,0]),D=(o,a)=>turn([s*sin(o*rad),-cos(o*rad)*cos(a*rad),cos(o*rad)*sin(a*rad)],P.cyaw,P.croll,P.cpitch);
    const u=D(g('o'),g('a')),f=D(g('o2'),g('a')+g('b')),el=add(sh,u,UP*g('st')),wr=add(el,f,FO*g('st'));
    const sl=L.top?T.sl||0:0,am=T.arm||1,cf=T.cuff&&sl>.3?.2:0,am0=u=>u<sl&&u>=(T.cold||0)?(cf&&u>sl-cf?5:T.stripe&&u>.2&&(u*4|0)%2?5:am):0,ar0=u=>{const sk=u<1?L.ar-.2*u:mix(L.ar-.2,L.wr,u-1);return u<sl&&u>=(T.cold||0)?sk+.12+pad*(u>1.8?.35:.8)+puff*(u>1.75?.5:1)+(T.quilt?1.1*Math.abs(sin(u*4.7+.5)):0)+(T.wide||0)*Math.max(0,u-.5)+(T.ball?T.ball*Math.max(0,1-((u-.3)/.42)**2):0):sk};
    uK=0;limb(sh,el,ar0,0,am0,s<0?6:7);uHf=t=>Math.max(0,(t-.1)/.9)**1.3;uK=UP;limb(el,wr,t=>ar0(1+t),0,t=>am0(1+t),s<0?6:7);
    uK=0;uHf=null;uH=1;const pn=g('pn'),N0=turn([-s*(1-pn),0,pn+.001],P.cyaw,P.croll,P.cpitch);
    let ax=norm(cross(f,N0)),th=ax.map(v=>-s*v),N=norm(cross(ax,f).map(v=>v*Math.sign(dot(cross(ax,f),N0)||1))),hd=norm(add(f,th,g('w')));
    const part=s<0?6:7,cu=g('cu'),sp=g('sp'),pm=g('pm');
    // palm out: the wrist bends back so the palm faces where the arm points and the fingers stand up and fan out
    if(pm>.01){const up0=norm(add([0,1,0],f,-f[1])),in0=norm(cross(f,up0).map(v=>v*Math.sign(dot(cross(f,up0),turn([-s,0,0],P.cyaw,P.croll,P.cpitch))||1))),q=pm*1.25;
      const h1=norm(add(f.map(v=>v*cos(q)),up0,sin(q))),tw=.9*pm,n0=norm(add(f.map(v=>v*sin(q)),up0,-cos(q))),t1=norm(add(in0.map(v=>v*cos(tw)),n0,sin(tw))),n1=norm(add(n0.map(v=>v*cos(tw)),in0,-sin(tw)));
      hd=norm(mix3(hd,h1,Math.min(1,pm*1.5)));th=norm(mix3(th,t1,pm));th=norm(add(th,hd,-dot(th,hd)));N=norm(mix3(N,n1,pm));N=norm(add(add(N,hd,-dot(N,hd)),th,-dot(N,th)*1))}
    // web hand: palm up and turned a little to us, the hand in line with the arm, so the web leaves the wrist under it
    const wu=g('wu')||0;if(wu>.01){const up0=norm(add([0,1,0],f,-f[1])),ou=turn([s,0,0],P.cyaw,P.croll,P.cpitch),ou0=norm(add(add(ou,f,-dot(ou,f)),up0,-dot(ou,up0))),r=.95,bd=-.2,n0=norm(add(up0.map(v=>v*cos(r)),ou0,-sin(r))),t0=norm(add(ou0.map(v=>v*cos(r)),up0,sin(r))),h0=norm(add(f.map(v=>v*cos(bd)),n0,-sin(bd)));
      hd=norm(mix3(hd,h0,wu));N=norm(mix3(N,norm(add(n0.map(v=>v*cos(bd)),f,sin(bd))),wu));N=norm(add(N,hd,-dot(N,hd)));th=norm(mix3(th,t0,wu));th=norm(add(add(th,hd,-dot(th,hd)),N,-dot(th,N)))}
    const pc=add(wr,hd,2.1);
    (draw.hand??={})[s]=add(pc,hd,2);(draw.wrist??={})[s]=add(add(wr,N,1.1),f,-.6);(draw.palm??={})[s]=add(add(pc,hd,.3),f,1.6);
    limb(add(pc,th,-1.15),add(pc,th,1.15),1.7,1.7,0,part);
    // four fingers and a thumb: five digits, two joints each, every one with its own curl (c0 index .. c3 little, ct thumb). They fan from the knuckles
    const fl=(c,k)=>{const q=Math.max(-.16,Math.min(1,c))*k;return v=>add([v[0]*cos(q),v[1]*cos(q),v[2]*cos(q)],N,sin(q))},dg=s<0?20:30;
    for(let i=0;i<4;i++){const q=1.5-i,c=cu+g('c'+i),b0=add(add(pc,hd,1.1),th,q*(1+.12*sp)),A=(q*.35+.05)*sp,sd=norm(add(hd.map(v=>v*cos(A)),th,sin(A))),n=[2.6,2.95,2.75,2.15][i]*(1+.14*pm)*(1+(i==0||i==3?.3+i*.06:0)*wu);
      const k1=add(b0,fl(c,1.45)(sd),n),k2=add(k1,fl(c*1.05,2.9)(sd),n-.25);limb(b0,k1,.78,.72,0,dg+i);limb(k1,k2,.72,.72,0,dg+i);if(L.claws)ball(add(k2,sub(k2,k1),.3),.72,12,dg+i,1)}
    const tc=cu*.8+g('ct'),t0=add(add(wr,hd,1.1),th,1.5),t1=add(t0,fl(tc*.6,1.6)(norm(add(hd,th,.6+sp*1.1))),2.2),t2=add(t1,fl(tc,2.2)(norm(add(hd,th,.25+sp*.9-tc))),1.9);
    limb(t0,t1,.9,.76,0,dg+4);limb(t1,t2,.76,.72,0,dg+4);
  }
  uH=0;
  if(BONES)return V(hc);
  // a skirt is a cone that the knees push out. open: a gap in front, as in a coat
  const cone=(m,y0,len,fl,o={})=>{const[a,b]=[draw.k[-1],draw.k[1]],n=Math.ceil(len*1.9);
    for(let j=0;j<=n;j++){const t=j/n,w=mix(L.hiW+(o.g||0),L.hiW+fl,t)*wd,y=y0-len*t,g=o.g||0;let zf=L.hiD+g+fl*.47*t,zb0=-(L.hiD+g+fl*.47*t),d=Math.max(0,1.5-y);
      for(const[h,k]of[a,b]){const u=Math.min(1,d/Math.max(3,h[1]-k[1]));zf=Math.max(zf,(k[2]-h[2])*u+4.6+g);zb0=Math.min(zb0,(k[2]-h[2])*u-4.4-g)}
      round(pv([0,y,0]),w,(zf-zb0)/2,yp);for(let q=0,N=len>14?52:44;q<N;q++){const A=q/N*TAU,z=sin(A),x=cos(A);if(o.open&&z>0&&Math.abs(x)<o.open*(.4+t))continue;const edge=o.open&&z>0&&Math.abs(x)<o.open*(.4+t)+.16;
        ball(pv([x*(w-1),y+(t>.9?.35*sin(q*1.25+P.px):0),z>0?z*(zf-1):-z*(zb0+1)]),1.15,o.hem&&t>1-o.hem||edge&&o.hem?o.trim||5:o.tier&&(t*o.tier|0)%2?o.trim||5:m,o.p||1,o.pleat?(q%4==0&&t>.15?-1:q%4==2&&t>.15?1:0):q%5==0&&t>.35?-.8:0)}}};
  if(Bt.skirt&&!T.legs)cone(2,1.5,Bt.skirt,Bt.fl??3.4,{hem:Bt.hem,trim:9,pleat:Bt.pleat,tier:Bt.tiers});
  if(L.top&&T.len)cone(T.lm||1,T.y0??1.9,T.len,T.fl??3.4,{g:T.open?1+puff*.5:Bt.skirt?.5+.3*puff:puff*.6,hem:T.hem,open:T.open,tier:T.tiers,pleat:T.pleat,p:8});
  if(L.top&&T.poncho)for(let j=0;j<=20;j++){const t=j/20;for(let q=0;q<48;q++){const A=q/48*TAU;ball(cv([cos(A)*mix(3,12.5,t**.8),7.4-13*t+2.2*Math.abs(cos(A))*t,sin(A)*mix(2.4,7.4,t**.8)]),1.2,t>.86||t>.6&&t<.7?5:1,8,0)}}
  extras(L,T,P,cv,pv,neck,wd);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(mt[i]<0||pt[i]>5)continue;const n=[i-1,i+1,i-W,i+W].filter(j=>mt[j]==mt[i]);if(n.length>2){const a=n.map(j=>lv[j]).sort((p,q)=>p-q);if(lv[i]<a[0]||lv[i]>a[a.length-1])lv[i]=a[1]}}
  // colour, then thin coloured outlines like her art
  const R=L.R;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x;if(mt[i]<0)continue;let l=lv[i];const l0=l;
    const nb=[x?i-1:-1,x<W-1?i+1:-1,y?i-W:-1,y<H-1?i+W:-1];let e=0,c=0;
    for(let k=0;k<4;k++){const j=nb[k];if(j<0||mt[j]<0){e=Math.max(e,k==0||k==3?2:1)}else if(pt[j]!=pt[i]&&zb[j]-zb[i]>1.7)c=1}
    if(pt[i]>=20){ // fingers: a softer rim, and a thin line between one finger and the next
      let gap=0;for(const j of nb)if(j>=0&&mt[j]>=0&&pt[j]!=pt[i]&&pt[j]>=20&&(zb[j]>zb[i]+.05||(Math.abs(zb[j]-zb[i])<=.05&&pt[j]<pt[i])))gap=1;
      l=c?1:gap?2:e==2?2:e?Math.min(l,3):Math.max(l,3)}
    else if(e)l=Math.min(l,e==2?1:2);else if(c)l=mt[i]?1:Math.min(l,1);
    const C=mt[i]==0&&hu[i]>0?mix3(L.skin[l],hueL(L.skin[l],HUE),huAt(i)):R[mt[i]][l];buf[i*4]=C[0];buf[i*4+1]=C[1];buf[i*4+2]=C[2];buf[i*4+3]=255;if(l==l0)kd[i]=1}
  {const c=V(cv([0,4.3,L.chD+.6]));draw.chest=[c[0],c[1],turn([0,0,1],P.yaw+P.cyaw,0,0)[2]]}
  // the II and O on their chests
  if(T.logo&&L.top){const fc=turn([0,0,1],P.yaw+P.cyaw,0,0)[2];if(fc>.55){const c=V(cv([0,4.4,L.chD])),X=Math.round(c[0]),Y=Math.round(c[1]);
    for(const[x,y]of T.logo=='O'?[[-1,-2],[0,-2],[1,-2],[-2,-1],[-2,0],[-2,1],[2,-1],[2,0],[2,1],[-1,2],[0,2],[1,2]]:T.logo=='II'?[[-1,-2],[-1,-1],[-1,0],[-1,1],[1,-2],[1,-1],[1,0],[1,1]]:who=='iive'?[[-2,-1],[-2,0],[-2,1],[1,-1],[1,0],[1,1]]:[[-1,-2],[0,-2],[-2,-1],[-2,0],[1,-1],[1,0],[-1,1],[0,1]]){const i=(Y+y)*W+X+x;if(mt[i]==1&&pt[i]==2){const C=L.R[5][4];kd[i]=0;buf[i*4]=C[0];buf[i*4+1]=C[1];buf[i*4+2]=C[2]}}}}
  const hy=P.yaw+P.cyaw*.35+P.hyaw;drawHead(buf,who,L,hc,hy,P);drawHair(buf,L,hc,hy,P);
  return V(hc)}
const md1=(a,b)=>((a%b)+b)%b;
// Everything that stands away from the body: belts and trims, what is worn on the back, wings and tails. T is the turn of the loop, so every swing ends where it began.
// Wings and tails always start inside the body, so nothing ever floats beside anybody.
function extras(L,F,P,cv,pv,neck,wd){const sw=P.sway||[0,0],T=P.T||0,orb=(f,c,r,m,part,n=34)=>{for(let i=0;i<n;i++){const y=1-i/(n-1)*2,a=i*2.4,q=Math.sqrt(1-y*y);ball(f(add(c,[sin(a)*q*r*.45,y*r*.45,cos(a)*q*r*.45])),r*.62,m,part,0)}};
  if(!L.top)F={};const fat=Math.max(F.pf||0,F.quilt?1.2:0);
  const by=F.by??4.3,bm=F.belt==2?8:5;
  if(F.belt){for(let q=0;q<46;q++){const A=q/46*TAU;for(let j=0;j<(F.belt==3?3:1);j++)ball(pv([cos(A)*(L.waW+1.15+(by<4?.7:0)),by+j*1.1,sin(A)*(L.waD+1.1)]),.95,F.belt==3?5:bm,9,0)}
    if(F.belt==2)for(const[x,y]of[[0,0],[-.6,0],[.6,0],[0,.6],[0,-.6]])ball(pv([x,by+y,L.waD+2]),.95,8,15,1);else orb(pv,[0,by+1,-L.waD-1.6],2.6,5,9)}
  if(F.stand)for(let r=0;r<4;r++)for(let q=0;q<40;q++){const A=q/40*TAU;if(r>0&&Math.abs(A-Math.PI/2)<.16)continue;ball(add(neck,turn([cos(A)*(4.3-r*.25+(F.quilt?.5:0)),-.9+r*.85,sin(A)*(3.6-r*.2+(F.quilt?.5:0))+.3],P.cyaw,P.croll,0)),1.25,1,10,r==3?.6:r%2?-.3:0)}
  if(F.ring)for(let r=0;r<2;r++)for(let q=0;q<40;q++){const A=q/40*TAU;ball(add(neck,turn([cos(A)*(4.1+r*1.5),.7-r*.55,sin(A)*(3.3+r*1.3)+.3],P.cyaw,P.croll,0)),.9,r?F.ring==2?8:5:F.ring==2?8:5,10+r*5,0)}
  if(F.pads)for(const s of[-1,1])orb(cv,[s*(L.sh+.9),6.3,0],2.7,F.pads==2?8:5,s<0?11:12);
  const Z=L.chD+(F.pad??.55)*.75+.5+fat*.8,bz=y=>L.bust&&y>2&&y<6?.7:0;
  round(cv([0,4.5,0]),L.chW+1,L.chD+1,P.yaw+P.cyaw);
  // round the neck. y runs up from the waist, and everything lies on top of what is worn
  {const hang=(drop,r,m,step=.14,o={})=>{for(let a=0;a<TAU;a+=step){const f=Math.max(0,sin(a)),c1=cos(a);ball(cv([c1*(4-1.3*f*(drop>3?1:.4)),7.5-drop*f**1.5,sin(a)>0?mix(.2,Z+.25+bz(7.5-drop*f)*.5,f**.6):sin(a)*3.1]),r,m,15,o.b?(Math.round(a/step)%2?-1:.5):0)}},band=(y,r,rx,m)=>{for(let q=0;q<40;q++){const A=q/40*TAU;ball(add(neck,turn([cos(A)*rx,y,sin(A)*rx+.2],P.cyaw,P.croll,0)),r,m,15)}};
  ({Chain(){hang(3.4,.78,16,.11,{b:1})},Layers(){hang(2.2,.62,16,.11,{b:1});hang(4.6,.78,16,.1,{b:1})},Pendant(){hang(4.2,.6,16);orb(cv,[0,3.1,Z+.7+bz(3)],1.6,17,16,20)},Pearls(){hang(2.4,1.05,16,.3)},Choker(){band(.9,.85,2.7,16);ball(add(neck,turn([0,.5,3.2],P.cyaw,P.croll,0)),.9,8,16,1)},
    Scarf(){for(let r=0;r<3;r++)for(let q=0;q<34;q++){const A=q/34*TAU;ball(add(neck,turn([cos(A)*(4.1-r*.35+fat*.4),.1+r*1.15,sin(A)*(3.8-r*.3+fat*.4)+.4],P.cyaw,P.croll,0)),1.55,(q%8)<2?17:16,15,(q+r)%3?0:-.5)}for(let j=0;j<=22;j++){const t=j/22,y=6.6-9.5*t;for(const x of[1.5,2.5,3.5])ball(cv([x+sin(T-t*3)*.5*t,y,Z+.9+bz(y)+sw[1]*.1]),1,j>18?17:j%8<2?17:16,16,0)}},
    Bandana(){for(let j=0;j<=10;j++){const t=j/10,w=4.3*(1-t);for(let x=-w;x<=w+.01;x+=.8)ball(cv([x,7.1-4.4*t,mix(3.2,Z+.6+bz(4),Math.min(1,t*1.5))-Math.abs(x)*.3]),.95,((Math.round(x*1.2)+j*2)%5+5)%5==0?17:16,16)}band(-.2,1.05,3.8,16)},
    Tie(){ball(cv([0,6.7,Z]),1.3,16,16);for(let j=0;j<=20;j++){const t=j/20,y=5.8-8.4*t,w=t>.88?(1-t)*13:.5+1.1*t;for(let x=-w;x<=w+.01;x+=.6)ball(cv([x,y,Z+.5+bz(y)]),.8,(Math.round(y*1.6+x*1.2)%5+5)%5==0?17:16,16)}},
    BowTie(){for(const s of[-1,1])for(let j=0;j<=6;j++){const t=j/6;limb(cv([s*(.5+2.5*t),6.6+1.3*t,Z+.2]),cv([s*(.5+2.5*t),6.6-1.3*t,Z+.2]),.8,.8,16,16)}ball(cv([0,6.6,Z+.6]),1,17,16)}}[L.neck]||(()=>{}))()}
  if(F.sash)limb(cv([-L.shW+1,6.6,2.6]),cv([L.waW-.5,-1.2,L.chD+1.4]),1.25,1.25,5,16);
  if(F.peplum)for(let q=0;q<44;q++){const A=q/44*TAU;for(let j=0;j<4;j++)ball(pv([cos(A)*(L.hiW+.2+j*.5),3.4-j*1.1,sin(A)*(L.hiD+.6+j*.4)]),1,j==3?5:1,8,0)}
  // ---- on the back
  const bk=L.back,z0=-fat*.7;
  const cape=(len,w1,m,tr,o={})=>{const n=Math.round(len);for(let j=0;j<=n;j++){const t=j/n,w=L.shW+.8+w1*t;for(let q=-9;q<=9;q++){const u=q/9;ball(add(cv([u*w*.8,6.6-len*t,-3+z0-1.6*t-1.2*t*cos(u*7)]),[sw[0]*.8*t*t+1.1*t*t*sin(T-t*3+u),0,-1.4*t*t*(1+.5*sin(T-t*3))]),1.05,t>.9||o.edge&&Math.abs(q)==9?tr:m,17,(q&1)?-.7:.2)}}};
  const pack=(x,y,w,h,m)=>{for(let j=-h;j<=h;j+=.8)for(let i=-w;i<=w;i+=.8)ball(cv([x+i,y+j,-4.4+z0]),1.7,m,17,0)},zs=L.chD+fat+(L.top?(F.pad??.55)*.8+.6:.5),strap=(x0,y0,x1,y1,m)=>{for(let j=0;j<=26;j++){const t=j/26,y=mix(y0,y1,t);ball(cv([mix(x0,x1,t),y,mix(.5,zs,Math.min(1,t*5)**.6)+bb(y)]),.85,m,16)}},bb=y=>(L.bust?1.1:.5)*Math.max(0,1-Math.abs(y-3.6)/3),straps=m=>{for(const s of[-1,1]){limb(cv([s*3,7.4,-3]),cv([s*3,8,.6]),.85,.85,m,16);strap(s*3,7.9,s*3.1,.8,m)}};
  ({Cape(){cape(23,4.2,10,11)},Ermine(){cape(27,7,10,12,{edge:1});for(let q=0;q<30;q++){const A=q/30*TAU;ball(add(neck,turn([cos(A)*5.4,-.6,sin(A)*4.3],P.cyaw,P.croll,0)),1.8,q%5==0?13:12,16)}},
    FanCloak(){cape(25,5,10,11);for(let i=-6;i<=6;i++){const a=i*.2;limb(cv([i*.55,6.4,-2.6+z0]),cv([sin(a)*13,7+cos(a)*13,-5]),1.5,1.25,i%2?11:10,18,i%2?.2:-.3)}},
    Backpack(){pack(0,2,2.8,3,10);for(let i=-2;i<=2;i+=.8)ball(cv([i,-.4,-6.4+z0]),1.4,11,17);limb(cv([-2.6,4.6,-5.6+z0]),cv([2.6,4.6,-5.6+z0]),.9,.9,8,18);straps(11)},
    Crossbody(){strap(-4.4,7.7,L.hiW+.4,-4.6,11);limb(cv([-4.4,7,-.6]),cv([L.waW+.6,-3.6,-3.2+z0]),.8,.8,11,17);for(let j=-2;j<=2;j+=.8)for(let i=-2;i<=2;i+=.8)ball(pv([L.hiW+2.6+fat*.5,1.2+j,i]),1.3,j>1?11:10,18);ball(pv([L.hiW+3.6+fat*.5,1.6,1.5]),.9,8,18)},
    Tote(){for(const x of[-1.4,1.4])limb(cv([L.sh-.6,7.4,x]),pv([L.hiW+3.2+fat,1.6,x*1.6]),.72,.72,11,17);for(let j=-3.4;j<=3;j+=.9)for(let i=-3;i<=3;i+=.9)ball(pv([L.hiW+3.4+fat,-1.6+j,i]),1.15,j>2.2?11:10,18)},
    Guitar(){limb(cv([-5.4,-3.5,-4.8+z0]),cv([5.4,9.5,-4.8+z0]),.95,.85,11,18);for(const[x,y,r]of[[-4.4,-2.4,3.6],[-1.8,.7,2.7]])for(let i=0;i<60;i++){const a=i*2.4,q=Math.sqrt(i/60)*r;ball(cv([x+cos(a)*q,y+sin(a)*q,-4.6+z0]),1.2,10,17)}ball(cv([-2.3,0,-5.9+z0]),1.2,13,18);limb(cv([5.2,9.2,-4.8+z0]),cv([6.6,11,-4.8+z0]),1.4,1.4,11,18);strap(3.8,7.8,-L.waW,-.6,11)},
    Jetpack(){for(const s of[-1,1]){limb(cv([s*2.3,5,-4.6+z0]),cv([s*2.3,-1,-4.8+z0]),2.2,2.2,10,17);ball(cv([s*2.3,6.6,-4.6+z0]),1.7,11,18);limb(cv([s*2.3,-2.6,-4.8+z0]),cv([s*2.3,-4,-4.9+z0]),1.2,1.9,8,18);limb(cv([s*4.2,1.5,-4.7+z0]),cv([s*7.4,-2.4,-5+z0]),1.1,.8,11,18)}straps(11)},
    Bow(){for(const s of[-1,1]){for(let i=0;i<=14;i++){const t=i/14;limb(cv([s*(1+7*t),2+4.2*t,-4.2+z0]),cv([s*(1+7*t),2-3.2*t,-4.2+z0]),1.2,1.2,10,17)}limb(cv([s*1,1,-4.4+z0]),cv([s*4,-9,-5]),1.3,1.5,t=>t>.85?11:10,16)}ball(cv([0,2,-5+z0]),1.9,11,18)},
    Balloon(){const a=cv([-1,5,-3+z0]),b=add(a,[-9-sin(T)*1.5+sw[0]*1.5,29,-3]);for(let i=0;i<=30;i++){const t=i/30;ball(add(mix3(a,b,t),[2*sin(t*5),0,0]),.6,8,17)}for(let i=0;i<60;i++){const y=1-i/59*2,q=Math.sqrt(1-y*y),c=i*2.4;ball(add(b,[sin(c)*q*3,5+y*3.6,cos(c)*q*3]),2.9,10,18)}ball(add(b,[0,-.6,0]),1,11,18)},
    Skateboard(){for(let j=-9;j<=9;j+=.8)for(const x of[-1.5,0,1.5])ball(cv([x+j*.34,1.5+j,-4.4-(Math.abs(j)>7.5?.8:0)+z0]),1.3,10,17);for(const j of[-5.5,5.5])for(const x of[-1.7,1.7])ball(cv([x+j*.34,1.5+j,-6.4+z0]),1.2,11,18)}}[bk]||(()=>{}))();
  // ---- wings and what else grows from a back. FL: how far they are folded
  const A=L.wings,FL=P.flap??(.38+.3*sin(T*(P.fl||2))),zb=-2.6+z0-(bk?1.2:0)-(F.hood?.6:0);
  const W_=(s,x,y,z)=>cv([s*(.4+x*cos(FL)),4+y,zb-x*sin(FL)+z]);
  const root=(s,y=4,y2=1)=>{limb(cv([s*.6,y-.4,-1]),W_(s,4.2,y,0),1.5,1.1,6,17);if(y2!=null)limb(cv([s*.6,y2,-1]),W_(s,3.6,y2-3,0),1.3,1,6,17)};
  const sheet=(s,pts,o)=>{for(const[cx,cy,rx,ry,rot]of pts){const c=cos(rot),d=sin(rot),st=Math.min(.2,.8/ry);for(let a=-1;a<=1;a+=.1)for(let b=-1;b<=1;b+=st){const e=a*a+b*b;if(e>1)continue;const u=a*rx,v=b*ry;ball(W_(s,cx+u*c-v*d,cy+u*d+v*c,0),.95,o(a,b,e),17+(ry<rx?1:0),e>.82?-1:0)}}};
  for(const s of[-1,1])({butterfly(){root(s,1.5,1);sheet(s,[[8.6,6.2,8.2,6.2,.55],[6.6,-5.4,5.4,5.4,-.4]],(a,b,e)=>e>.66?6:Math.hypot(a-.1,b)<.55?7:6)},
    moth(){root(s,1.5,1);sheet(s,[[9,4,9.6,5,.28],[7,-5.2,6.2,4.6,-.35]],(a,b,e)=>e>.72||Math.hypot(a-.2,b)<.34?7:6)},
    bee(){root(s,1,1);sheet(s,[[7,5,6.2,3,.6],[5.6,-.6,4.4,2.3,.05]],(a,b,e)=>e>.66?7:6)},
    cricket(){root(s,0,null);sheet(s,[[4.4,-5.4,3.4,9,.28]],(a,b,e)=>e>.74||Math.abs(a)<.14?7:6)},
    dragonfly(){root(s,1.4,.4);sheet(s,[[11,4.5,10.4,2.1,.3],[10,-.6,9.4,1.9,-.14]],(a,b,e)=>a>.66&&a<.86?7:6)},
    bird(){for(let i=0;i<9;i++){const u=i/8,x0=1.5+8*Math.sqrt(u),y0=3+5.5*sin(u*2.3),l=7+6.5*u;limb(W_(s,x0,y0,0),W_(s,x0+l*(.25+.6*u),y0-l*(1-.55*u),0),1.5,.75,t=>t>.66?7:6,17+(i%2),i%2?-.6:.1)}limb(cv([s*.6,4,-1]),W_(s,1.4,2,.5),1.8,1.9,6,16);limb(W_(s,1,2,.5),W_(s,10.5,7.6,.5),1.9,1.3,6,16)},
    spider(){for(let i=0;i<4;i++){const w=sin(T+i*1.3+s)*1.2,a=[1.15,.62,.05,-.5][i],l=[11,12.5,12.5,11][i],p0=cv([s*1,4.6-i*1.5,-1.4]),p1=cv([s*(2+l*.78*cos(a)),10+l*.95*sin(a)+w*.5,-5+z0]),p2=cv([s*(5+l*1.25*cos(a)),4.6+l*.77*sin(a)-(i>1?7:1.5)+w,-3.6+z0]);limb(p0,p1,1.25,1.05,6,17+(i&1));limb(p1,p2,1.05,.65,t=>t>.8?7:6,17+(i&1))}}}[A]||(()=>{}))();
  if(A=='stingers')for(let i=0;i<8;i++){const a=(i+.5)/8*TAU,n=26;for(let j=0;j<=n;j++){const t=j/n,g=Math.min(1,t*6);ball(add(pv([cos(a)*(L.waW+1.9*g+2*t),3.5-17*t,sin(a)*(L.waD+2.2*g+2*t)]),[1.9*t*sin(T-t*4+i)+sw[0]*t,0,0]),1.25-.65*t,i%2?7:6,18,0)}}
  if(A=='shell'||A=='armor')for(let i=0;i<300;i++){const y=1-i/299*2,a=i*2.39996,q=Math.sqrt(1-y*y),z=-Math.abs(cos(a)*q),x=sin(a)*q,hx=A=='armor'?Math.abs(md1(y*2.5,1)-.5)<.14:Math.abs(Math.hypot(x,y)-.5)<.09;ball(cv([x*9,1.2+y*9.6,-1.9+z0+z*4.6]),1.5,hx||Math.hypot(x,y)>.93?7:6,17,0)}
  if(L.ruff||A=='ruff')for(let r=0;r<2;r++)for(let q=0;q<26;q++){const a=q/26*TAU+r*.1;ball(add(neck,[cos(a)*(4.4-r*.9+fat*.5),-.4+r*1.3,sin(a)*(3.9-r*.8+fat*.5)+.4]),1.9,q%2?6:7,19,0)}
  // ---- tails. They begin inside the hips and come out over any coat or skirt
  const zt=-1.6,tail=(len,f,m,o={})=>{const n=Math.ceil(len*2.4);for(let i=0;i<=n;i++){const t=i/n,w=sin(T-t*2.6)*3*t,sd=(o.side??6.5)*Math.sin(Math.min(1,t*1.5)*Math.PI/2);ball(add(pv([sd,.5+(o.up??-4)*t+(o.hook??6)*t*t,zt-Math.min(1,t*5)*2.6-len*.5*t]),[w+sw[0]*.7*t,sw[1]*.5*t,0]),f(t),m(t,i),14,0)}};
  ({fox(){tail(15,t=>1.1+3.1*Math.sin(Math.min(1,t*1.02)*Math.PI*.86+.1),t=>t>.74?15:14,{hook:12,up:-4,side:9})},lion(){tail(16,t=>t>.86?2.2:.95,t=>t>.84?15:14,{hook:13,up:-9,side:10})},
    monkey(){const n=50;for(let i=0;i<=n;i++){const t=i/n,a=Math.max(0,t-.55)*9;ball(add(pv([9*Math.sin(Math.min(1,t*1.8)*1.57)+(a?2.6*(1-cos(a)):0),-3*Math.sin(t*3)+14*Math.min(.55,t)+(a?2.6*sin(a):0),zt-Math.min(1,t*5)*2.8-3*t]),[1.8*t*sin(T-t*3),0,0]),1.05,t>.93?15:14,14)}},
    mouse(){tail(17,t=>.95-.3*t,()=>14,{hook:10,up:-11,side:11})},bear(){orb(pv,[0,0,-4.9],3.1,14,14)},rabbit(){orb(pv,[0,0,-5],3.3,14,14)},
    pig(){limb(pv([0,.5,zt]),pv([3,1.2,-4.4]),1,.9,14,14);for(let i=0;i<=40;i++){const t=i/40,a=t*11;ball(pv([3+5.5*t+1.7*sin(a)*Math.min(1,t*4),.6+1.7*cos(a),-4.4-1*t]),.9,14,14,cos(a)*.5)}},
    fish(){tail(14,t=>2.6-1.5*t,t=>t>.5&&t<.56?15:14,{up:-7,hook:4,side:9});const c=[9,-2.5,zt-9.6];for(let i=-5;i<=5;i++){const u=i/5,w=sin(T-2.6)*3+sw[0]*.7;limb(add(pv(c),[w,sw[1]*.5,0]),add(pv([9+4+3*Math.abs(u),-2.5+u*6,zt-10]),[w*1.35,sw[1]*.5,0]),1,.7,Math.abs(u)>.7?15:14,15)}},
    eel(){tail(18,t=>2.2-1.5*t,t=>14,{up:-10,hook:9,side:10});tail(18,t=>.8,t=>15,{up:-7.9,hook:9,side:10})},salamander(){tail(17,t=>2.4-1.8*t,(t,i)=>i%9<2?15:14,{up:-11,hook:8,side:10})},armadillo(){tail(13,t=>2-1.4*t,(t,i)=>i%6<2?15:14,{up:-7,hook:3,side:9})},
    bee(){for(let i=0;i<=24;i++){const t=i/24;ball(pv([1.5*t,.3-6.6*t,-2.8-4.4*t]),3.3*Math.sin(t*2.5+.55)+.3,i%8<3?15:14,14)}ball(pv([1.7,-7.4,-7.8]),.8,15,14)}}[L.tail]||(()=>{}))()}
// The head is Mya's own IIVE art. Eyes, brows and mouth are drawn on top so they can move.
const ramps={};
function tint(k,skin){ // her pinks -> the same steps of another colour
  return ramps[k]??=HEADS.pal.map(c=>{if(skin===SKIN.iive)return c;const R=SKIN.iive,l=c[1];let j=0;while(j<4&&l>R[j+1][1])j++;
    const t=Math.max(0,Math.min(1.25,(l-R[j][1])/(R[j+1][1]-R[j][1])));return skin[j].map((v,q)=>Math.min(255,Math.round(mix(v,skin[j+1][q],t))))})}
const DKc=-10,MDc=-11,TEETH=-12,TONGUE=-13,BROW=-14,DEEP=-15,GLS=-16,CHK=-17,EYE=-18,DOT=-19,MLN=-20,MLM=-21,SOFT1=6; // SOFT1: plain skin, shaded finely later
let nodY=0;
function face(g,n,who,P,a){ // g: 24 wide rows, n rows, a: how far she looks to screen right (-180..180)
  const f=a<0?-1:1,m=Math.abs(a);FINE.fill(0);if(m>104)return;const X=x=>f>0?x:23-x; // work as if she looks right, mirror if not
  const along=(p,q,r)=>m<45?mix(p,q,m/45):mix(q,r,(m-45)/45);
  const dark=i=>(g[i]>=0&&HEADS.pal[g[i]][1]<50)||g[i]<=-100,set=(x,y,c,edge)=>{x=X(x);y+=nodY;if(x<0||x>23||y<0||y>=n)return;const i=y*24+x;if(g[i]==-1||(!edge&&dark(i)))return;g[i]=c};
  const cen=along(23,31.5,37.5),sq=along(1,.8,.5),c0=Math.round(cen); // everything below is in fine pixels, two to a square
  const put=(x,y,w,t,k)=>{for(let j=0;j<t;j++)for(let i=0;i<w;i++){let X0=Math.round(x)+i,Y0=Math.round(y)+j+nodY*2;if(f<0)X0=47-X0;if(X0>=0&&X0<48&&Y0>=0&&Y0<40)FINE[Y0*48+X0]=k}};
  const eyes=[[along(14,22.5,34),f>0?0:P.wk,-1,along(1,1,.8),1],[along(32,36.5,41),f>0?P.wk:0,1,along(1,.6,.3),m<70]];
  for(const[ex,w,o,z,show]of eyes){if(!show)continue;const op=P.eo*(1-w),gx=Math.round(P.gx)*f,gy=-Math.round(P.gy);
    // cheeks: a step of color that hugs the eye, wider outside
    const cw=Math.max(2,Math.round(7*z)),cx=o<0?ex-4*z:ex-2*z;put(cx,26,cw+1,2,CHK);put(o<0?cx-1:cx+cw-Math.round(5*z)+1,28,Math.max(2,Math.round(5*z)),2,CHK);put(o<0?cx:cx+cw-Math.round(4*z)+1,30,Math.max(1,Math.round(3*z)),1,CH2);
    if(P.eh>.5||w>.5){put(ex-2,24,2,2,EYE);put(ex,22,2,2,EYE);put(ex+2,24,2,2,EYE)}else if(op<.35)put(ex-1,24,4,1,EYE);else{const t=op<.75?2:op<1.25?4:6;put(ex+gx,(op<.75?23:op<1.25?22:21)+gy,2,t,EYE)}
    if(P.dots){put(ex,28,2,2,DOT);if(P.dots>4){put(ex-3,30,2,2,DOT);put(ex+3,30,2,2,DOT)}else put(ex+o*3,30,2,2,DOT)}
    const y0=18-Math.round(P.br*1.6),t=P.bt*2.2,n=Math.max(2,Math.round(4*z));put(o<0?ex-3*z:ex+1,y0+Math.round(Math.max(-3,Math.min(3,t))),n,2,BRO);put(o<0?ex-3*z+n:ex+1-n,y0-Math.round(Math.max(-3,Math.min(3,t*.6))),n,2,BROW)}
  // nose
  if(m<80){const nx=along(23,31.5,38)-1.5;put(nx,27,4-(m>60),2,NO1);put(nx,29,4-(m>60),2,NO2)}
  // a small smile
  const calm=P.sm,o=P.mw<.16&&P.mo>.3,mx=along(23,30.5,36.5),hw=Math.max(2,Math.round((P.mw<.1?3:5.1+P.mw*3.2)*sq)),y=32;
  if(P.mo<.25){const up=calm>.2?(calm>.75?3:2):calm<-.2?-2:0,q=up?hw-1:hw,bend1=calm>.2&&calm<.75&&m<30?1:0;put(mx-q,y,q,2,MLN);put(mx,y+bend1,q,bend1?1:2,MLN);if(bend1)put(mx,y+1,q,1,MLN);if(up){put(mx-q-2,y-up,2,2,MLM);if(m<80)put(mx+q,y-up+(bend1?1:0),2,2,MLM)}}
  else if(o||P.mw<.16){const r=P.mo>.6?2:1;put(mx-r,y-2,r*2,3+r,DEEP)}
  else{const q=Math.round(hw*.8),t=P.mo>.7?4:3,teeth=P.sm>.2;put(mx-q,y-1,q*2,1,teeth?TEETH:DEEP);put(mx-q,y,q*2,t-2,DEEP);put(mx-q+1,y+t-2,q*2-2,1,P.mo>.5?TONGUE:DEEP);if(P.sm>.2){put(mx-q-1,y-2,1,2,MLM);put(mx+q,y-2,1,2,MLM)}}
}
const FINE=new Int8Array(48*40),CH2=-22,NO1=-23,NO2=-24,BRO=-25;
// small mouth: it opens inside the face, the jaw never moves
const openH=(P,a)=>P.bt<-.6&&P.sm<.4&&P.mo>.1?2:Math.min(2,Math.round(P.mo*1.75));
const hm=new Uint8Array(W*H);
// Her head at any angle. At her 8 drawn views the outline is hers, pixel for pixel; between two views each row of it slides from one to the other.
// Ears and nose travel round the head by themselves, so a turn has an in-between for every pixel of the way.
const LUM=k=>HEADS.pal[k][1]/2,ROWS=HEADS.v.map((o,v)=>Array.from({length:19},(_,y)=>{let a=0,b=23;const at=x=>o[y*24+x];
  if(v%4==0&&y>9&&y<15){a=y==14?4:3;b=23-a}else{while(at(a)==-1)a++;while(at(b)==-1)b--}return[a,b,LUM(at(a)),LUM(at(b))]}));
const EAR={0:[[0,10,0],[1,10,0],[-1,11,0],[0,11,75],[1,11,0],[-1,12,0],[0,12,62],[1,12,0],[-1,13,0],[0,13,48],[1,13,0],[0,14,0]],
  45:[[0,10,0],[-1,11,46],[0,11,75],[1,11,54],[-1,12,43],[0,12,61],[-1,13,44],[0,13,51],[0,14,0],[-1,14,54],[0,15,0],[1,15,48]],
  90:[[0,10,0],[0,11,0],[1,11,75],[2,11,54],[0,12,0],[1,12,62],[0,13,0],[1,13,54],[0,14,0]],
  135:[[0,10,0],[-1,11,0],[0,11,74],[1,11,70],[-1,12,0],[0,12,60],[1,12,60],[2,12,51],[-1,13,0],[0,13,51],[1,13,56],[2,13,44],[0,14,0],[1,14,58]]};EAR[180]=EAR[0];
const tone=v=>v<25?0:-100-Math.round(v);
function skull(yaw){const g=new Int16Array(24*19).fill(-1),A=Math.floor(yaw/45)%8,B=(A+1)%8,u=(yaw%45)/45,near=u<.5?A:B,c=cos(yaw*rad),s=sin(yaw*rad);
  const ear=(sd,front)=>{const z=-sd*s;if((z>-.12)!=front)return; // the ear on the far side is drawn first, and the head covers it
    const back=sd<0?yaw:360-yaw,q=((back%360)+360)%360,x=11.5+sd*(7.5+2*Math.abs(c)**4)*c,key=q<=180?[0,45,90,135,180].reduce((p,k)=>Math.abs(k-q)<Math.abs(p-q)?k:p):q>270?0:180;
    const X=sd<0?Math.round(x-.01):Math.round(23-x-.01);for(const[dx,y,v]of EAR[key]){const d=key==180?-dx:dx,xx=sd<0?X+d:23-X-d;if(xx<0||xx>23)continue;const i=y*24+xx;g[i]=tone(v)}};
  ear(-1,false);ear(1,false);
  for(let y=0;y<19;y++){const a=ROWS[A][y],b=ROWS[B][y],L=Math.round(mix(a[0],b[0],u)),R=Math.round(mix(a[1],b[1],u)),o=HEADS.v[near];
    for(let x=L;x<=R;x++){let k=SOFT1;if(x==L)k=tone(mix(a[2],b[2],u));else if(x==R)k=tone(mix(a[3],b[3],u));else if(y<3||y>14){const q=o[y*24+x];if(q!=-1&&LUM(q)<25)k=0}g[y*24+x]=k}}
  ear(-1,true);ear(1,true);
  return g}
const P0nod=()=>nodY;
// the skin itself, as fine as we like: x,y in head squares. Light from the upper right, a darker lower face, and cheeks that shift in hue
function skinLum(x,y,ya){const dx=(x-12)/8.6,dy=(y-9.3)/9.6,z=Math.sqrt(Math.max(0,1-dx*dx-dy*dy)),l=dx*.42-dy*.68+z*.6,ss=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},fr=ss(-.5,.4,cos(ya*rad)),fx=8*sin(ya*rad);
  return 75+19*ss(.66,1.0,l)-5*ss(.28,-.35,l)-12*ss(10.6,13.4,y+.07*(x-11.5-fx)**2*.3)*mix(.35,1,fr)-9*ss(14,17.5,y)*mix(1.2,.5,fr)}
// the same cheek colour the DIITOs in the app get: the skin with its green and blue turned down, then a little rose
const cheekOf=s=>hueL(s,HUE);
const skinAt=(S,l)=>{const R=SKIN.iive,G=l*2;let j=0;while(j<4&&G>R[j+1][1])j++;return mix3(S[j],S[j+1],Math.max(0,Math.min(1.15,(G-R[j][1])/(R[j+1][1]-R[j][1]))))};
function cheekAmt(x,y,ya){const m=Math.abs(ya);if(m>118)return 0;if(ya<0)x=24-x;y-=nodY;const al=(p,q,r)=>m<45?mix(p,q,m/45):mix(q,r,Math.min(1.3,(m-45)/45));let a=0;
  for(const[cx,rx,on]of[[al(6.3,10.6,16.6),al(3,3.1,2.7),1],[al(17.7,19.6,21.5),al(3,2,.9),m<70]])if(on){const d=Math.hypot((x-cx)/rx,(y-14)/2);a=Math.max(a,d<.7?1:d<1.06?.5:0)}return a}
function drawHead(buf,who,L,c,yaw,P){hm.fill(0);
  yaw=((yaw%360)+360)%360;const view=Math.round(yaw/45)%8,tilt=P.htilt,sq=P.hsq;let d=yaw-view*45;if(d>180)d-=360;if(d< -180)d+=360;
  const [nx,ny,nz]=V(c),hz=nz+6.5,J=0,n=19,ya=yaw>180?yaw-360:yaw;
  const g=skull(yaw);nodY=Math.max(-1,Math.min(1,Math.round(P.hnod/6)));
  face(g,n,who,P,yaw>180?yaw-360:yaw);
  const hp=draw.head={tn:0};const hN=Math.round(n*sq),tn=Math.tan(tilt*rad),wN=1/Math.sqrt(sq),X=Math.round(nx-12),Y=Math.round(ny)+(J>1?J-1:J>0?1:0),T=new Int16Array(40*40).fill(-1);
  for(let yy=-3;yy<hN+3;yy++)for(let xx=-7;xx<31;xx++){const vy=yy+Math.round((xx-11.5)*tn*.8),vx=xx-Math.round((vy-2)*tn);if(vy<0||vy>=hN)continue; // yy counts up from the chin
    const r=hN-1-vy,sy=r<5?r:r>=hN-12?r+n-hN:Math.min(6,r), // squash and stretch happen in the forehead, so the round top is never cut
      sx=Math.round((vx-11.5)/wN+11.5);if(sx<0||sx>23)continue;const k=g[sy*24+sx];if(k!=-1)T[(yy+5)*40+xx+8]=k}
  Object.assign(hp,{tn,sq,n,X,Y,ya,hN});
  // a tilted head gets its outline closed again, and loose single pixels dropped
  const fa=yaw>180?yaw-360:yaw,lit=i=>{const x=i%40-8,y=hN-1-((i/40|0)-5);return Math.abs(fa)>20&&Math.abs(fa)<112&&y>8&&y<16&&(fa>0?x>13:x<10)};
  const q4=i=>(T[i-1]==-1)+(T[i+1]==-1)+(T[i-40]==-1)+(T[i+40]==-1);
  if(Math.abs(tilt)>1.5||sq!=1){for(let i=40;i<1560;i++)if(T[i]!=-1&&q4(i)>2)T[i]=-1;const U=T.slice();for(let i=40;i<1560;i++)if((T[i]==SOFT1||T[i]<-122)&&q4(i)&&!lit(i))U[i]=i/40>9?DKc:MDc;T.set(U)}
  const X0={[DKc]:L.skin[0],[MDc]:L.skin[1],[MLN]:L.ink[0],[MLM]:L.ink[1],[TEETH]:[255,251,247],[TONGUE]:[240,104,122],[BROW]:L.brow||mix3(L.skin[2],L.skin[3],.9).map(Math.round),[DEEP]:L.skin[0].map(v=>v*.7|0),[GLS]:[22,18,30],[EYE]:L.eye||L.skin[0],[DOT]:L.dot||L.skin[0]};
  const S=L.skin,un=S[4],ik=L.ink[0],low=mix3(S[2],S[3],.5);hp.fc={[BROW]:L.brow||mix3(un,ik,.85),[BRO]:mix3(un,L.brow||ik,.5),[EYE]:X0[EYE],[DOT]:X0[DOT],[NO1]:mix3(un,ik,.3),[NO2]:mix3(un,ik,.52),[MLN]:mix3(low,ik,.72),[MLM]:mix3(un,ik,.6),[DEEP]:X0[DEEP],[TEETH]:X0[TEETH],[TONGUE]:X0[TONGUE]};hp.SX=Math.sqrt(sq);
  for(let yy=-4;yy<34;yy++)for(let xx=-7;xx<31;xx++){const k=T[(yy+5)*40+xx+8];if(k==-1)continue;const px=X+xx,py=Y-1-yy;if(px<0||py<0||px>=W||py>=H)continue;const i=py*W+px;if(zb[i]>hz)continue;hm[i]=1;kd[i]=k==SOFT1?2:0;
    const C=k<=-100?skinAt(L.skin,-100-k):k<-1?X0[k]:k==SOFT1?skinAt(L.skin,75):L.skin[0];buf[i*4]=C[0];buf[i*4+1]=C[1];buf[i*4+2]=C[2];buf[i*4+3]=255}}
// how far each hair style stands out over the head, so ears and headbands know how high to sit
const HB={buzz:0,flat:4,pixie:1,under:1.5,slick:1,pomp:4,spikes:3.5,crest:1,frohawk:2,mullet:1,bowl:1.6,bangs:1,one:.5,curtain:1,sharp:1,flip:1.2,shag:1.4,waves:1,sleek:1,ringlets:1,curls:1,bigcurls:4.4,cloud:5,highpuff:.6,puffs2:.6,twists:3,locs:1.6,longlocs:1,thicklocs:1.8,locbun:1,boxbraids:1,dutch:1,jumbo:.8,mop:2,quiff:3.6,cornrows:.3,braids:.8,longbraid:.8,sidebraid:.8,crown:1.8,hightail:.7,sidepony:.9,twins:.9,pigtails:.9,knot:.7,messybun:.7,orbs:.9,mane:3,fcurl:1,hive:1,loops:.9,bubble:.7,swept:4,bob:1},BARE=['buzz','under','crest','frohawk','cornrows','slick','fcurl','one','highpuff','puffs2','hightail','knot','bubble','messybun','braids','dutch','jumbo','quiff'];
// hats that hide the hair above this height
const HATCUT={Beanie:13.2,Cap:13.6,BackCap:13.6,Fedora:13.8,SunHat:13.6,Durag:13,HeadWrap:13.2,Bucket:13.6,Beret:15.4,Cowboy:13.8,TopHat:13.8,Wizard:13.6,Astro:22};
// Hair made of strands. Every strand hangs from the skull, swings behind the head and carries a slow wave down to its tip.
const W2=W*2,H2=H*2,hz2=new Float32Array(W2*H2),hl2=new Float32Array(W2*H2),hid=new Int16Array(W2*H2),hcls=new Uint8Array(W2*H2),hcol=new Array(W2*H2),hmask=new Uint8Array(W*H),hm0=new Uint8Array(W*H);
const rnd=n=>{const v=sin(n*127.1+31.7)*43758.5453;return v-Math.floor(v)};
const skl=(az,el,th=0)=>[sin(az)*cos(el)*(8.5+th),9.4+sin(el)*(9+th),cos(az)*cos(el)*(8.4+th)-.2];
const hairline=(az,f)=>{const k=[[0,f],[.85,f-.4],[1.25,f-2.6],[1.5,8.6],[1.9,8.2],[2.3,3.6],[3.2,1.4]];az=Math.abs(az);let i=0;while(i<k.length-2&&az>k[i+1][0])i++;return mix(k[i][1],k[i+1][1],Math.max(0,Math.min(1,(az-k[i][0])/(k[i+1][0]-k[i][0]))))};
function drawHair(buf,L,c,yaw,P){
  const[nx,ny,nz]=V(c),X=Math.round(nx-12)+12,Y=Math.round(ny),sq=P.hsq,wd=1/Math.sqrt(sq),sw=P.sway||[0,0],T=P.T||0;hz2.fill(-1e9);hid.fill(-1);hcls.fill(0);let id=0,G=0;const GP=L.GP,hat=L.hat,mask=L.mask,ears=L.ears,CL=HATCUT[hat]??99,big=L.hair?HB[L.hair]??1:0,EU=ears?Math.max(big,CL<99?2.6:0):0;let HX=0;
  const S=(v,w=0,ph=0)=>{const p=turn([v[0]*wd,v[1]*sq,v[2]*wd],yaw,P.htilt,0),f=Math.max(0,w);return[X+p[0]+sw[0]*w+1.55*f*sin(T-f*2.6+ph),Y-p[1]+sw[1]*w*.8+.7*f*sin(T-f*2+ph*1.7),nz+p[2]+.6*f*sin(T-f*2+ph)]};
  const shine=(x,y,n)=>{const d=y-6.4+.045*(x-1.5)**2+.9*(n%3-1)*.6;return d>-1.1&&d<1.1&&x>-7.5&&x<8.5?1:0}; // one clean band of light round the top of the head
  const B=(v,r,b=0,w=0,ph=0,n=0)=>{if(G==0&&v[1]-r*.5>CL)return;let[cx,cy,cz]=S(v,w,ph);const bx=cx-X,by=Y-10-cy,l0=(bx*LT[0]+by*LT[1])/Math.hypot(bx,by,9)*1.5;cx*=2;cy*=2;const R=Math.max(r,.55)*2;
    for(let y=Math.max(0,Math.ceil(cy-R-.5));y<=Math.min(H2-1,cy+R-.5);y++)for(let x=Math.max(0,Math.ceil(cx-R-.5));x<=Math.min(W2-1,cx+R-.5);x++){const dx=x+.5-cx,dy=y+.5-cy,q=R*R-dx*dx-dy*dy;if(q<0)continue;const dz=Math.sqrt(q),z=cz+dz/2,i=y*W2+x;if(z<=hz2[i])continue;hz2[i]=z;hid[i]=n;hcls[i]=G;
      hl2[i]=G&&G!=11?2.9+2.1*((dx*LT[0]-dy*LT[1]+dz*LT[2])/R-.5)+b:b>=10?b:2.45+.8*l0+.95*((dx*LT[0]-dy*LT[1]+dz*LT[2])/R-.55)+b*.72+(G==0?1.25*shine(bx,by,n):0)}};
  const cap=(th,f,r=1.4)=>{id++;for(let e=-7;e<=12;e++)for(let a=0;a<56;a++){const az=(a/56-.5)*TAU,el=e/12*Math.PI/2,p=skl(az,el,th-r);if(p[1]-r*.6<hairline(az,f))continue;B(p,r,a%3==0&&e<10?-.5:0,0,0,a%7)}};
  // gl: where the shine sits along the strand
  const lock=(pts,r0,r1,o={})=>{const n=pts.length-1,me=++id+20,ph=o.ph??rnd(me)*2.2,w0=o.w0??0,w1=o.w1??1,b=(o.b??0)+(rnd(me+7)-.5)*.22,gl=o.gl??.3;let S0=0,LP=null;
    for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],p=pts[i],q=pts[i+1],d=pts[Math.min(n,i+2)],m=Math.ceil(Math.hypot(...sub(q,p))/.45)+1;
      for(let j=0;j<=m;j++){const u=j/m,t=(i+u)/n,u2=u*u,u3=u2*u,v=[0,1,2].map(k=>.5*(2*p[k]+(q[k]-a[k])*u+(2*a[k]-5*p[k]+4*q[k]-d[k])*u2+(3*p[k]-a[k]-3*q[k]+d[k])*u3));
        const prof=o.fat?Math.sin(Math.min(1,t*1.15+.12)*Math.PI*.9)*.55+.5:1;let rr=mix(r0,r1,t**1.4)*prof,bb=b+.35*Math.exp(-(((t-gl)/.14)**2))-.45*t;const wt=mix(w0,w1,t**1.5);if(LP)S0+=Math.hypot(...sub(v,LP));
        if(o.tex=='loc'){const q=sin(S0*2.3+me);rr*=1+.05*q;bb+=.26*q+(rnd(Math.floor(S0*1.4)+me*9)-.5)*.45;B(v,rr,bb,wt,ph,me)}
        else if(o.tex=='braid'){if(o.bead&&t>.9){B(v,rr*1.15,11,wt,ph,me)}else{const gap=r0*1.15,k=Math.floor(S0/gap),sd=k%2?1:-1,f=S0/gap%1;if(LP){const d1=norm(sub(v,LP)),sx=norm([d1[1],-d1[0],0.001]);B(add(add(v,sx,sd*rr*(.62-.5*f)),[0,0,.25*sd]),rr*.82,bb+(o.bead!=null?.5-.8*f:.55-.9*f),wt,ph,o.bead!=null?me:me*40+k%2)}}}
        else B(v,rr,bb,wt,ph,me);LP=v}}};
  // down from the parting, over the skull at az, then free for len, curling as it goes
  const fall=(az,len,o={})=>{const pa=o.part??0,th=o.th??1.1,Ph=rnd(az*9+3)*6,wv0=o.wave??1.2,fr=o.freq??1.1,pts=[];pts.push([pa*.9,18.2+th*.35,cos(az)*1.6]);for(const el of[1.05,.62,.2])pts.push(skl(az*(el>1?.8:1),el,th));
    const q=skl(az,0,th),k=Math.max(3,Math.round(len/4)),tx=cos(az),tz=-sin(az);for(let i=1;i<=k;i++){const t=i/k,w=wv0*t**.7*sin(t*len*fr*.28+Ph),out=1+(o.out??.1)*Math.sin(Math.min(1,t*1.2)*2)+(o.flip??0)*t*t;pts.push([q[0]*out+tx*w,9.4-len*t+(o.flip?2.4*t*t:0),q[2]*out*(1-.15*t)+tz*w-(q[2]<0?.8*t:0)])}
    lock(pts,o.r??1.75,o.r1??.65,{w0:0,w1:(o.w??1.3)*Math.min(1.3,len/15),gl:o.gl??.28,...o})};
  const fringe=(a0,a1,n,o={})=>{for(let i=0;i<n;i++){const u=i/(n-1),a=mix(a0,a1,u);lock([skl(o.from??0,1.3,1),skl(mix(o.from??0,a,.55),.95,1.6),skl(a,.6,1.9),skl(a+(o.dx??0),(o.low??.3)+(o.arc??0)*Math.abs(u-.5),1.7)],1.55,.65,{w1:o.w??.3,gl:.45,b:i%2?-.2:.1})}};
  const tail=(a,dir,len,o={})=>{for(let i=0;i<(o.n??9);i++){const q=i/(o.n??9)*TAU,e=o.sp??1.9,w=(o.wave??1.6);lock([a,add(a,[dir[0]*2+cos(q)*.7,dir[1]*2+1,dir[2]*2+sin(q)*.7]),...[.2,.45,.7,1].map((t,j)=>add(a,[dir[0]*(3+3*t)+cos(q)*e*(1-.55*t)+w*sin(t*5+i*.4)*t,dir[1]*3-len*t+1.5,dir[2]*(3+2*t)+sin(q)*e*(1-.5*t)]))],1.7,.6,{w0:.1,w1:o.w??2.1,gl:.3+.05*(i%3),ph:i*.22})}};
  const ring=(c0,r,m=.9)=>{for(let q=0;q<14;q++)B(add(c0,[cos(q/14*TAU)*r,sin(q/14*TAU)*r*.5,sin(q/14*TAU)*r]),m,11,.05,0,1)};
  const STY={
  waves(){cap(1,13);for(let i=0;i<26;i++){const az=1.22+i/25*(TAU-2.44);fall(az,18+rnd(i)*5-(Math.abs(az-Math.PI)>1.6?4:0),{wave:1.7,out:.24,part:-1.6,r:1.9,w:1.5})}fringe(-1.1,-.45,4,{from:-.25,low:.25,dx:-.25});fringe(.1,1.15,6,{from:-.25,low:.36,dx:.3})},
  hightail(){cap(.9,13.6);for(let i=0;i<14;i++){const a=(i/13-.5)*TAU*.86;lock([skl(a,.1+.25*(Math.abs(a)<1.2),.9),skl(a*.95,.65,1.3),[sin(a)*3.4,18.6,-3+cos(a)*2.4],[0,20.4,-4.2]],1.35,1.1,{w1:0,gl:.4})}ring([0,20.6,-4.6],2,1);tail([0,21,-5],[.2,1.5,-1.1],23,{n:12,sp:2.7,wave:2.2,w:2.5});
    for(const s of[-1,1])lock([skl(s*.55,.75,1.2),skl(s*.95,.3,1.7),[s*9.5,5.5,5.2],[s*9,0,5]],1.1,.5,{w1:.9})},
  twins(){cap(1,13.4);for(const s of[-1,1]){const o=[s*8.4,15.6,-2.4];for(let i=0;i<6;i++)lock([skl(s*.12,1.2-i*.02,1),skl(s*(.5+i*.42),.85,1.4),o],1.4,1.1,{w1:0});ring(o,1.9,.9);tail(o,[s*1.25,.7,-.2],22,{n:9,sp:2.2,wave:1.8,w:2.2})}fringe(-.95,.95,9,{low:.2,arc:-.12})},
  cloud(){for(let i=0;i<300;i++){const y=1-i/299*2,a=i*2.39996,q=Math.sqrt(1-y*y),R=12+rnd(i)*1.3,p=[sin(a)*q*R,12+y*R*.95,cos(a)*q*R*.97-1.4];if(p[2]>1&&p[1]<14.5)continue;if(p[1]<2.4)continue;if(p[2]>-1&&p[1]<8.6)continue;B(p,1.9+rnd(i+9)*.6,(rnd(i+50)-.5)*1.3,.25+.35*Math.max(0,y+.3),p[0]*.16+p[1]*.1,i)}cap(1.4,13.2)},
  bob(){cap(1.1,13);for(let i=0;i<24;i++){const az=1.0+i/23*(TAU-2);fall(az,9.5,{wave:.5,out:.3,r:1.9,r1:1.15,w:1.15,flip:-.16,part:1.2,gl:.38})}fringe(-1.15,.1,7,{from:.2,low:.28,dx:-.3});fringe(.45,1.15,4,{from:.2,low:.22,dx:.25})},
  shag(){cap(1.5,12.9);for(let r=0;r<3;r++)for(let i=0;i<13;i++){const az=.95+(i+r*.33)/13*(TAU-1.9);fall(az,[2.5,7,12.5][r]+rnd(i+r*20)*2.5,{wave:.8,out:.22,flip:.28,th:[2.2,1.6,1][r],r:1.9,r1:.5,w:1.25,part:.6})}fringe(-1,1,8,{from:.1,low:.2,dx:.22})},
  // dreads: thick ropes with a grain of their own
  locs(){cap(1.3,13.4);for(let i=0;i<16;i++){const az=1.1+i/15*(TAU-2.2);fall(az,7+(i*5%4)*1.3,{tex:'loc',wave:.4,out:.26,r:1.75,r1:1.5,w:.9,b:i%2?-.3:.15,ph:i*.3})}for(let i=0;i<9;i++){const a=-1.15+i/8*2.3;lock([skl(a*.3,1.35,1),skl(a*.75,1,2.5),skl(a,.55,2.6),skl(a*1.08,.28+.05*(i%3),2.3)],1.65,1.4,{tex:'loc',w1:.35,b:i%2?-.25:.15})}},
  thicklocs(){cap(1.4,13.6);for(let i=0;i<14;i++){const az=1.12+i/13*(TAU-2.24);fall(az,18+(i*5%4)*1.8,{tex:'loc',wave:.6,out:.24,r:2.15,r1:1.85,w:1.5,b:i%2?-.5:.3,ph:i*.3,gl:.5})}for(let i=0;i<7;i++)fall(Math.PI+(i-3)*.28,13,{th:.3,wave:0,out:.08,r:1.9,r1:1.6,w:1.1,b:-.9,ph:i*.3});for(const s of[-1,1])for(let i=0;i<3;i++)lock([[s*.4,19,2-i],skl(s*(.45+i*.2),.95,2.4),skl(s*(.95+i*.14),.3,2.8),skl(s*(1.1+i*.12),-.35,3)],2,1.75,{tex:'loc',w1:.45,b:i%2?-.3:.2})},
  locbun(){STY.longlocs(1);for(let i=0;i<12;i++){const a=i/12*TAU;lock([skl(a,.7,1.4),[sin(a)*3.4,19.4,cos(a)*3.2-1],[sin(a+.8)*3.3,22+rnd(i)*2,cos(a+.8)*3.3-1],[sin(a+2)*2.4,24.4,cos(a+2)*2.4-1],[sin(a+3)*1.5,21.8,cos(a+3)*1.5-1]],1.7,1.4,{tex:'loc',w0:0,w1:.15,b:i%2?-.3:.2})}},
  boxbraids(){cap(1.1,13.5);for(let i=0;i<22;i++){const az=1.14+i/21*(TAU-2.28);fall(az,20+(i*5%4)*1.2,{tex:'braid',bead:i%4==1,wave:.25,out:.2,r:1.4,r1:1.15,w:1.5,b:i%2?-.5:.25,ph:i*.2})}for(const s of[-1,1])for(let i=0;i<4;i++)lock([[s*.3,18.9,2.4-i*.8],skl(s*(.45+i*.16),.85,1.9),skl(s*(.95+i*.1),.25,2.2),skl(s*(1.1+i*.1),-.2,2.3)],1.3,1.15,{tex:'braid',w1:.3})},
  dutch(){cap(.8,13.7);for(const s of[-1,1]){lock([skl(s*.3,.62,1),skl(s*.55,.95,1.9),skl(s*1.2,1,2.1),skl(s*2,.6,2.1),skl(s*2.45,.05,1.9),[s*6.4,3,-6],[s*7,-5,-4.6],[s*7.4,-13,-2.6]],1.75,1.3,{tex:'braid',w1:1.5,ph:s});ring([s*7.4,-13.4,-2.6],1.1,.8);for(let i=0;i<7;i++){const a=s*(.2+i*.36);lock([skl(s*.05,1.2-i*.03,.9),skl(a*.7,.9,1.1),skl(a,.35-.05*i,1)],1.15,1,{w1:0,b:i%2?-.4:.1})}}},
  jumbo(){cap(.9,13.6);for(let i=0;i<16;i++){const a=(i/15-.5)*TAU*.88;lock([skl(a,.12+.22*(Math.abs(a)<1.2),.9),skl(a*.95,.7,1.2),[sin(a)*3.2,18.8,-2.6+cos(a)*2.2],[0,20.6,-4]],1.3,1.1,{w1:0,b:i%2?-.35:.1})}ring([0,21,-4.4],2.3,1.1);lock([[0,21.4,-4.8],[1.4,23.4,-8],[4,18,-10.4],[6.4,8,-10],[7.6,-3,-8],[8,-10,-6.6]],2.6,1.7,{tex:'braid',w1:2.1});ring([8,-10.4,-6.6],1.5,.9)},
  // the two on MOZOW's pictures: a heavy wavy fringe for O, and waves swept up with one curl on the forehead for II
  mop(){cap(1.9,13);for(let i=0;i<22;i++){const az=1.0+i/21*(TAU-2),bk=Math.abs(az-Math.PI)<1.3;fall(az,bk?4+rnd(i)*1.5:1.2+rnd(i)*1.6,{wave:.7,freq:2,out:.03,th:2.3,r:2.1,r1:.9,w:.35,flip:-.16,b:i%2?-.3:.2})}for(let r=0;r<2;r++)for(let i=0;i<13;i++){const u=i/12-.5,a=u*2.5+r*.1,sd=i%2?1:-1;lock([[u*2,19.8-r*.5,.6],skl(a*.5,1.02,2.9-r*.5),skl(a*.85+.06*sd,.68,3-r*.6),skl(a+.1*sd,.36,2.5-r*.5),skl(a-.05*sd,(r?.02:.14)+.07*(i%3),2-r*.4)],1.8,.7,{w1:.35,gl:.42,b:r?-.25:.15*sd,ph:i*.5})}},
  quiff(){cap(1.2,13.7);for(let i=0;i<20;i++){const az=1.2+i/19*(TAU-2.4);fall(az,Math.abs(az-Math.PI)<1.2?3:1.6,{wave:.3,out:.14,r:1.6,r1:.8,w:.25,b:-.2})}for(let r=0;r<3;r++)for(let i=0;i<8;i++){const u=i/7-.5,a=u*2.1-.06,k=rnd(i+r*9);lock([skl(a,[.5,.85,1.25][r],1),[sin(a)*(9.4-r)-.8,18.2+r*1.3+1.2*k-3*u*u*3,[8.6,4.5,0][r]],[sin(a)*(9-r)+1.2,21.6+r*.7+1.6*k-3*u*u*4,[6.2,2.4,-2][r]],[sin(a)*8.4+3.4,20.6+r*.5+k-3*u*u*3,[4.4,.6,-3.6][r]],[sin(a)*8+4.4,17.8+k-3*u*u*2,[4.8,1,-4.4][r]]],2.05,.75,{w1:.4,gl:.4,b:i%2?-.3:.2,ph:i*.4+r})}
    lock([[-4.6,16.4,7.6],[-6.2,14.2,8.8],[-5.9,11.4,9.4],[-3.9,9.9,9.9],[-1.8,10.5,10],[-1.5,12.2,9.8],[-2.7,12.6,9.7]],1.3,.62,{w1:.25,b:.5,gl:.6});lock([[6,18.6,1],[8.6,20,1],[11.4,18.6,.6],[13,18.4,.4]],.9,.5,{w1:.7});lock([[5.4,16.8,7],[7.4,14.8,7.4],[8.2,12.4,6.4]],1.3,.6,{w1:.3})},
  braids(){cap(1,13.6);for(const s of[-1,1]){const ph=s;for(let i=0;i<20;i++){const t=i/19,sd=i%2?1:-1;B([s*(8.7+1.4*sin(t*2.4))+sd*.75,6.5-t*21,1.6+1.6*t+.4*sd],i==19?1.6:2-.45*t,sd*.35,1.7*t**1.4,ph,i+40)}ring([s*9.6,-13.4,3.2],1.3,.8);for(let i=0;i<4;i++)lock([skl(s*.1,1.25,1),skl(s*(.6+i*.35),.8,1.3),[s*8.9,8,2]],1.4,1.2,{w1:0})}fringe(-1,1,8,{low:.24,arc:-.1})},
  swept(){cap(1.2,13.2);for(let i=0;i<24;i++){const a=-.95+(i%8)/7*1.9,r=i/8|0;lock([skl(a,[.55,.95,1.35][r],1),skl(a*.9+.18,[.95,1.3,1.5][r],3.4),[sin(a)*7+3.2,[20.5,23,23.6][r]+1.4*cos(a*2),[6.5,2.5,-2][r]],[sin(a)*8+6.8,[20,22.5,22.5][r],[4.5,.5,-4][r]]],2.15,.5,{w1:1.25,ph:a*.9+r*.4,gl:.5})}for(let i=0;i<14;i++){const az=1.5+i/13*(TAU-3);fall(az,1.5,{wave:.2,r:1.6,r1:.8,w:.4})}},
  curls(){cap(1.3,13);for(let i=0;i<26;i++){const az=.95+(i*7%26)/25*(TAU-1.9),L0=5+rnd(i)*8,q=skl(az,.35,1.5),n=26;id++;for(let j=0;j<=n;j++){const t=j/n,a=t*L0*1.25+i,w=Math.min(1,t*3)*1.25;B([q[0]*(1+.16*t)+cos(a)*w,q[1]-t*(L0+2),q[2]+sin(a)*w],1.35-.35*t,.55*cos(a)-.1,1.25*t,i*.5,i*3+(j>>2)+90)}}
    for(let i=0;i<10;i++){const a=-.95+i/9*1.9,q=skl(a,.75,2.2);for(let j=0;j<=14;j++){const t=j/14,g=t*7+i*2;B([q[0]*(1+.1*t)+cos(g)*1.1,q[1]-t*(3.4-Math.abs(a)),q[2]+t*1.6+sin(g)*.8],1.25,.5*cos(g),.5*t,i*.4,i*4+(j>>2)+300)}}},
  knot(){cap(.9,13.7);for(let i=0;i<16;i++){const a=(i/15-.5)*TAU*.9;lock([skl(a,.12+.2*(Math.abs(a)<1.2),.9),skl(a,.7,1.2),[sin(a)*3,18.8,cos(a)*2.4-1],[0,20.5,-1]],1.3,1,{w1:0,gl:.42})}for(let i=0;i<60;i++){const y=1-i/59*2,a=i*2.4,q=Math.sqrt(1-y*y);B([sin(a)*q*3,23.2+y*2.5,-1+cos(a)*q*3],1.5,.6*sin(a*3+y*4),.5,0,i)}ring([0,20.6,-1],2,.8);for(const s of[-1,1])for(let i=0;i<2;i++)lock([skl(s*.5,.85,1.1),skl(s*(.8+i*.25),.35,1.6),[s*(8.6+i),3-i*3,5-i*2]],1,.45,{w1:1.1})}
  // ---- space-age hair: smooth shapes, sharp cuts, round volumes
  ,sharp(){cap(1.3,13);for(let i=0;i<30;i++){const az=1.0+i/29*(TAU-2);fall(az,7.4-3.4*Math.max(0,Math.abs(az-Math.PI)/2.1-.0)*-1-3.4,{wave:0,out:.2,r:1.9,r1:1.7,w:.7,flip:-.05,gl:.42})}fringe(-1.15,1.15,13,{low:.2,w:.1})},
  flip(){cap(1.5,13.2);for(let i=0;i<24;i++){const az=1.1+i/23*(TAU-2.2);fall(az,8.5,{wave:.15,out:.25,r:2,r1:1.1,w:.9,flip:.62,th:1.9,part:-1,gl:.4})}fringe(-1.1,1,8,{from:-.5,low:.34,dx:.3})},
  hive(){cap(1.1,13.5);for(let j=0;j<16;j++){const t=j/15,r=(8.3-5*t*t)*.72;id++;for(let q=0;q<30;q++){const a=q/30*TAU;B([cos(a)*r,15.5+t*12,sin(a)*r-1-1.5*t],2.3-.5*t,.45*sin(t*22+a*2)+(t>.35&&t<.5?.5:0),.1+.35*t,0,id+(Math.floor(t*22/6.28+a*2/6.28)))}}fringe(-1,1,7,{from:.5,low:.4,dx:-.3});for(const s of[-1,1])lock([skl(s*1.25,.5,1.2),skl(s*1.35,.05,1.6),[s*10.4,2.4,.8],[s*10.6,-1.4,-.2]],1.2,.6,{w1:.9})},
  orbs(){cap(1,13.5);for(const s of[-1,1]){const o=[s*8.2,18.6,-1.2];for(let i=0;i<90;i++){const y=1-i/89*2,a=i*2.4,q=Math.sqrt(1-y*y);B([o[0]+sin(a)*q*2.7,o[1]+y*2.7,o[2]+cos(a)*q*2.7],1.9,.9*Math.exp(-((y-.45)**2)*9)-.15,.25,0,id+900+s)}G=2;for(let q=0;q<16;q++)B([s*6.5+cos(q/16*TAU)*1.6*.8,16.2+cos(q/16*TAU)*-s*1.2*s,-1+sin(q/16*TAU)*2],.8,0,.1);G=0}fringe(-1.05,1.05,12,{low:.2,w:.1})},
  loops(){cap(1,13.5);for(const s of[-1,1]){id++;for(let q=0;q<60;q++){const a=q/60*TAU;B([s*(10.2+.9*cos(a)),8.6+4.6*sin(a),-.6+3.7*cos(a)],1.75,.5*sin(a*3),.5-.35*sin(a),s,id)}}fringe(-1.05,.2,6,{from:.25,low:.26,dx:-.2});fringe(.4,1.05,4,{from:.25,low:.3,dx:.2})},
  bubble(){cap(.9,13.7);for(let i=0;i<14;i++){const a=(i/13-.5)*TAU*.86;lock([skl(a,.1+.25*(Math.abs(a)<1.2),.9),skl(a*.95,.7,1.2),[sin(a)*3,19,-3],[0,20.4,-4.2]],1.35,1.1,{w1:0,gl:.42})}for(let j=0;j<5;j++){const t=j/4,c=[1.5+5.5*Math.min(1,t*1.6),21.5-18*t,-6.5-2*t],r=3.1-.9*t,w=.3+2*t;G=2;for(let q=0;q<12;q++)B([c[0]+cos(q/12*TAU)*1.4,c[1]+r+.1,c[2]+sin(q/12*TAU)*1.4],.75,0,w,0,800+j);G=0;for(let i=0;i<46;i++){const y=1-i/45*2,a=i*2.4,q=Math.sqrt(1-y*y);B([c[0]+sin(a)*q*r*.55,c[1]+y*r*.55,c[2]+cos(a)*q*r*.55],r*.62,.5*Math.exp(-((y-.4)**2)*9),w,0,700+j)}}},
  pomp(){cap(1,13.4);for(let i=0;i<13;i++){const u=i/12-.5,a=u*1.9;lock([skl(a,.42,.9),[sin(a)*8.6,16.5,10.2-3*Math.abs(u)],[sin(a)*8,22.4-3*u*u*4,8.4-3*Math.abs(u)],[sin(a)*6.8,22.6-3*u*u*4,2.6],[sin(a)*5,18.6,-4]],2.5,1.7,{w1:.35,gl:.42,ph:a*.4})}for(let i=0;i<16;i++){const az=1.45+i/15*(TAU-2.9);fall(az,1.2,{wave:0,r:1.5,r1:1,w:.25})}},
  crest(){cap(.75,13.9,1);for(let i=0;i<22;i++){const e=.55+i/21*2.9,d=[0,sin(e),cos(e)],p=[0,9.4+d[1]*9,d[2]*8.6];for(const x of[-1.1,0,1.1])lock([[x,p[1],p[2]],[x*.9,p[1]+d[1]*4,p[2]+d[2]*4-.8],[x*.5,p[1]+d[1]*(8-Math.abs(e-1.5)*1.2),p[2]+d[2]*7-2.6]],1.75,.95,{w1:.8,ph:e*.7,gl:.6,b:.15*(i%2)})}},
  puffs2(){cap(.8,13.8);for(const s of[-1,1]){const o=[s*8.6,18.8,-1.6];for(let i=0;i<130;i++){const y=1-i/129*2,a=i*2.4,q=Math.sqrt(1-y*y),R=4.5+rnd(i)*.7;B([o[0]+sin(a)*q*R,o[1]+y*R,o[2]+cos(a)*q*R],1.55,(rnd(i+50)-.5)*1.1,.4,s,i+400)}}for(let i=-4;i<=4;i++)lock([skl(i*.2,.5,1),skl(i*.16,1,1.1),skl(i*.1,1.45,1)],1.2,1.1,{w1:0,b:i%2?-.35:.1})},
  sleek(){cap(1,13.4);for(let i=0;i<30;i++){const az=1.14+i/29*(TAU-2.28);fall(az,21,{wave:.12,out:.2,part:0,r:1.75,r1:1.3,w:1.5,gl:.24,ph:az*.35})}fringe(-1.1,1.1,13,{low:.18,w:.1})}
  ,long(){cap(1.1,13.3);for(let i=0;i<28;i++){const az=1.18+i/27*(TAU-2.36);fall(az,17.5+rnd(i)*2,{wave:.5,out:.2,part:-1.4,r:1.85,r1:.8,w:1.5,gl:.26,ph:az*.4})}fringe(-1.1,-.5,3,{from:-.3,low:.2,dx:-.25});fringe(-.1,1.15,8,{from:-.3,low:.3,dx:.3})},
  buzz(){cap(.35,13.6,1.1)},
  flat(){cap(.5,13.8);for(let x=-7;x<=7;x+=1.5)for(let z=-7.5;z<=6.5;z+=1.5){if(Math.hypot(x/7.6,(z+.5)/7.8)>1)continue;id++;for(let j=0;j<4;j++)B([x*(1+.03*j),15.2+j*2,z],1.5,j==3?.7:-.2,.05*j,0,id)}},
  pixie(){cap(1.3,13);for(let i=0;i<20;i++){const az=1.2+i/19*(TAU-2.4);fall(az,2.2+1.6*rnd(i),{wave:.2,out:.16,r:1.8,r1:.7,w:.35,flip:-.1})}fringe(-1.1,1.1,10,{from:-.7,low:.2,dx:.35})},
  under(){cap(.3,13.9,1);for(let i=0;i<20;i++){const a=-.85+(i%10)/9*1.7,r=i/10|0;lock([skl(a,[.6,1.05][r],1),skl(a*.8+.2,[1.05,1.4][r],2.8),[sin(a)*6+3.5,20.2-r*.3,[3,-2][r]],[sin(a)*5+6.5,16.4,[2,-4][r]]],2,.9,{w1:.6,ph:a,gl:.45})}},
  slick(){cap(1.1,13.6);for(let i=0;i<22;i++){const a=(i/21-.5)*2.9;lock([skl(a*.8,.55,1.2),skl(a*.9,1,1.9),[sin(a)*6.6,16.6-Math.abs(a)*1.4,-4.5],[sin(a)*5.6,9,-9.2],[sin(a)*4.4,3.4,-9]],1.45,1,{w1:.35,gl:.3,ph:a*.2})}},
  spikes(){cap(1,13.3);for(let i=0;i<30;i++){const y=1-i/29*.92,a=i*2.4,q=Math.sqrt(1-y*y),p=skl(a,Math.asin(y),.6);if(p[1]<12.4&&p[2]>2)continue;if(p[1]<7)continue;const d=norm([p[0],(p[1]-7)*1.1,p[2]]);lock([p,add(p,d,3),add(add(p,d,6.6),[0,.8,0])],2.1,.55,{w1:.5,gl:.5,ph:a})}},
  frohawk(){cap(.35,13.9,1);for(let i=0;i<120;i++){const e=.5+(i%15)/14*2.7,o=(rnd(i)-.5)*5.4,R=10.5+rnd(i+9)*3.4;B([o,9.4+sin(e)*R,cos(e)*R*.95-.4],1.7,(rnd(i+50)-.5)*1.2,.35,i,i+200)}},
  mullet(){cap(1.4,13);for(let i=0;i<22;i++){const az=1.15+i/21*(TAU-2.3),bk=Math.abs(az-Math.PI)<1.25;fall(az,bk?12.5+rnd(i)*3:2.4,{wave:bk?.7:.2,out:.16,flip:bk?.16:0,r:1.9,r1:.7,w:bk?1.3:.3})}fringe(-1,1,9,{low:.42,w:.2})},
  bowl(){cap(1.7,13);for(let i=0;i<34;i++){const az=i/34*TAU;lock([[0,19.4,-.3],skl(az,1,2),skl(az,.5,2.5),skl(az,Math.abs(az-Math.PI)>1.9?.16:-.12,2.3)],1.8,1.6,{w1:.25,gl:.45,ph:0})}},
  bangs(){cap(1.4,13);for(let i=0;i<20;i++){const az=1.15+i/19*(TAU-2.3);fall(az,4,{wave:.2,out:.16,r:1.9,r1:1.2,w:.5,flip:-.1})}fringe(-1.15,1.15,13,{low:.12,w:.15})},
  one(){cap(.9,13.4);for(let i=0;i<14;i++){const az=1.3+i/13*(TAU-2.6);fall(az,1.4,{wave:0,r:1.5,r1:.9,w:.2})}id++;for(let j=0;j<=34;j++){const t=j/34,a=t*9;B([1+2.3*(1-t*.55)*sin(a),15.4+2.3*(1-t*.55)*cos(a)-t*2,8.4+1.2*t],1.15-.25*t,.5*cos(a),.25*t,0,id)}},
  curtain(){cap(1.2,14);for(let i=0;i<20;i++){const az=1.2+i/19*(TAU-2.4);fall(az,5,{wave:.3,out:.2,r:1.9,r1:1,w:.7})}for(const s of[-1,1])for(let i=0;i<5;i++)lock([[s*.3,18.8,3-i*.5],skl(s*(.45+i*.12),.8,2),skl(s*(.85+i*.13),.25,2.3),skl(s*(1.05+i*.12),-.3,2.6)],1.6,.8,{w1:.5,gl:.35})},
  ringlets(){cap(1.2,13.2);for(let i=0;i<20;i++){const az=1.1+i/19*(TAU-2.2),q=skl(az,.3,1.4),n=34;id++;for(let j=0;j<=n;j++){const t=j/n,a=t*17+i,w=Math.min(1,t*4)*1.2;B([q[0]*(1+.12*t)+cos(a)*w,q[1]-t*(18+rnd(i)*3),q[2]*(1-.1*t)+sin(a)*w],1.4-.4*t,.6*cos(a),1.5*t,i*.4,i*3+(j>>2)+90)}}fringe(-1.05,1.05,8,{from:-.3,low:.34,dx:.2})},
  bigcurls(){for(let i=0;i<46;i++){const y=1-i/45*1.5,a=i*2.4,q=Math.sqrt(Math.max(0,1-y*y)),p=[sin(a)*q*11.4,11.5+y*10.5,cos(a)*q*11-1];if(p[2]>1&&p[1]<14.6||p[2]>-1&&p[1]<8)continue;id++;for(let j=0;j<16;j++){const e=j*2.4,v=1-j/15*2,w=Math.sqrt(1-v*v);B([p[0]+sin(e)*w*1.7,p[1]+v*1.7,p[2]+cos(e)*w*1.7],1.7,.7*v,.4,i,id)}}cap(1.3,13)},
  highpuff(){cap(.8,13.8);for(let i=0;i<16;i++){const a=(i/15-.5)*TAU*.9;lock([skl(a,.12+.2*(Math.abs(a)<1.2),.9),skl(a,.8,1.1),[sin(a)*2,19,-1]],1.3,1,{w1:0})}for(let i=0;i<150;i++){const y=1-i/149*2,a=i*2.4,q=Math.sqrt(1-y*y),R=5.6+rnd(i)*.8;B([sin(a)*q*R,23.6+y*R*.85,-1.5+cos(a)*q*R],1.6,(rnd(i+50)-.5)*1.1,.35,0,i+400)}ring([0,19.2,-1.2],3,.9)},
  twists(){cap(1,13.4);for(let i=0;i<40;i++){const y=1-i/39*.95,a=i*2.4,p=skl(a,Math.asin(y),.8);if(p[1]<13&&p[2]>2)continue;if(p[1]<7)continue;const d=norm([p[0],(p[1]-8),p[2]]);lock([p,add(p,d,2.2),add(add(p,d,3.4),[0,-1.6,0])],1.35,1,{w1:.5,b:i%2?-.3:.2,ph:a})}},
  longlocs(){cap(1.2,13.5);for(let i=0;i<20;i++){const az=1.15+i/19*(TAU-2.3);fall(az,20+(i*5%4)*1.6,{tex:'loc',wave:.5,out:.2,r:1.6,r1:1.35,w:1.6,b:i%2?-.3:.15,ph:i*.25,gl:.5})}for(const s of[-1,1])for(let i=0;i<3;i++)lock([[s*.3,18.8,2],skl(s*(.5+i*.15),.8,1.9),skl(s*(.95+i*.1),.2,2.2),skl(s*(1.08+i*.1),-.2,2.3)],1.5,1.3,{tex:'loc',w1:.3})},
  cornrows(){cap(.5,13.8,1.1);for(let i=0;i<9;i++){const a=(i/8-.5)*2.5,n=26;for(let j=0;j<=n;j++){const t=j/n,e=.62+t*2.5,x=sin(a)*8.2*(1-.25*t);B([x,9.4+sin(e)*Math.sqrt(Math.max(4,96-x*x)),cos(e)*Math.sqrt(Math.max(4,84-x*x))-.3],1.05,j%2?.7:-.4,0,0,i*3+(j%2))}const q=[sin(a)*6.4,8,-8.6];for(let j=0;j<=12;j++){const t=j/12;B([q[0],q[1]-t*12,q[2]-.4],1.15-.2*t,j>10?11:j%2?.5:-.3,1.2*t,i*.3,i*3+60+(j%2))}}},
  longbraid(){cap(1,13.6);for(let i=0;i<16;i++){const a=(i/15-.5)*TAU*.86;lock([skl(a,.15,.9),skl(a,.5,1.3),[sin(a)*5,10,-8.4],[0,6.4,-9.4]],1.35,1.1,{w1:0})}STY.rope([0,6.5,-9.6],[.6,-1,-.05],25);fringe(-1,1,8,{from:-.3,low:.3,dx:.2})},
  sidebraid(){cap(1,13.6);for(let i=0;i<14;i++){const az=1.2+i/13*(TAU-2.4);lock([skl(az*.9,1.1,1),skl(az,.5,1.4),[9*Math.min(1,Math.abs(sin(az))+.3)*(az<Math.PI?1:-.5),6.4,cos(az)*6-1],[8.4,4.6,1]],1.4,1.1,{w1:0})}STY.rope([8.8,4.8,1.2],[.06,-1,.1],20);fringe(-1,1,8,{from:-.6,low:.3,dx:.3})},
  rope(a,d,len){lock([0,.25,.5,.75,1].map(t=>[a[0]+d[0]*len*t*(d[0]>.3?.2:1),a[1]+d[1]*len*t,a[2]+d[2]*len*t]),2.2,1.4,{tex:'braid',w0:0,w1:1.7,ph:.4});ring([a[0]+d[0]*len*(d[0]>.3?.2:1),a[1]+d[1]*len-.3,a[2]+d[2]*len],1.2,.85)},
  crown(){cap(1,13.4);for(let i=0;i<12;i++){const az=1.3+i/11*(TAU-2.6);fall(az,1.6,{wave:0,r:1.5,r1:1,w:.2})}for(let i=0;i<44;i++){const a=i/44*TAU,sd=i%2?1:-1;B([sin(a)*(9.4+.5*sd),15.4+.7*sd-.8*cos(a),cos(a)*(9.2+.5*sd)-.4],1.85,sd*.45,.05,0,i+40)}},
  sidepony(){cap(1,13.4);for(let i=0;i<14;i++){const a=(i/13-.5)*TAU*.86;lock([skl(a,.3,1),skl(a*.8+.3,.9,1.4),[7.6,15.4,-1.6]],1.4,1.1,{w1:0,gl:.4})}ring([8,15.4,-1.6],1.9,.9);tail([8.4,15.2,-1.6],[1.1,.8,-.1],23,{n:11,sp:2.5,wave:2,w:2.3});fringe(-1,.9,8,{from:.6,low:.28,dx:-.3})},
  pigtails(){cap(1.1,13.4);for(const s of[-1,1]){for(let i=0;i<6;i++)lock([skl(s*.1,1.25,1),skl(s*(.7+i*.4),.6,1.4),[s*9,5,-1]],1.4,1.1,{w1:0});ring([s*9.3,4.6,-.8],1.8,.8);tail([s*9.5,4.4,-.8],[s*.8,.1,.1],14,{n:8,sp:2,wave:1,w:1.7})}fringe(-1.05,1.05,10,{low:.2,w:.15})},
  messybun(){STY.knot();for(let i=0;i<9;i++){const a=i/9*TAU;lock([[sin(a)*2.4,22.6,-1+cos(a)*2.4],[sin(a)*4.4,25+rnd(i)*1.6,-1+cos(a)*4.4],[sin(a+.5)*5.6,23.6+rnd(i+3)*2,-1+cos(a+.5)*5.6]],1.3,.5,{w0:.4,w1:.9})}},
  mane(){cap(1.4,13);for(let r=0;r<2;r++)for(let i=0;i<26;i++){const a=i/26*TAU+r*.12,f=Math.max(0,-cos(a));if(r&&sin(a)<-.85)continue;lock([[sin(a)*8.4,9.6+cos(a)*8.8,-1-r*2],[sin(a)*(12-r),10+cos(a)*(11.6-r),-1.6-r*3],[sin(a+.16)*(15.4-r),9.4+cos(a+.16)*14-f*2,-2.4-r*4]],2.4,.6,{w1:.9,gl:.45,ph:a})}fringe(-1,1,8,{low:.4,dx:.2})},
  fcurl(){STY.slick();id++;for(let j=0;j<=26;j++){const t=j/26,a=t*7.5;B([.6+1.7*sin(a)*(1-t*.4),14.6-t*3.2+1.3*cos(a),8.8+.5*t],1.05-.3*t,.5*cos(a),.2*t,0,id)}}
  };(STY[L.hair]||(()=>{}))();
  // ---- things worn on the head. G says which colour: 1 hat, 8 its trim, 2 metal, 3 and 4 the animal's, 5 tinted glass, 6 black, 9 and 10 the mask, 12 white
  const hoop=(r,y,z,tl,th,g,w=0,n=70)=>{G=g;for(let q=0;q<n;q++){const a=q/n*TAU;B([cos(a)*r,y+sin(a)*tl,z+sin(a)*r],th,0,w,0,2000+g)}},sph=(c0,r,g,w=0,n=40,ph=0)=>{G=g;id++;for(let i=0;i<n;i++){const y=1-i/(n-1)*2,a=i*2.4,q=Math.sqrt(1-y*y);B(add(c0,[sin(a)*q*r*.5,y*r*.5,cos(a)*q*r*.5]),r*.58,.5*Math.exp(-((y-.5)**2)*12),w,ph,2100+id)}},ln=(a,b,r,g,w0=0,w1=0,n=20,ph=0)=>{G=g;id++;for(let j=0;j<=n;j++)B(mix3(a,b,j/n),r,0,mix(w0,w1,j/n),ph,2100+id)};
  const two=f=>{f(-1);f(1)},hb=big?1:0,hx=CL<99?0:0;
  const dome=(y0,th,g,o={})=>{G=g;id++;const up=o.up||0;for(let e=0;e<=13;e++)for(let a=0;a<48;a++){const p=skl(a/48*TAU,e/13*Math.PI/2,th);if(p[1]<y0)continue;const k=(p[1]-y0)/(20-y0);B([p[0]*(1-(o.in||0)*k),p[1]+up*k,p[2]*(1-(o.in||0)*k)],1.5,o.rib&&a%4==0?-.6:0,0,0,2600)}},
    disc=(y,r0,r1,th,g,o={})=>{G=g;for(let r=r0;r<=r1;r+=1)for(let a=0;a<64;a++){const A=a/64*TAU,c=cos(A),s=sin(A);B([c*r,y-(o.dr||0)*(r-r0)+(o.curl||0)*c*c*(r-r0),s*r*(o.z||1)-.3],th,r>r1-1?.6:0,0,0,2610)}},
    tube=(y0,y1,r0,r1,g,o={})=>{G=g;const n=Math.ceil(Math.abs(y1-y0)/1);for(let j=0;j<=n;j++)for(let a=0;a<44;a++){const t=j/n,r=mix(r0,r1,t);B([cos(a/44*TAU)*r+(o.lean||0)*t*t,mix(y0,y1,t),sin(a/44*TAU)*r-.4-(o.back||0)*t*t],1.3,0,o.w?o.w*t*t:0,0,2620)}if(o.top)for(let r=0;r<r1;r+=1.1)for(let a=0;a<20;a++)B([cos(a/20*TAU)*r,y1,sin(a/20*TAU)*r-.4],1.3,0,0,0,2621)},
    band=(el,th,r,g)=>{G=g;for(let a=-32;a<32;a++)B(skl(a/32*Math.PI,el,th),r,0,.02,0,2540)},point=(p,ear,wd0,h,tz=0)=>{};
  const earT=(x,y,z,w,h,g,g2,o={})=>two(s=>{for(let j=-2;j<=14;j++){const t=Math.max(0,j/14);for(let q=-4;q<=4;q++){const u=q/4*(1-t)*w;G=Math.abs(u)<w*.52*(1-t)&&t<.7&&t>.08?g2:o.tip&&t>.72?o.tip:g;B([s*(x+t*(o.out??1.6))+u,y+(j<0?j*.5:t*h),z+(G==g2?.9:0)+(o.fwd||0)*t*t],1.05,0,.15*t,s,2210+s+(G==g2?4:0))}}});
  ({Beanie(){dome(12.6,2.3,1,{rib:1});G=8;for(const e of[.36,.46])band(e,2.9,1.35,8);sph([0,22,-.4],2.6,8,.1)},Cap(){dome(13,2.2,1);G=8;for(let r=0;r<=7;r++)for(let a=-12;a<=12;a++){const z=a/12*1.05;B([sin(z)*(9.6+r*.1),12.9-r*.16,cos(z)*(8.6+r)+.4],1,0,0,0,2605)}sph([0,20.8,-.3],1.1,8)},
    BackCap(){dome(13,2.2,1);G=8;for(let r=0;r<=6;r++)for(let a=-11;a<=11;a++){const z=Math.PI+a/11*.95;B([sin(z)*(9.6+r*.1),12.7-r*.22,cos(z)*(8.6+r)-.2],1,0,0,0,2605)}for(let a=-6;a<=6;a++){const z=a/6*.42;B(skl(z,.5+.16*Math.cos(a/6*1.57),2.8),.7,0,0,0,2606)}sph([0,20.8,-.3],1.1,8)},
    Fedora(){tube(13.4,20,9.4,7.6,1,{top:1});G=8;for(let z=-5;z<=5;z+=1)B([0,20.6-.05*z*z,z],.9,-1.4,0,0,2622);disc(13.3,9.6,13.6,1.05,1,{curl:.16,dr:.16});band(.46,2.6,1.3,8)},SunHat(){dome(13.4,2.2,1,{up:1});disc(13.2,9.6,18,1,1,{dr:.28});band(.46,2.6,1.3,8)},
    Durag(){dome(12.2,1.5,1);G=1;for(let q=2;q<=6;q++)B(skl(0,.5+.2*q,2.2),.8,-.8,0,0,2607);for(const s of[-1,1])ln([s*1.2,8.6,-10.4],[s*3.6,-3,-11],1.3,8,0,1.5,24,s);sph([0,9,-10.6],1.6,8)},
    HeadWrap(){dome(12.4,2.3,1);id++;G=8;for(let a=-24;a<=24;a++){const z=a/24*Math.PI;B(skl(z,.46+.12*sin(z*2),3),1.35,0,0,0,2608)}G=1;for(let i=0;i<50;i++){const y=1-i/49*2,a=i*2.4,q=Math.sqrt(1-y*y);B([1+sin(a)*q*3.6,21+y*2.6,3+cos(a)*q*3],1.5,.6*sin(a*2+y*4),.03,0,2609+(i%3))}},
    HairBandana(){for(let e=0;e<=9;e++)for(let a=-18;a<=18;a++){const z=a/18*1.9,el=.55+e/9*.9;const p=skl(z,el,1.5+big*.6);G=((a+e*3)%9+9)%9==0?8:1;B(p,1.2,0,0,0,2612)}for(const s of[-1,1])ln([s*.6,9,-10],[s*3,3,-11],1.1,1,0,.9,14,s);sph([0,9.6,-10],1.4,1)},
    Scrunchie(){band(.95,1.5+big*.5,1.25,1);G=8;for(let a=-20;a<20;a+=3)B(skl(a/20*Math.PI/2,.95,2.3+big*.5),.7,0,0,0,2613)},
    Bucket(){dome(13.4,2.3,1);disc(12.6,9.4,13.4,1.15,1,{dr:.62});band(.42,2.7,1.1,8)},Beret(){G=1;for(let i=0;i<220;i++){const y=1-i/219*2,a=i*2.4,q=Math.sqrt(1-y*y);B([2.2+sin(a)*q*10.6,17.4+y*3.2+sin(a)*q*-1.6,cos(a)*q*10-.6],1.8,0,.03,0,2600)}band(.52,2,1.1,8);ln([2.4,20.6,-.6],[2.8,22.6,-.6],.8,8)},
    Headband(){band(.5,2.1+big*.6,1.15,1);G=2;for(let q=0;q<30;q++){const a=q*2.4,r=2*Math.sqrt(q/30);B(add(skl(0,.52,3.1+big*.6),[cos(a)*r,sin(a)*r,.3]),.9,q<8?1:0,.02,0,2541)}},
    Cowboy(){dome(13.4,2.2,1,{up:3,in:.1});disc(13.4,9.6,16,1.05,1,{curl:.32,z:.86});band(.46,2.6,1.2,8);sph(skl(0,.46,3.6),1.2,2)},TopHat(){tube(14,23.5,8.8,9.6,1,{top:1});disc(13.8,9,13,1.1,1);tube(14.8,17,9.3,9.4,8)},
    Wizard(){tube(13.6,31,9.4,.8,1,{lean:3,back:3,w:.5});disc(13.4,9.4,14.4,1.1,1);tube(14.4,15.8,9.7,9.4,8);sph([3,31.4,-3.4],1.7,2,.5)},Party(){tube(16.4,28,6,.6,1);G=8;for(const[y,r]of[[19,4.9],[23,2.9]])for(let a=0;a<30;a++)B([cos(a/30*TAU)*r,y,sin(a/30*TAU)*r-.4],1.35,0,0,0,2625);sph([0,28.6,-.4],2,8,.1)},
    Headphones(){G=2;for(let q=0;q<=40;q++){const a=q/40*Math.PI;B([cos(a)*(10.6+big*.5),9+sin(a)*(12+big),-.6],1.05,0,.03,0,2520)}two(s=>{sph([s*(10.5+big*.4),7.4,-.4],3.1,1);G=8;for(let q=0;q<14;q++)B([s*(12.8+big*.4),7.4+1.3*sin(q/14*TAU),-.4+1.3*cos(q/14*TAU)],.7,0,0,0,2523)});ln([10.8+big*.4,10,-.4],[13+big*.4,20,-1],.6,2,0,.4);sph([13.1+big*.4,20.6,-1],1.5,1,.45)},
    Earmuffs(){G=8;for(let q=0;q<=40;q++){const a=q/40*Math.PI;B([cos(a)*(10.4+big*.5),9+sin(a)*(11.6+big),-.6],1,0,.03,0,2520)}two(s=>{G=1;for(let i=0;i<50;i++){const y=1-i/49*2,a=i*2.4,q=Math.sqrt(1-y*y);B([s*(10.6+big*.4)+sin(a)*q*1.8,7.4+y*2.6,-.4+cos(a)*q*2.6],1.5,(rnd(i)-.5),.03,0,i+2700)}})},
    Bow(){const o=[4.8,18.2+big,2.4];two(s=>{for(let j=0;j<=9;j++){const t=j/9;ln(add(o,[s*(1+5*t),1+3.2*t,0]),add(o,[s*(1+5*t),-1-2.4*t,.2]),1.1,1,.04,.04,6)}});sph(o,1.7,8)},
    Flowers(){for(let i=0;i<9;i++){const a=(i/9)*TAU,c0=skl(a,.56,2.4+big*.85);for(let q=0;q<5;q++){const e=q/5*TAU,tn=[cos(a),0,-sin(a)];G=i%2?8:1;B(add(add(c0,tn,cos(e)*1.5),[0,sin(e)*1.5,0]),1.15,0,.02,0,2800+i)}G=2;B(add(c0,norm([c0[0],0,c0[2]]),.9),.9,1,.02,0,2820+i)}},
    CatEars(){band(.95,1.6+big*.5,.9,1);earT(6.6,16+big*.6,.4,3.4,7.6,1,8)},BunnyEars(){band(.95,1.6+big*.5,.9,1);two(s=>{for(let j=0;j<=24;j++){const t=j/24,w=2.4*Math.sin(Math.min(1,t*1.05)*2.6+.45);for(let q=-3;q<=3;q++){G=Math.abs(q)<2&&t>.1&&t<.88?8:1;B([s*(4+2.4*t)+q/3*w,16.4+big*.6+14*t,.2+(G==8?.8:0)],1.05,0,.45*t,s*.4,2230+s+(G==8?4:0))}}})},
    Horns(){two(s=>{G=1;id++;for(let j=0;j<=24;j++){const t=j/24,a=t*1.9;B([s*(6+4.6*sin(a)),15.4+big*.5+9*t,1.4+1.6*sin(t*3)],2-1.5*t,j%5==0?-.6:.2,0,0,2200+s)}})},
    Crown(){band(.6,2+big*.5,1.3,1);for(let i=0;i<9;i++){const a=i/9*TAU,p=skl(a,.7,2.2+big*.5);for(let j=0;j<=6;j++){const t=j/6;G=1;for(const u of[-1,0,1])B([p[0]*(1+.06*t)+cos(a)*u*1.9*(1-t),p[1]+t*5.4,p[2]*(1+.06*t)-sin(a)*u*1.9*(1-t)],.95,0,0,0,2630+i)}sph([p[0]*1.06,p[1]+6,p[2]*1.06],1.1,i%2?8:2)}},
    Imperial(){band(.56,2.2+big*.5,1.6,12);band(.68,2.2+big*.5,1,1);for(let k=0;k<4;k++){const a=k*Math.PI/4;G=1;for(let j=0;j<=30;j++){const e=.3+j/30*(Math.PI-.6);B([sin(a)*cos(e)*11,13.5+sin(e)*12+big*.5,cos(a)*cos(e)*11-.4],1.15,0,0,0,2640+k)}}sph([0,27.4+big*.5,-.4],1.9,8);ln([0,28.6+big*.5,-.4],[0,32+big*.5,-.4],.8,1);ln([-1.4,30.6+big*.5,-.4],[1.4,30.6+big*.5,-.4],.8,1)},
    Sunburst(){band(.56,2.2+big*.5,1.3,1);for(let i=0;i<13;i++){const a=(i/12-.5)*2.9,l=i%2?6.5:9.5,c0=[sin(a)*9.8,11.6+cos(a)*8.6+big*.5,1.6-Math.abs(sin(a))*3];ln(c0,add(c0,[sin(a)*l,cos(a)*l,-.8]),1.35,i%2?8:1,0,.1,12);if(!(i%2))sph(add(c0,[sin(a)*l,cos(a)*l,-.8]),1.2,2,.1,16)}sph(skl(0,.62,4),1.8,8)},
    Diadem(){band(.5,2.1+big*.4,1,1);for(let i=-4;i<=4;i++){const a=i*.24,h=6.6-Math.abs(i)*1.2,p=skl(a,.56,2.6+big*.4);ln(p,add(p,[sin(a)*1.4,h,-.6]),1.05,i%2?8:1,0,0,10);sph(add(p,[sin(a)*1.4,h+.4,-.6]),.95,2,0,12)}},
    Saturn(){const t=T,y=12.4+big*.3;hoop(15.4,y,-.5,2.6,.95,1,.2,110);hoop(13.7,y,-.5,2.3,.65,8,.2,90);sph([cos(t)*15.4,y+sin(t)*2.6,-.5+sin(t)*15.4],2,2,.2)},
    Goggles(){G=6;for(let a=-26;a<=26;a++){const z=a/26*Math.PI;B(skl(z,.62,2.2+big*.85),1.05,0,.02,0,2510)}for(const s of[-1,1]){const c0=skl(s*.42,.62,2.9+big*.85);G=1;for(let q=0;q<22;q++){const a=q/22*TAU;B(add(c0,[cos(a)*2.5,sin(a)*2.1,.5]),.85,0,.02,0,2511+s)}G=8;for(let q=0;q<18;q++){const a=q*2.4,r=1.7*Math.sqrt(q/18);B(add(c0,[cos(a)*r,sin(a)*r,.6]),.9,q<5?1:.2,.02,0,2514+s)}}},
    Bobbles(){band(.95,1.7+big*.5,.95,2);two(s=>{const n=22;G=2;for(let j=0;j<=n;j++){const t=j/n;B([s*(3.6+3.4*t*t),17.4+big*.6+10*t,1.6+2*t*t],.62,0,.8*t,s*.3,2200+s)}sph([s*7,28+big*.6,3.6],2.2,1,.8,40,s*.3)})},
    Astro(){const c0=[0,10.4,-.4],un=p=>turn([p[0],p[1],p[2]],-yaw,0,0),R0=15.4;G=12;for(let q=0;q<150;q++){const a=q/150*TAU;if(sin(a)<-.72)continue;B(add(c0,un([cos(a)*R0,sin(a)*R0,2])),.62,0,0,0,2900)}for(let q=0;q<=14;q++){const a=.45+q/14*.7;B(add(c0,un([cos(a)*12.6,sin(a)*12.6,13])),.75,1,0,0,2901)}hoop(11,-.6,-.4,0,1.5,1,0,60);hoop(11.6,-1.9,-.4,0,1.2,8,0,60);ln([R0-1,14,-.4],[R0+1,20,-.4],.7,2,0,.2);sph([R0+1.1,20.6,-.4],1.5,8,.2)}}[hat]||(()=>{}))();
  // ---- on the face
  const on=(x,y,d)=>{const q=1-(x/10)**2-((y-9.4)/11)**2;return[x,y,Math.sqrt(Math.max(.02,q))*8.6+d]},fill=(cx,cy,rx,ry,g,f,d=1.1)=>{G=g;for(let y=-ry;y<=ry+.01;y+=.5)for(let x=-rx;x<=rx+.01;x+=.5)if(f(x/rx,y/ry))B(on(cx+x,cy+y,d),.66,y>ry*.4&&x<0?1:0,0,0,2950+Math.sign(cx))},rim=(cx,cy,rx,ry,g,d=1.3)=>{G=g;for(let q=0;q<34;q++){const a=q/34*TAU;B(on(cx+cos(a)*rx,cy+sin(a)*ry,d),.62,0,0,0,2952+Math.sign(cx))}},arms=(y,g)=>two(s=>ln([s*7.6,y,5],[s*9.6,y+.6,-1],.62,g)),bridge=(g,y=7.4)=>{G=g;for(let x=-1.6;x<=1.6;x+=.4)B(on(x,y,1.3),.6,0,0,0,2954)};
  ({Square(){two(s=>{G=9;for(const y of[-2.3,2.3])for(let x=-3.2;x<=3.2;x+=.4)B(on(s*4.3+x,7.1+y,1.3),.68,0,0,0,2952+s);for(const x of[-3.2,3.2])for(let y=-2.3;y<=2.3;y+=.4)B(on(s*4.3+x,7.1+y,1.3),.68,0,0,0,2952+s)});bridge(9,7.9);arms(7.9,9)},Aviators(){two(s=>{fill(s*4.3,6.8,3.3,2.9,5,(x,y)=>x*x*(1.15-.35*y)+(y-.1)**2<1);G=2;for(let q=0;q<34;q++){const a=q/34*TAU,y=sin(a);B(on(s*4.3+cos(a)*3.4*(1+.12*y),6.9+y*3,1.3),.6,0,0,0,2952+s)}});bridge(2,8.6);arms(8.2,2)},
    Slim(){two(s=>{fill(s*4.3,7,3.3,1.4,5,(x,y)=>x*x+y*y<1);rim(s*4.3,7,3.4,1.6,9)});bridge(9,7.3);arms(7.6,9)},CatEye(){two(s=>{fill(s*4.3,7.1,3.3,2.2,5,(x,y)=>x*x*.9+(y-.25*s*x)**2<1);rim(s*4.3,7.1,3.3,2.2,9);ln(on(s*6.8,8.4,1.3),on(s*8.4,10.2,1.2),.85,9)});bridge(9,7.8);arms(8.6,9)},
    Round(){two(s=>rim(s*4.3,7.1,2.9,2.9,9));bridge(9);arms(7.6,9)},Shades(){two(s=>{fill(s*4.3,7.1,3.2,2.3,5,(x,y)=>x*x*.8+(y-.1)**2<1);rim(s*4.3,7.1,3.4,2.5,9)});bridge(9,8);arms(8,9)},
    Hearts(){two(s=>{const H=(x,y)=>{y=y*1.15+.1;const q=x*x+y*y-.62;return q*q*q-x*x*y*y*y*1.3<0};fill(s*4.4,7.2,3.9,3.5,9,(x,y)=>H(x*1.05,y*1.05),1);fill(s*4.4,7.2,2.7,2.4,5,(x,y)=>H(x*1.05,y*1.05),1.7)});bridge(9,8);arms(8,9)},
    Visor(){G=5;for(let j=-4;j<=4;j++)for(let a=-22;a<=22;a++){const z=a/22*1.5;B([sin(z)*9.9,7.5+j*.42,cos(z)*9.7+.3],.72,j>2?1.2:j<-3?-.8:.25*Math.sin(a*.35),0,0,2500)}G=10;two(s=>{for(let j=-2;j<=2;j++)B([s*9.9,7.5+j*.7,.2],1.2,0,0,0,2501)})},
    Domino(){two(s=>fill(s*4.2,7.3,4.4,2.9,9,(x,y)=>x*x+y*y<1&&Math.hypot(x*4.4/1.9,(y+.06)*2.9/1.7)>1));G=9;for(let y=-1;y<=1.4;y+=.5)for(let x=-1.4;x<=1.4;x+=.5)B(on(x,7.5+y,1.1),.66,0,0,0,2955);arms(7.6,9)},
    Relic(){two(s=>fill(s*4.2,7.5,4.6,3.6,9,(x,y)=>x*x+y*y<1.05&&Math.hypot(x*4.6/1.9,(y+.12)*3.6/1.6)>1));G=9;for(let y=-1;y<=4;y+=.5)for(let x=-1.8;x<=1.8;x+=.5)B(on(x,7.5+y,1.1),.66,0,0,0,2955);two(s=>{for(let j=0;j<=10;j++){const t=j/10;G=2;B(on(s*(5+3*t),10.4+2.6*t,1.5),.8,0,0,0,2956)}});sph(on(0,12.4,1.7),1.5,10)},
    EyePatch(){fill(4.3,7.1,2.9,2.8,9,(x,y)=>x*x+y*y<1);ln(on(6.6,9.4,1.2),[9.4,12,-1],.6,9);ln(on(2,9.2,1.2),on(-6.6,13.4,1.2),.6,9)},Mask(){G=9;for(let y=.4;y<=5.4;y+=.55)for(let a=-15;a<=15;a++){const z=a/15*1.25;B([sin(z)*(8.1+.1*y),y,cos(z)*8.6+.8],.85,Math.abs(y-3)<.3?-.5:0,0,0,2957)}two(s=>ln([s*7.8,4,2.4],[s*9.4,7.2,-.6],.6,10))},
    Mustache(){two(s=>{G=9;id++;for(let j=0;j<=14;j++){const t=j/14;B(on(s*(.3+4.4*t),4.6-.9*sin(t*2.6)+1.5*t*t*t,1.3),1.15-.6*t,.2,0,0,2958+s)}})},Beard(){G=9;for(let i=0;i<240;i++){const a=(rnd(i)-.5)*2.7,y=rnd(i+300)*6.2-2.2;if(Math.abs(a)<.42&&y>1.4&&y<3.2)continue;if(y>3.4-.0+Math.abs(a)*1.6)continue;B([sin(a)*(8.2-.35*Math.max(0,1-y)),y,cos(a)*8.3+.8],1.2,(rnd(i+9)-.5)*1,Math.max(0,-y)*.06,0,i%40+2960)}}}[mask]||(()=>{}))();
  ({Hoops(){two(s=>{G=15;id++;for(let q=0;q<22;q++){const a=q/22*TAU;B([s*9.3+.25*s*cos(a),3.4+2.3*sin(a),.4+2*cos(a)],.72,0,.12,0,2970+s)}})},Studs(){two(s=>sph([s*9.5,5.4,.6],1.05,15))},Drops(){two(s=>{ln([s*9.3,5.4,.5],[s*9.4,1.6,.5],.55,2,0,.2,8);sph([s*9.4,.8,.5],1.3,15,.25)})}}[L.neck]||(()=>{}))();
  // ---- ears, feelers and the rest. Each starts inside the head or the hair, and goes up a little with big hair, so it always grows out of somebody
  for(const ear of ears||[]){const up=ear=='snout'||ear=='eyes'?0:EU*.75,B0=EU*.35;
    const ant=(x,l,bulb,curl=3)=>two(s=>{const n=30;G=3;id++;for(let j=-3;j<=n;j++){const t=Math.max(0,j/n);B([s*(x+curl*t*t),17+up+(j<0?j*.7:l*t),2+3.4*t*t],.66,0,.9*t,s*.3,2200+s)}if(bulb)sph([s*(x+curl),17+up+l+.6,5.4],bulb,4,.95,30,s*.3)}),
      round=(r,x,y)=>two(s=>{G=3;for(let i=0;i<60;i++){const a=i*2.4,q=Math.sqrt(i/60)*r;B([s*(x+B0)+cos(a)*q,y+up+sin(a)*q,-.4],1.25,0,.06,0,2220+s)}ln([s*(x-2.4),y-2,-.6],[s*(x+B0),y+up,-.6],1.7,3);G=4;for(let i=0;i<26;i++){const a=i*2.4,q=Math.sqrt(i/26)*r*.56;B([s*(x+B0)+cos(a)*q,y+up+sin(a)*q-.3,1],.95,0,.06,0,2224+s)}});
    ({fox(){earT(7,15.2+up,.5,3.6,9.4,3,4,{tip:6})},armadillo(){earT(5,16+up,.2,2.6,7.4,3,4,{out:1})},lion(){round(2.8,7.6,17.2)},mouse(){round(4.6,8.8,17.8)},bear(){round(3,7.4,17.6)},monkey(){round(3.6,10.6,8.8)},
      rabbit(){two(s=>{for(let j=-3;j<=26;j++){const t=Math.max(0,j/26),f=s>0?Math.max(0,t-.6)*17:0,w=2.5*Math.sin(Math.min(1,t*1.05)*2.6+.45);for(let q=-3;q<=3;q++){const u=q/3*w;G=Math.abs(q)<2&&t>.1&&t<.88?4:3;B([s*(4.4+2.2*t)+u+f*.55,16.5+up+(j<0?j*.6:16*t)-f*.9,.2+(G==4?.8:0)+f*.15],1.05,0,.55*t,s*.4,2230+s+(G==4?4:0))}}})},
      pig(){two(s=>{for(let j=-2;j<=12;j++){const t=Math.max(0,j/12),f=Math.max(0,t-.5)*2;for(let q=-4;q<=4;q++){const u=q/4*(1-t*.86)*3.4;G=Math.abs(u)<1.6*(1-t)&&t<.45?4:3;B([s*(7+2.4*t)+u,15.8+up+(j<0?j*.6:9.2*(t<.5?t:1-t)),1+3.6*f+(G==4?.8:0)],1.05,0,.12*t,s,2240+s+(G==4?4:0))}}})},
      snout(){G=4;for(let i=0;i<40;i++){const a=i*2.4,q=Math.sqrt(i/40);for(const z of[9,10])B([cos(a)*q*2.7,4.7+sin(a)*q*1.8,z],.9,0,0,0,2246)}G=6;two(s=>B([s*1.2,4.8,10.9],.55,0,0,0,2247))},
      antennae(){ant(3.4,10,1.7)},moth(){ant(3,9,0,5);two(s=>{for(let j=2;j<=12;j++){const t=j/12;for(const d of[-1,1])ln([s*(3+5*t*t),17+up+9*t,2+3.4*t*t],[s*(3+5*t*t)+d*2.4,17+up+9*t+1.5,2+3.4*t*t],.55,4,.9*t,.9*t,5,s*.3)}})},feelers(){ant(2.6,13,0,9)},
      fins(){two(s=>{for(let i=-3;i<=3;i++){const a=i*.3+.15;ln([s*7.6,7.6,-.5],[s*(9+B0*2+6.6*cos(a)),7.6+6.6*sin(a),-1.6],1.15,Math.abs(i)%2?4:3,0,.3,18,i*.2)}})},
      gills(){two(s=>{for(let i=-1;i<=1;i++){const a=i*.5+.25,n=12,L0=7+B0*2;ln([s*7.6,7.5+i*1.4,-.6],[s*(9+L0*cos(a)),7.5+i*1.6+7*sin(a),-1.4],1,3,0,.5,18,i);for(let j=4;j<=n;j+=2){const t=j/n,x=s*mix(7.6,9+L0*cos(a),t),y=7.5+i*1.5+7*t*sin(a);ln([x,y,-1.2],[x+.4*s,y+2.1,-1.2],.6,4,.5*t,.5*t,4,i)}}})},
      eyes(){for(const[x,y]of[[-2.4,12.6],[2.4,12.6],[-5,11.6],[5,11.6]])sph(on(x,y,L.hair&&HB[L.hair]!=null&&BARE.indexOf(L.hair)<0||hat?1.9:.5),1.25,4,0,16)},
      jelly(){G=3;id++;for(let i=0;i<330;i++){const y=1-i/329*.96,a=i*2.39996,q=Math.sqrt(Math.max(0,1-y*y));B([sin(a)*q*(12.6+B0),13.4+y*(10+up),cos(a)*q*(12+B0)-.6],1.7,y<.1?.5:0,.05,0,2270)}for(let q=0;q<18;q++){const a=q/18*TAU,n=10;if(sin(a)>.55)continue;G=q%2?4:3;id++;for(let j=0;j<=n;j++){const t=j/n;B([cos(a)*(12+B0),13.4-6*t,sin(a)*(11.4+B0)-.6],1.15-.5*t,0,.9*t,q*.5,2280+q)}}G=4;for(let i=0;i<5;i++)sph([-6+i*3.4+(i%2),18+up*.6+3*Math.sin(i*1.3+.6),9-Math.abs(i-2)*1.6],1,4,.05,12)},
      feathers(){two(s=>{for(let i=0;i<3;i++)ln(skl(s*(1.2+i*.2),.55,.2),[s*(10.5+B0+i*1.6),15.5+up-i*2.7,-2-i],1.35-.15*i,i%2?4:3,0,.4,18,i*.4)})}}[ear]||(()=>{}))()}
  if(L.fangs){G=12;if(Math.abs(((yaw+540)%360)-180)<70)two(s=>B(on(s*1.1,2.7,.6),.55,1,0,0,2990))}
  G=0;
  // the silhouette is made of whole pixels; the strands inside are drawn twice as fine
  const o=turn([0,9.6*sq,0],yaw,P.htilt,0);hmask.fill(0);hm0.set(hm);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const a=(y*2)*W2+x*2;let z=-1e9,n=0;for(const j of[a,a+1,a+W2,a+W2+1])if(hz2[j]>-1e8){z=Math.max(z,hz2[j]);n++}if(n<2)continue;const i=y*W+x,u=x+.5-X-o[0],v=Y-(y+.5)-o[1],q=1-(u/8.8)**2-(v/9.6)**2,h=hm[i]?nz+o[2]+8.6*Math.sqrt(Math.max(.01,q))-.6:-1e9;if(z>h&&z>zb[i])hmask[i]=1}
  for(let x=0;x<W;x++){let t=0;while(t<H&&!hmask[t*W+x]&&!hm[t*W+x])t++;let u=t;while(u<H&&u<t+4&&!hmask[u*W+x])u++;if(u<H&&u>t&&u<t+4&&hmask[u*W+x]&&Y-t>12)for(let y=t;y<u;y++){const i=y*W+x;if(zb[i]>1e8)continue;hmask[i]=1}}
  hcol.fill(null);const R=L.hc,tx=L.hpat,C=new Map(),col=v=>{const k=Math.max(0,Math.min(15,Math.round(v*3)));let c=C.get(k);if(!c){const t=k/3,j=Math.min(4,Math.floor(t));C.set(k,c=mix3(R[j],R[j+1],t-j))}return c};
  for(let i=W;i<W*(H-1);i++){if(!hmask[i])continue;let e=0;for(const j of[i-1,i+1,i-W,i+W])if(!hmask[j])e=Math.max(e,buf[j*4+3]?1:2);kd[i]=3;hm[i]=0;const x=i%W,y=i/W|0;
    for(const j of[0,1,W2,W2+1]){const k=y*2*W2+x*2+j,g=hcls[k];if(tx&&!g&&hz2[k]>-1e8&&e!=2){const c=tx(x*2+(j&1),y*2+(j>1?1:0),0);if(c){const l=Math.max(0,Math.min(4.9,hl2[k])),q=Math.floor(l);hcol[k]=mix3(c[q],c[q+1],l-q);continue}}if(g&&hz2[k]>-1e8){let l=hl2[k];for(const n of[k-1,k+1,k-W2,k+W2])if(hid[n]!=hid[k]&&hz2[n]-hz2[k]>.8)l-=1.3;const t=Math.max(0,Math.min(4.9,l)),q=Math.round(t*4)/4,jj=Math.min(4,Math.floor(q)),gr=L.hatpat&&g==1&&L.hatpat(x*2+(j&1),y*2+(j>1?1:0))||GP[g],c=mix3(gr[jj],gr[jj+1],q-jj);if(g==5){hcol[k]=mix3(c,[buf[i*4],buf[i*4+1],buf[i*4+2]],buf[i*4+3]&&hm0[i]&&buf[i*4]+buf[i*4+1]+buf[i*4+2]<250?.5:.34)}else hcol[k]=e==2?mix3(gr[0],c,.25):c;continue}if(hz2[k]<-1e8){hcol[k]=e==2?R[0]:col(1.2);continue}if(hl2[k]>=10){hcol[k]=e==2?[120,70,16]:[[150,90,20],[240,182,60],[255,222,120]][(y+x)%3?1:2];continue}let l=hl2[k],d=0;for(const n of[k-1,k+1,k-W2,k+W2])if(hid[n]!=hid[k]){const g=hz2[n]-hz2[k];if(g>1.4)d=Math.max(d,1.5);else if(g>.25)d=Math.max(d,.6)}l-=d;
      hcol[k]=e==2?mix3(R[0],col(Math.max(.4,l-1.6)),.35):col(Math.max(.45,Math.min(4.9,l-(e?.7:0))))}
    const c=hcol[y*2*W2+x*2];buf[i*4]=c[0];buf[i*4+1]=c[1];buf[i*4+2]=c[2];buf[i*4+3]=255}}
function sway(st,head,dt=1/30){if(!st.p){st.p=head.slice(0,2);st.v=[0,0];st.q=head.slice(0,2)}for(let n=0;n<4;n++)for(const a of[0,1]){const g=mix(st.q[a],head[a],(n+1)/4);st.v[a]+=((g-st.p[a])*120-st.v[a]*8)*dt/4;st.p[a]+=st.v[a]*dt/4}st.q=head.slice(0,2);return[0,1].map(a=>Math.max(-5,Math.min(5,(st.p[a]-head[a])*(a?.6:1.1))))}
// Every move is a loop: t runs 0..1. All numbers, so one move can blend into the next.
const side=(n,o)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[n+k,v]));
const SOFT={c0:0,c1:.07,c2:.13,c3:.17,ct:.05};
const SIDE={fx:4.2,fy:0,fz:0,fp:0,fyaw:24,a:2,o:16,b:14,o2:9,cu:.17,sp:.12,pn:.12,pm:0,wu:0,w:0,st:1,...SOFT};
const REST={yaw:0,px:0,py:0,pz:0,pyaw:0,proll:0,ppitch:0,cyaw:0,croll:0,cpitch:0,hyaw:0,htilt:0,hx:0,hy:0,sq:1,hsq:1,hnod:0,eo:1,eh:0,wk:0,gx:0,gy:0,br:0,bt:0,mo:0,mw:.3,sm:.5,bl:.5,...side('r',SIDE),...side('l',SIDE)};
// eyes close and open over a few frames instead of snapping
const shut=(t,...at)=>{let v=1;for(const a of at){const d=Math.abs(t-a);v=Math.min(v,Math.max(0,d/.03-.35))}return Math.min(1,v)};
const wv=(t,p=0)=>Math.sin((t-p)*TAU);
// fingers that follow one another, little finger first
const roll=(t,amp)=>{const v=amp*.16*wv(t);return{c0:SOFT.c0+v*.7,c1:SOFT.c1+v*.85,c2:SOFT.c2+v,c3:SOFT.c3+v,ct:SOFT.ct+v*.4}};
const pose=(o,r={},l={})=>({...REST,...o,...side('r',r),...side('l',l)});

const MOVES={
idle:{name:'Idle',sec:3.2,f(t){const b=wv(t),b2=wv(t,.08),s=wv(t,.25);
  const arm=k=>({a:3+2*b2,o:17+2.5*wv(t,.12),b:16+4*wv(t,.18),o2:9+3*wv(t,.2),w:.05*wv(t,.28),...roll(t+k,.2,.09)});
  return pose({py:-.7+.5*b,px:.9*s,proll:-1.5*s,croll:2.2*s,cpitch:-1+1.2*b2,hx:.25*s,htilt:2.5*wv(t,.33),hy:.45*wv(t,.1),eo:shut(t,.3,.37,.82),gx:K(t,[[.4,0],[.46,-1],[.6,-1],[.66,0]]),br:.5*K(t,[[.4,0],[.47,1],[.6,1],[.68,0]]),sm:.55+.35*b,mw:.3+.25*b2,hnod:2*wv(t,.12)},arm(0),arm(.5))}},

walk:{name:'Walk',sec:.96,f(t){
  const foot=p=>{p=((p%1)+1)%1;return{fx:K(p,[[0,2.3],[.3,1.9],[.72,3.3]]),fz:K(p,[[0,7.5],[.5,-6.8],[.6,-7.2],[.78,0],[.93,8]]),fy:K(p,[[0,.5],[.07,0],[.36,0],[.54,3],[.72,5.6],[.88,2.6]]),
    fp:K(p,[[0,-24],[.09,0],[.34,0],[.55,46],[.7,34],[.88,-20]]),fyaw:8}};
  const arm=p=>{const s=wv(p,-.25),l=wv(p,-.17);return{a:-1-27*s,b:22-15*l,o:15,o2:5,cu:.24,w:.1*wv(p,-.05),pn:.08,...roll(p+.1,.26,.05)}}; // arm opposes its own leg
  const bob=Math.cos(t*2*TAU-.75*Math.PI*1.1);
  return pose({py:-1.5+1.5*-Math.cos((t-.06)*2*TAU),px:-1.5*wv(t,.0),pyaw:-9*Math.cos(t*TAU),proll:-4*wv(t,.02),cyaw:11*Math.cos((t-.03)*TAU),croll:3.4*wv(t,.05),cpitch:3,
    hyaw:-3*Math.cos(t*TAU),htilt:2.6*wv(t,.13),hy:-.8*Math.cos((t-.13)*2*TAU),sq:1-.018*Math.cos((t-.04)*2*TAU),eo:shut(t,.88),br:.45*Math.cos((t-.1)*2*TAU),mo:.2+.2*Math.cos((t-.1)*2*TAU),mw:.45+.2*Math.cos((t-.1)*2*TAU),sm:.8,hnod:-2*Math.cos((t-.12)*2*TAU)},{...foot(t),...arm(t)},{...foot(t+.5),...arm(t+.5)})}},

run:{name:'Run',sec:.6,f(t){
  const foot=p=>{p=((p%1)+1)%1;return{fx:K(p,[[0,1.7],[.3,1.5],[.6,2.8]]),fz:K(p,[[0,6],[.3,-7],[.42,-11],[.6,-7],[.78,6],[.92,9]]),fy:K(p,[[0,.3],[.06,0],[.2,0],[.34,4.5],[.5,13],[.64,13.5],[.8,7.5],[.93,2.6]]),
    fp:K(p,[[0,-10],[.07,0],[.18,6],[.34,58],[.5,82],[.66,48],[.82,-8]]),fyaw:4}};
  const arm=p=>{const s=wv(p,-.22),l=wv(p,-.15);return{a:-4-50*s,b:82-22*l,o:20,o2:-2,cu:.55,pn:.1,...roll(p+.2,.32,.05)}};
  return pose({py:K(t*2,[[0,-1.2],[.16,-2.6],[.62,4.2],[.8,3.2]]),pyaw:-13*Math.cos(t*TAU),proll:-4.5*wv(t,.03),px:-.9*wv(t),ppitch:6,cyaw:17*Math.cos((t-.03)*TAU),croll:3.5*wv(t,.06),cpitch:13,
    hyaw:-5*Math.cos(t*TAU),htilt:2.5*wv(t,.14),hx:0,hy:K(t*2,[[.05,.6],[.28,-1.1],[.72,.9]]),sq:K(t*2,[[.16,.955],[.5,1.045],[.85,1]]),bt:-.75,br:-.35,mo:K(t*2,[[.1,.3],[.45,.75],[.9,.35]]),mw:K(t*2,[[.1,.85],[.45,.45],[.9,.8]]),sm:.25,bl:.9,hnod:K(t*2,[[.1,5],[.5,-4]])},{...foot(t),...arm(t)},{...foot(t+.5),...arm(t+.5)})}},

jump:{name:'Jump',sec:1.5,f(t){
  const Y=t<.3||t>.72?0:(()=>{const u=(t-.3)/.42;return 4*u*(1-u)*23})(),k=(...a)=>K(t,a);
  const cr=k([0,0],[.1,-4],[.22,-9.5],[.3,1],[.5,0],[.72,0],[.79,-9],[.9,.8],[.96,0]);
  const tuck=k([.3,0],[.5,7],[.68,.5],[.72,0]);
  const arm={a:k([0,2],[.2,-52],[.32,10],[.5,0],[.74,0],[.82,18],[.94,2]),o:k([0,16],[.2,18],[.34,138],[.5,150],[.66,112],[.8,38],[.94,15]),o2:k([0,9],[.2,10],[.35,160],[.5,168],[.68,128],[.82,30],[.95,9]),b:k([0,14],[.2,10],[.36,6],[.7,10],[.84,46],[.96,14]),cu:k([0,.17],[.22,.5],[.36,.05],[.7,.08],[.86,.25],[.96,.17]),sp:k([0,.12],[.3,.12],[.42,.95],[.7,.95],[.85,.12]),pn:k([0,0],[.26,0],[.38,1],[.68,1],[.82,0]),st:k([.2,1],[.34,1.08],[.6,1],[.9,1])};
  const air=k([.34,0],[.44,1],[.64,1],[.72,0]);Object.assign(arm,roll(t*3,.3*air,.09));
  const ft={fy:Y+(Y?tuck:0),fx:k([0,4.2],[.28,4.2],[.5,6],[.7,4.2]),fz:k([.3,0],[.5,-2.5],[.68,0]),fp:k([.24,0],[.31,40],[.5,46],[.66,16],[.715,0]),fyaw:18};
  return pose({py:Y+cr,ppitch:k([0,0],[.2,24],[.32,0],[.72,0],[.8,18],[.94,0]),cpitch:k([0,0],[.2,26],[.33,-6],[.6,-3],[.73,4],[.81,20],[.94,0]),sq:k([0,1],[.2,.93],[.31,1.09],[.5,1],[.68,1.05],[.78,.9],[.89,1.03]),
    hsq:k([0,1],[.2,.97],[.32,1.03],[.5,1],[.7,1.02],[.78,.95],[.88,1.02]),hy:k([0,0],[.22,-.3],[.32,-.5],[.5,0],[.7,.1],[.8,-.6],[.92,0]),eo:k([0,1],[.1,1],[.17,.15],[.26,.15],[.31,1.6],[.7,1.6],[.75,0],[.85,0],[.91,1]),eh:k([.38,0],[.42,1],[.62,1],[.66,0]),br:k([0,0],[.2,-.9],[.32,1.5],[.66,1.3],[.79,-.9],[.92,.3]),bt:k([0,0],[.2,-.7],[.32,.3],[.6,0],[.79,-.6],[.92,0]),
    mo:k([0,0],[.24,0],[.33,.75],[.45,1],[.62,.95],[.7,.6],[.77,0],[.95,0]),mw:k([0,.3],[.2,0],[.32,.05],[.44,1],[.6,1],[.69,.1],[.78,.7],[.92,.6]),sm:k([0,.5],[.2,-.5],[.32,0],[.45,.9],[.62,.8],[.7,0],[.79,-.3],[.9,.9]),hnod:k([0,0],[.2,10],[.34,-10],[.55,2],[.7,8],[.8,12],[.92,-3])},{...arm,...ft},{...arm,...ft})}},

wave:{name:'Wave',sec:2.4,f(t){const up=K(t,[[0,0],[.16,1],[.8,1],[.96,0]]),w=Math.sin((t-.16)*5*TAU)*K(t,[[.14,0],[.24,1],[.74,1],[.84,0]]),d=Math.sin((t-.2)*5*TAU)*up;
  return pose({py:-.6+.5*Math.cos((t-.16)*5*TAU)*up*.8,px:-1.5*up,proll:3*up,croll:-7*up-1.3*w,cyaw:0,hx:.2,htilt:7*up+1.6*d,hy:.5*wv(t*2),eh:K(t,[[0,0],[.3,0],[.36,1],[.56,1],[.62,0]]),eo:1+.5*K(t,[[.06,0],[.14,1],[.26,1],[.34,0]])*up,wk:K(t,[[.64,0],[.69,1],[.79,1],[.84,0]]),br:1.1*up*K(t,[[.1,0],[.18,1],[.32,.5],[.8,.3]]),mo:up*K(t,[[.08,.1],[.16,.75],[.23,.25],[.31,1],[.55,.9],[.63,.1],[.8,0]]),mw:mix(.3,K(t,[[.08,.2],[.16,.1],[.23,.8],[.31,1],[.55,1],[.66,.7]]),up),sm:.5+.4*up,hnod:-4*up,hyaw:0},
    {a:2+3*wv(t),o:17+5*up,b:18,o2:10+6*up,w:.1*wv(t*2)},
    {a:mix(2,8,up),o:mix(16,104,up)+4*w,o2:mix(9,146,up)+24*w,b:mix(14,0,up),pn:K(t,[[.04,0],[.16,1],[.8,1],[.92,0]]),sp:.12+.75*up,cu:mix(.17,.03,up),w:-.3*d,...roll(t*5,.34*up,.08)})}},

dance:{name:'Dance',sec:1.92,f(t){ // step-touch, twice as many bounces as steps
  const s=wv(t),sl=wv(t,.05),b=Math.cos(t*4*TAU),lift=p=>Math.max(0,Math.sin((t-p)*TAU))**2;
  const arm=(q)=>{const k=wv(t*2,q),m=wv(t*2,q+.07);return{a:30+26*k,o:34+10*wv(t,q/2),b:72-24*m,o2:10+14*wv(t,q/2+.05),cu:.42,sp:.15,pn:.2,...roll(t*2-q,.5,.06)}};
  const lr=lift(0),ll=lift(.5);
  return pose({px:4.2*s,py:-2.6-1.5*b,pyaw:9*s,proll:-5*s,croll:9*sl,cyaw:-14*wv(t*2,.03),cpitch:4,htilt:9*wv(t,.1),hx:.5*wv(t,.1),hy:-.9*Math.cos((t-.04)*4*TAU),sq:1-.03*b,hyaw:12*wv(t,.06),
    eh:K(t,[[.12,0],[.16,1],[.34,1],[.38,0],[.9,0]]),wk:K(t,[[.64,0],[.68,1],[.82,1],[.86,0]]),br:.7*Math.cos((t-.05)*4*TAU),mo:.42+.42*Math.cos((t-.06)*4*TAU),mw:.5+.5*wv(t*2,.1),sm:.75,bl:.8,hnod:-5*Math.cos((t-.06)*4*TAU)},{...arm(0),fx:6.6-8*lr,fy:3.2*lr*(1-lr)*2.6+.6*lr,fp:30*lr,fyaw:18,fz:1.5*lr},{...arm(.5),fx:6.6-8*ll,fy:3.2*ll*(1-ll)*2.6+.6*ll,fp:30*ll,fyaw:18,fz:1.5*ll})}},

cheer:{name:'Cheer',sec:1.28,f(t){const p=t*2,pump=q=>{const v=K(t,[[0+q,0],[.14+q,1],[.3+q,.94],[.5+q,0]].map(([a,b])=>[a%1,b]).sort((x,y)=>x[0]-y[0]));return v};
  const hop=Math.max(0,Math.sin((p%1-.18)/.64*Math.PI))*((p%1)>.18&&(p%1)<.82?1:0),cr=K(p,[[0,-4],[.18,0],[.5,0],[.82,0],[.92,-3.4]]);
  const arm=v=>({a:mix(20,6,v),o:mix(42,152,v),o2:mix(60,174,v),b:mix(78,0,v),cu:mix(.75,.06,Math.min(1,v*1.3)),sp:.12+.8*v,pn:mix(.4,1,v),...roll(t*4,.16*v,.1),st:mix(1,1.1,v)}),A=pump(0),B=pump(.5),sg=A-B;
  return pose({py:hop*9.5+cr*1.2,croll:-6*sg,proll:3*sg,cyaw:8*sg,htilt:-6*(pump(.04)-pump(.54)),hy:K(p,[[.05,-1.1],[.3,-.4],[.7,1.1]]),sq:K(p,[[.02,.94],[.25,1.05],[.5,1],[.75,1.04]]),hsq:K(p,[[.03,.94],[.28,1.05],[.5,1],[.75,1.03]]),eh:1,br:K(p,[[.02,.1],[.3,1.3],[.8,.7]]),mo:K(p,[[.02,.45],[.22,1],[.6,.9],[.86,.55]]),mw:K(p,[[.02,.7],[.25,1],[.8,.85]]),sm:1,bl:1,hnod:K(p,[[.03,7],[.3,-8],[.75,0]])},
    {...arm(A),fx:5,fy:hop*(9.5+2.4*A),fp:30*hop,fyaw:16,fz:-2*hop*A},{...arm(B),fx:5,fy:hop*(9.5+2.4*B),fp:30*hop,fyaw:16,fz:-2*hop*B})}},

fingers:{name:'Fingers',sec:4.8,f(t){ // roll, roll, fold one at a time, pop open, wiggle
  const sh=(d)=>{const fold=i=>K(t,[[0,0],[.4+i*.045,0],[.45+i*.045,1],[.66+i*.004,1],[.7+i*.004,-.1],[.74,0]]);
    const a=K(t,[[0,1],[.34,1],[.4,0],[.74,0],[.8,1]]),o={};[3,2,1,0].forEach((f,j)=>{o['c'+f]=fold(j)+a*(.42+.5*wv(t*5,j*.13+d))});o.ct=fold(4)+a*(.2+.35*wv(t*5,.6+d));return o};
  const pop=K(t,[[0,0],[.64,0],[.7,1],[.8,0]]),fl=.5*wv(t*2);
  const arm=d=>({a:16,o:38+5*wv(t,.1)+12*pop,b:28,o2:158+4*wv(t*2,d)-8*pop,pn:1,cu:0,sp:1,w:.1*wv(t*2,.2+d),...sh(d)});
  return pose({py:-.8+.5*wv(t*5)-1.2*K(t,[[.4,0],[.62,1],[.7,-1],[.8,0]]),px:.8*wv(t),croll:2*wv(t),htilt:6*wv(t,.06)*(1-pop),hy:.5*wv(t*5,.12)+.6*pop,hyaw:10*wv(t*2,.05),gx:K(t,[[0,0],[.05,-1],[.15,-1],[.2,1],[.3,1],[.36,0]]),gy:-K(t,[[.38,0],[.44,1],[.58,1],[.64,0]]),eo:mix(shut(t,.18,.35),1.6,K(t,[[.66,0],[.7,1],[.74,1],[.78,0]])),eh:K(t,[[.74,0],[.78,1],[.9,1],[.94,0]]),
    mo:K(t,[[0,.1],[.1,.25],[.2,.1],[.3,.25],[.4,0],[.45,.3],[.47,.05],[.5,.3],[.52,.05],[.55,.3],[.57,0],[.64,0],[.7,1],[.88,.85],[.96,.1]]),mw:K(t,[[0,.5],[.36,.4],[.44,0],[.66,0],[.72,.3],[.8,1],[.94,.5]]),sm:K(t,[[0,.6],[.38,.5],[.46,0],[.66,0],[.78,1]]),br:K(t,[[0,.3],[.36,.3],[.45,-.5],[.64,-.6],[.7,1.5],[.86,.7]]),bt:K(t,[[0,0],[.38,0],[.46,-.4],[.64,-.4],[.7,0]]),hnod:K(t,[[0,0],[.36,0],[.5,7],[.64,8],[.7,-8],[.84,0]]),sq:1+.03*pop},arm(0),arm(.06))}},

faces:{name:'Faces',sec:9.6,f(t){ // smile, laugh, gasp, sad, cross, wink, sleepy: each eases into the next
  const F=[{sm:.9,mw:.7,br:.4},{eh:1,mo:1,mw:1,sm:1,br:1,bl:1},{eo:1.7,br:1.7,mo:.85,mw:0,sm:0},{bt:1.2,br:.3,sm:-1,mw:.35,eo:.9,gy:-1},{bt:-1.3,br:-.7,sm:-.7,mw:.6,mo:.35,bl:1},{wk:1,sm:1,mw:.9,mo:.5,br:.8},{eo:.5,br:-.3,mo:.7,mw:.2,sm:0,bt:.4}],
    B={sm:.5,mw:.3,br:0,bt:0,eh:0,mo:0,eo:1,gy:0,wk:0,bl:.5},n=F.length,i=Math.floor(t*n)%n,u=t*n-i,e=Math.min(1,u/.2),o={};
  const ease=e<1?1-Math.cos(e*Math.PI*1.5)*(1-e)**1.4:1,pv=F[(i+n-1)%n];for(const k in B)o[k]=mix(pv[k]??B[k],F[i][k]??B[k],k=='eh'||k=='wk'||k=='eo'?e:ease);
  const ha=wv(t*n*4),laugh=i==1?e:0,hit=e<1?Math.sin(e*Math.PI):0,sad=i==3?e:i==4?1-e:0,yawn=i==6?e:0;
  o.mo*=i==1?.85+.15*ha:i==6?Math.max(.08,Math.sin(Math.min(1,u*1.15)*Math.PI)):1;if(i==6)o.eo=mix(.6,.1,Math.sin(u*Math.PI));if(i!=6&&i!=1&&i!=5)o.eo*=shut(u,0,.62);
  return pose({...o,py:-.7+.9*laugh*ha-1.6*hit*.6-.8*sad,cpitch:8*sad-5*yawn-3*laugh,hnod:9*sad-7*yawn-5*laugh+4*laugh*ha+(i==2?-5*e:0)+(i==4?5*e:0),htilt:(i==5?9*e:0)+2*wv(t*3),hy:.5*laugh*ha+(i==2?.8*e:0),hsq:1-.06*hit+(i==2?.05*e:0),croll:i==5?-4*e:0},
    {...roll(t*6,.25,.08),a:4+(i==4?10*e:0),o:16+(i==2?14*e:0),o2:9+(i==2?14*e:0),cu:i==4?.75*e+.17:.17,sp:i==2?.5:.12},{...roll(t*6+.5,.25,.08),a:4+(i==4?10*e:0),o:16+(i==2?14*e:0),o2:9+(i==2?14*e:0),cu:i==4?.75*e+.17:.17,sp:i==2?.5:.12})}},

turn:{name:'Spin',sec:4.8,f(t){const u=MOVES.idle.f(t*1.5%1);return{...u,yaw:t*360,eo:shut(t,.05,.94),gx:0,br:0,rfx:3.4,lfx:3.4}}},
};
// One move for every power: pull the arm back, throw it straight out, hold, relax. At the ground, or level at somebody.
const castPose=(t,level)=>{const k=(...a)=>K(t,a),out=k([0,0],[.14,0],[.235,1],[.68,1],[.84,0]),wind=k([0,0],[.15,1],[.225,0]),hum=out*Math.sin(t*2.6*9*TAU);
  return pose({yaw:level?72:62,py:-.8-2.6*wind-2.4*out+.12*hum,pz:-1.2*wind+1.4*out,cyaw:-18*wind+13*out,ppitch:3*out,cpitch:-3*wind+(level?5:12)*out,hyaw:-9*out+12*wind,hnod:(level?0:9)*out,br:-1*out,eo:shut(t,.9),sm:.5,mw:.35},
    {a:mix(mix(2,-44,wind),level?84:64,out),o:mix(16,3,out),o2:mix(9,2,out),b:mix(mix(14,70,wind),0,out),cu:mix(mix(.17,.75,wind),-.04,out),sp:.12+.95*out,pn:.3*out,pm:out,c0:mix(SOFT.c0,0,out)+.04*hum,c1:mix(SOFT.c1,.02,out),c2:mix(SOFT.c2,.04,out)-.04*hum,c3:mix(SOFT.c3,.05,out)+.05*hum,ct:mix(SOFT.ct,-.05,out),st:1+.05*out,w:.05*hum,fz:-2.5*out,fx:4.6},
    {a:mix(3,-22,out),o:mix(16,22,out),b:mix(14,34,out),cu:mix(.17,.45,out),fz:5.5*out,fx:4.6})};
const mirror=P=>{const o={...P};for(const n in SIDE){o['r'+n]=P['l'+n];o['l'+n]=P['r'+n]}for(const n of['yaw','px','pyaw','proll','cyaw','croll','hyaw','htilt','hx','gx'])o[n]=-P[n];return o};
MOVES.power={name:'Power',sec:2.6,f:t=>castPose(t,0)};MOVES.power2={name:'Power',sec:2.6,hide:1,f:t=>castPose(t,1)};
MOVES.hit={name:'Power',sec:2.6,hide:1,f(t){const h=K(t,[[0,0],[.37,0],[.44,1],[.7,.85],[.84,0]]),w=h*Math.sin(t*2.6*5*TAU);return pose({yaw:-62,py:-.8-1.8*h,pz:-1.6*h,ppitch:-5*h,cpitch:-7*h,cyaw:3*w,eo:shut(t,.12,.43),sm:.35,br:1.2*h,mo:.9*h,mw:.3},{a:3+26*h+5*w,o:16+20*h,b:14+34*h,fz:-4*h},{a:3+20*h-5*w,o:16+24*h,b:14+30*h,fz:3*h})}};
function blendPose(a,b,k){const o={};for(const n in b)o[n]=mix(a[n],b[n],k);return o}
// Bounce: each move is run through soft springs until it repeats, then stored as a loop.
// The body dips deeper, stretches going up, squashes on contact, and arms, chest and head swing a little past each pose and settle.
// Feet are left alone, so they stay planted.
// Faces stay calm: small smiles, soft brows, blinks. Only the Faces move is allowed a bit more.
for(const id in MOVES){const f=MOVES[id].f,q=id=='faces'?.6:.3;MOVES[id].f=t=>{const P=f(t);P.mo=Math.min(.5,P.mo*(q+.15));P.mw=.3+(P.mw-.3)*q;P.sm=.35+(P.sm-.35)*q;P.br*=q;P.bt*=q;P.eo=P.eo>1?1+(P.eo-1)*q*.5:P.eo;P.eh=0;if(id!='faces')P.wk=0;P.gx*=.6;P.hnod*=.7;P.htilt*=.75;return P}}
const DIP={power:1,power2:1,hit:1,idle:1.9,walk:1.35,run:1.2,jump:1,wave:1.7,dance:1.35,cheer:1,fingers:1.6,faces:1.6,turn:1};
const SPRING={a:[5,.5],o:[4.6,.5],o2:[4,.45],b:[4.4,.48]},LEAN={cyaw:[5,.55],croll:[4.4,.5],proll:[5,.6],cpitch:[4.6,.5],htilt:[3.6,.42],hnod:[4,.45]};
for(const id in MOVES){const M=MOVES[id],N=Math.max(48,Math.round(M.sec*60)),raw=Array.from({length:N},(_,i)=>M.f(i/N)),dt=M.sec/N,key=(n,g)=>{const o=raw.map(p=>p[n]);return g?o.map(g):o};
  const out=raw.map(p=>({...p})),put=(n,v)=>v.forEach((x,i)=>out[i][n]=x);
  const spring=(v,[hz,z])=>{const w=hz*TAU,o=[];let x=v[0],s=0;const loops=Math.ceil(1.5/M.sec)+1,h=dt/4;for(let i=0;i<N*(loops+1);i++){const a=v[i%N],b=v[(i+1)%N];for(let j=0;j<4;j++){s+=((a+(b-a)*j/4-x)*w*w-2*z*w*s)*h;x+=s*h}if(i>=N*loops)o[(i+1)%N]=x}return o};
  const py=key('py'),top=Math.max(...py),dip=py.map(v=>top-(top-v)*DIP[id]);put('py',dip);
  // stretch with speed, squash as it turns round at the bottom
  const vel=dip.map((_,i)=>(dip[(i+1)%N]-dip[(i+N-1)%N])/(2*dt));
  const sq=spring(key('sq').map((v,i)=>1+(v-1)*1.45+Math.max(-.035,Math.min(.045,Math.abs(vel[i])*.00045-.008))),[6,.5]);put('sq',sq.map(v=>Math.max(.86,Math.min(1.12,v))));
  put('hsq',key('hsq').map((v,i)=>Math.max(.95,Math.min(1.05,1+(v-1)+(sq[i]-1)*.2))));
  for(const n in LEAN)put(n,spring(key(n),LEAN[n]));
  for(const s of'rl')for(const n in SPRING)put(s+n,spring(key(s+n),SPRING[n]));
  // hands trail behind the arm: the wrist drags, then the fingers follow one after another, index first
  if(id!='fingers')for(const s of'rl'){const arm=out.map(p=>p[s+'a']+.6*p[s+'b']+.8*p[s+'o2']),v=arm.map((_,i)=>(arm[(i+1)%N]-arm[(i+N-1)%N])/(2*dt)),lim=(k,m)=>v.map(x=>Math.max(-m,Math.min(m,x*k)));
    const wr=spring(lim(-.0007,.3),[5,.45]);put(s+'w',key(s+'w').map((x,i)=>x+wr[i]));
    ['ct','c0','c1','c2','c3'].forEach((n,j)=>{const d=spring(lim(.0004,.13),[6-j*.55,.5]);put(s+n,key(s+n).map((x,i)=>x+d[i]*(1-.8*raw[i][s+'pm'])))})}
  M.f=t=>{const u=((t%1)+1)%1*N,i=Math.floor(u)%N,k=u-Math.floor(u),A=out[i],B=out[(i+1)%N],o={};for(const n in A)o[n]=A[n]+(B[n]-A[n])*k;if(id=='turn')o.yaw=t*360;return o}}

// webs leave the wrist: the hand bends back, the middle and ring fingers fold onto the palm, the rest stay out
const webHand=(P,s='r')=>{const u=Math.max(0,Math.min(1,P[s+'pm'])),k=u*u*(3-2*u),o={...P};for(const[n,v]of[['c0',-.03],['c1',.86],['c2',.86],['c3',-.03],['ct',-.1]])o[s+n]=mix(P[s+n],v-P[s+'cu'],k);o[s+'sp']=mix(P[s+'sp'],.75,k);o[s+'pm']=0;o[s+'wu']=k;o[s+'w']=P[s+'w']*(1-k);return o};
// The outline stays on the big pixels. Everything inside it is coloured again on pixels SS times smaller, in small steps of light.
/* what is sewn on a top, on the fine pixels of its cloth: u counts from the middle of the front, v up from the hips (shoulders 28, waist 14). Gives [what, how much lighter]:
   0 the cloth itself, 1 metal, 2 white, 3 the trim. So a zipper bends, folds and turns with whoever wears it */
function sewn(T,u,v){const a=u<0?-u-1:u,lo=T.zipTo!=null?17:T.len?-99:T.rim===0?6:(T.lo??2)*2.3+5;
  if(T.tee){const w=3+Math.max(0,v-8)*.1+(v>22?(v-22)*.7:0);if(a<w)return[2,a>w-1.5?-.8:0];if(a<w+1.5)return[0,a<w+.5?-1.3:.5]}
  if(T.lapel){const w=(v-15)*.55;if(v>15&&a<w)return[2,a>w-1.5?-1:-.2];if(v>11&&a<w+4.5&&a>=Math.max(0,w)&&a<(v-11)*1.1)return a>w+3.4||v<12?[3,-1.2]:[3,.3];if(v<=14&&u==0)return[0,-1.3]}
  if(T.zip&&!T.hood&&v<30&&v>lo||T.zip&&T.hood&&v<25&&v>lo){if(a<1)return[1,(v&1)?(u<0?-1.6:.2):(u<0?.2:-1.6)];if(a==1)return[0,-1]}
  if(T.biker){const c=Math.round((v-9)*.5)-3,d=u-c;if(v>6&&v<25){if(d==0||d==1)return[1,((v+d)&1)?-1.6:.3];if(d==-1)return[0,-1.2]}if(v>9&&v<12&&a>7&&a<13)return[1,(a&1)?-1.4:0]}
  if(T.strings){if((a==3)&&v>15&&v<26)return[2,0];if((a==3||a==4)&&v>12&&v<=15)return[2,-.5];if(a==4&&v>15&&v<25)return[0,-.8]}
  if(T.pocket&&v>5&&v<17){const e=Math.round(13-Math.max(0,v-9)*.75);if(v==16){if(a<8)return[0,-1.5]}else if(v==15&&a<7)return[0,.6];else if(a==e&&v<16)return[0,-1.5];else if(a==e-1)return[0,.5]}
  if(T.handp&&v>6&&v<14){const e=Math.round(14-(v-6)*.5);if(a==e)return[0,-1.7];if(a==e+1)return[0,.5]}
  if(T.chestp&&a>4&&a<13&&v>14&&v<23){if(v==22||v==19&&T.chestp>1||T.chestp>1&&v<22&&(a==5||a==12)||v==15&&T.chestp>1)return[0,-1.3];if(v==18&&(a==8||a==9)&&T.chestp>1)return[1,0];if(v==21)return[0,.5]}
  if(T.chestp>1&&a==14&&v<19&&v>6)return[0,-.9];
  if(T.dots){const x=T.lapel?u+1:u;if(v>(T.lapel?4:6)&&v<(T.lapel?13:27)&&(x==0||x==1)&&((v%5)+5)%5<2)return[T.bib?1:2,((v%5)+5)%5==0?-1.2:0];if(!T.lapel&&!T.bib&&(u==-2||u==4)&&v>lo&&v<28)return[0,-.9]}
  if(T.corset){const t=T.over?19:22,b=T.over?8:5;if(v>b&&v<t){const q=((v%6)+6)%6,x=q<3?q+.5:5.5-q,y=4-q*1.35;if(a==4)return q==0||q==3?[1,0]:[0,-1];if(a<4){if(Math.abs(u+.5-(q-2.5)*1.3)<.7||Math.abs(u+.5+(q-2.5)*1.3)<.7)return[T.over||T.two?2:3,T.two?0:1.4];return[0,-1.5]}}if(!T.over&&v>=22&&v<=24)return[3,v==22?-.8:.9]}
  return null}
// fabrics. They are laid on the body, so they move along with it. L1 is the light, U and V are threads, w how far along an arm or a leg
const h2=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
function clothLight(f,L1,U,V,w,p){const k=f=='shine'?1.55:f=='leather'?1.5:f=='satin'?1.35:f=='velvet'?.8:1.12,l=3.15+(L1-3)*k;let c=Math.round(l*2)/2;
  if(p>=4&&p<=7&&f!='shine'&&f!='sequin'&&f!='puffer'){const q=w%1,e=w<1?w-1:w-1;if(Math.abs(e)<.3&&f!='rib')c+=Math.sin(e*26+U*.35)>.72?-.5:0} // creases at the knee and the elbow
  if(f=='knit')c+=(V%4<2?U%4==0:U%4==2)?-.55:(V%4<2?U%4==2:U%4==0)?.2:0;else if(f=='rib')c+=U%3==0?-.6:0;else if(f=='denim')c+=(U+V)%4==0?-.4:(U+V)%4==2&&h2(U,V)>.6?.3:0;else if(f=='cord')c+=U%4==0?-.6:U%4==2?.2:0;
  else if(f=='fleece')c+=h2(U,V)>.86?-.4:h2(V,U)>.9?.25:0;else if(f=='twill')c+=(U+(V>>1))%6==0?-.3:0;else if(f=='canvas')c+=U%4==0&&V%2==0?-.25:0;else if(f=='shine')c=c>4.1?5:c;
  else if(f=='leather'){c=c>4?5:c<2.6?c-.5:c;if(h2(U>>1,V)>.93)c-=.4}else if(f=='velvet')c+=(L1<2.7?.9:L1>3.9?-.7:-.2)+(h2(U,V)>.8?.3:0);else if(f=='sequin'){const e=(V>>1)%2?1:0,r=h2(U+e>>1,V>>1);c+=(U+e)%2==0&&V%2==0?(r>.72?2:.5):r>.5?-.5:-.15}
  else if(f=='quilted')c+=(U+V)%8==0||(U-V+800)%8==0?-.9:(U+V)%8==4&&(U-V+800)%8==4?.4:0;else if(f=='bone'){const q=(U+2)%8;c+=q==0?-1.1:q==1?.5:q==7?-.3:0}else if(f=='puffer'){const q=((V%13)+13)%13;c=3.3+(L1-3)*1.2+(q==0?-1.9:q==1?.9:q<5?.6:q>10?-.9:q>8?-.4:0)+(h2(U>>2,Math.floor(V/13))>.8&&q>9?-.4:0)}else if(f=='tweed')c+=h2(U,V)>.7?-.5:h2(V+9,U)>.75?.45:0;
  return Math.max(1,Math.min(5,c))}
const sb=new Float32Array(W*H),s2=new Float32Array(W*H);
function compose(out,buf,SS,fine,L){const OW=W*SS,xy=(v)=>Math.floor(v)+.5,o32=new Uint32Array(out.buffer),b32=new Uint32Array(buf.buffer);
  const same=(i,j)=>kd[j]==1&&mt[j]==mt[i]&&(pt[j]==pt[i]||(pt[i]<20&&pt[j]<20&&Math.abs(zb[j]-zb[i])<1.3));
  for(let i=0;i<W*H;i++)if(tw[i]==3&&mt[i]>0&&zb[i]>-1e8)tu[i]=((Math.atan2(tu[i],tz[i])/TAU+1.5)%1)*48;
  sb.set(sm);for(let q=0;q<2;q++){for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;if(kd[i]!=1)continue;let a=sb[i]*2,w=2;for(const j of[i-1,i+1,i-W,i+W])if(same(i,j)){a+=sb[j];w++}s2[i]=a/w}for(let i=0;i<W*H;i++)if(kd[i]==1)sb[i]=s2[i]}
  const R=L.R,h=draw.head,ck=cheekOf(L.skin[4]),pack=c=>(255<<24|Math.round(c[2])<<16|Math.round(c[1])<<8|Math.round(c[0]))>>>0;
  // every tone is mixed once
  const PT=L.pat||{},FAB=L.fab||{};
  const C0=new Map(),limbSkin=(v,a)=>{const k=Math.round(v*4)*10+a*4;let c=C0.get(k);if(c===undefined){const t=Math.round(v*4)/4,j=Math.min(4,Math.floor(t)),b=mix3(R[0][j],R[0][j+1],t-j);C0.set(k,c=pack(mix3(b,hueL(b,HUE),a)))}return c};
  const C1=new Map(),body=(m,v)=>{const k=m*100+Math.round(v*5);let c=C1.get(k);if(c===undefined){const t=Math.round(v*5)/5,a=Math.min(4,Math.floor(t));C1.set(k,c=pack(mix3(R[m][a],R[m][a+1],t-a)))}return c};
  const C2=new Map(),skin=(l,a)=>{const q=Math.round(l/5),k=q*10+Math.round(a*4);let c=C2.get(k);if(c===undefined){const b=skinAt(L.skin,q*5);if(a){c=mix3(b,cheekOf(b),a)}else c=b;C2.set(k,c=pack(c))}return c};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,K=fine||kd[i]==2?kd[i]:0;
    if(kd[i]==3){for(let b=0;b<SS;b++)for(let a=0;a<SS;a++){const q=((y*2+(b*2/SS|0))*W*2+x*2+(a*2/SS|0));o32[(y*SS+b)*OW+x*SS+a]=pack(hcol[q]||hcol[q^1]||hcol[q+(b?-1:1)*W*2]||L.hc[2])}continue}
    const pa=PT[mt[i]]&&b32[i]>>>24&&kd[i]!=2&&!hm[i]&&mt[i]>=0?PT[mt[i]]:0;
    if(!K){const c=b32[i];for(let b=0;b<SS;b++)o32.fill(c,(y*SS+b)*OW+x*SS,(y*SS+b)*OW+(x+1)*SS);continue}
    for(let b=0;b<SS;b++)for(let a=0;a<SS;a++){const u=fine?(a+.5)/SS:.5,v=fine?(b+.5)/SS:.5;let c;
      if(K==2){const Yf=(h.Y-1-y)*2+1-b,Xf=(x-h.X)*2+a,vy2=Yf+Math.round((Xf-23.5)*h.tn*.8),vx2=Math.round((Xf-Math.round((vy2-5)*h.tn)-24)*h.SX+24),ry=h.n*2-1-Math.round(vy2/h.sq),ft=vx2>=0&&vx2<48&&ry>=0&&ry<40?FINE[ry*48+vx2]:0;if(ft&&ft!=CHK&&ft!=CH2){o32[(y*SS+b)*OW+x*SS+a]=pack(h.fc[ft]);continue}const xx=x+u-h.X,yy=h.Y-(y+v),vy=yy-(xx-12)*h.tn*.8,vx=xx-(vy-2.5)*h.tn,sy=h.n-vy/h.sq,sx=(vx-12)*Math.sqrt(h.sq)+12;{const X2=x+.5-h.X,Y2=h.Y-(y+.5),v2=Y2-(X2-12)*h.tn*.8,w2=X2-(v2-2.5)*h.tn;c=skin(skinLum(sx,sy,h.ya),ft==CHK?1:ft==CH2?.5:0)}}
      else{const X=u<.5?-1:1,Y=v<.5?-W:W,fx=Math.abs(u-.5),fy=Math.abs(v-.5),s0=sb[i],A=same(i,i+X)?sb[i+X]:s0,B=same(i,i+Y)?sb[i+Y]:s0,D=same(i,i+X+Y)?sb[i+X+Y]:(A+B)/2;const L1=(s0*(1-fx)+A*fx)*(1-fy)+(B*(1-fx)+D*fx)*fy,FB=FAB[mt[i]],gar=mt[i]&&(mt[i]<6||mt[i]==9||mt[i]==10||mt[i]==11);let cl=L1;if(gar){const U=tu[i]+(a*.5-.25),V=tv[i]-(b*.5-.25);cl=clothLight(FB,L1,Math.floor(U*2+400),Math.floor(V*2+400),tw[i],pt[i]);const se=mt[i]!=9&&mt[i]!=2&&mt[i]!=3&&mt[i]!=4&&mt[i]<9&&tw[i]==3&&(pt[i]==2||pt[i]==8)&&L.top?sewn(L.T,Math.floor((tu[i]-24)*2)+a,Math.floor(tv[i]*2)+1-b):0;if(se){const q=se[0]==1?SILVER:se[0]==2?WHITER:se[0]==3?R[5]:pa&&pa(Math.floor(tu[i]*2)+a,Math.floor(-tv[i]*2)+b)||R[mt[i]],v=Math.max(.6,Math.min(5,(se[0]==0?cl:se[0]==1?3.6:L1)+se[1])),j=Math.min(4,Math.floor(v));o32[(y*SS+b)*OW+x*SS+a]=pack(mix3(q[j],q[j+1],v-j));continue}}if(pa){const q=pa(Math.floor(tu[i]*2)+a,Math.floor(-tv[i]*2)+b)||R[mt[i]],j=Math.min(4,Math.floor(cl)),t=Math.round((cl-j)*5)/5;c=pack(mix3(q[j],q[j+1]||q[j],t))}else c=mt[i]==0&&hu[i]>0?limbSkin(cl,huAt(i)):body(mt[i],cl)}
      o32[(y*SS+b)*OW+x*SS+a]=c}}}

// ---------------- the wardrobe: every piece in DIITO, cut for the space age. Names are the ones saved on people's DIITOs, so nobody loses what they wear
const HAIR={Buzz:'buzz',FlatTop:'flat',Pixie:'pixie',Undercut:'under',SlickBack:'slick',Pompadour:'pomp',Spikes:'spikes',Mohawk:'crest',Frohawk:'frohawk',Mullet:'mullet',Bowl:'bowl',Fringe:'bangs',Curl:'one',Curtain:'curtain',Bob:'sharp',Flip:'flip',Wolf:'shag',Long:'long',Hime:'sleek',Wave:'waves',Ringlets:'ringlets',Curls:'curls',BigCurls:'bigcurls',Afro:'cloud',HighPuff:'highpuff',Puffs:'puffs2',Twists:'twists',Locs:'locs',LongLocs:'longlocs',Cornrows:'cornrows',Braids:'braids',LongBraid:'longbraid',SideBraid:'sidebraid',CrownBraid:'crown',Pony:'hightail',SidePony:'sidepony',TwinTails:'twins',Pigtails:'pigtails',Knot:'knot',MessyBun:'messybun',Buns:'orbs',Mane:'mane',ForeheadCurl:'fcurl',Beehive:'hive',Loops:'loops',Bubbles:'bubble',Swoop:'swept',ThickLocs:'thicklocs',LocBun:'locbun',BoxBraids:'boxbraids',DutchBraids:'dutch',JumboBraid:'jumbo',MozowO:'mop',MozowII:'quiff'};
/* tops. sl: sleeve, 1 to the elbow and 2 to the wrist. pf: how puffy. lo, hi: where it ends below and above. len: a skirt or coat below it, fl: how wide that gets, open: a gap in front.
   legs: trousers in one piece. two: trims in a second color, otherwise a shade of the same cloth. arm: 12 is a white shirt under it */
const TOP={
 Tee:{pad:.5,sl:.62,ring:1,lo:0.9,rim:1.5},BigTee:{pad:1,sl:1.05,pf:.55,ring:1,lo:0.4,rim:0.6},CropTee:{rim:0,pad:.4,sl:.6,lo:3.3,ring:1},LongSleeve:{pad:.4,sl:2,ring:1,lo:0.9,rim:1.5},Ringer:{pad:.5,sl:.62,ring:1,cuff:1,two:1,lo:0.9,rim:1.5},Tank:{pad:.15,sl:0},Cami:{rim:0,pad:.1,sl:0,hi:4.5,strap:5},Tube:{rim:0,pad:.15,sl:0,hi:4.4,lo:2.6},OffShoulder:{pad:.3,sl:1.9,cold:.28,hi:4.9,pf:.15,cuff:1},Jersey:{pad:.8,sl:.9,pf:.35,side:1,ring:1,two:1,lo:0.3,rim:0.4},Polo:{pad:.45,sl:.65,cuff:1,ring:1,collar:1,dots:1,lo:0.8,rim:1.4},
 Hoodie:{pad:.95,band:1,sl:2,pf:.65,hood:1,cuff:1,pocket:1,strings:1,lo:0.5,rim:1},ZipHoodie:{pad:.95,band:1,sl:2,pf:.65,hood:1,cuff:1,zip:1,strings:1,handp:1,lo:0.5,rim:1},CropHoodie:{rim:0,pad:.7,sl:2,pf:.55,lo:3,hood:1,cuff:1,strings:1},Crewneck:{pad:.85,band:1,sl:2,pf:.55,cuff:1,ring:1,lo:0.5,rim:1},Sweater:{pad:.95,band:1,sl:2,pf:.5,cuff:1,ring:1,lo:0.5,rim:1},Cardigan:{pad:.75,band:1,sl:2,pf:.45,tee:1,cuff:1,lo:0.4,rim:0.8},KnitVest:{pad:.5,band:1,sl:2,arm:12,pf:.1,ring:1,lo:0.9,rim:1.6},
 Turtleneck:{pad:.5,band:1,sl:2,nk:1,cuff:1,lo:0.9,rim:1.6},TurtleneckO:{rim:0,pad:0,sl:2,nk:1,logo:'O',two:1},TurtleneckII:{rim:0,pad:0,sl:2,nk:1,logo:'II',two:1},
 Shirt:{pad:.5,sl:2,center:0,collar:1,cuff:1,dots:1,lo:0.5,rim:0.8},Flannel:{pad:.75,sl:2,pf:.35,tee:1,collar:1,cuff:1,print:'Plaid',lo:0.2,rim:0.3},Hawaiian:{pad:.7,sl:.9,pf:.35,collar:1,dots:1,print:'Floral',lo:0.4,rim:0.6},PuffBlouse:{sl:.72,ball:2,ring:1,peplum:1,cuff:1},
 Puffer:{pad:1,band:1,sl:2,pf:1.15,quilt:1,stand:1,zip:1,cuff:1,lo:0.8,rim:1.5},PufferVest:{pad:1,band:1,sl:2,arm:12,pf:.6,quilt:1,stand:1,zip:1,lo:0.8,rim:1.5},LeatherJacket:{pad:.7,rim:2.6,sl:2,pf:.35,lo:2,lapel:1,collar:1,biker:1,cuff:1},DenimJacket:{pad:.8,band:1,sl:2,pf:.35,lo:2.1,collar:1,dots:1,chestp:2,cuff:1},Varsity:{pad:.85,band:1,sl:2,pf:.55,arm:5,dots:1,ring:1,cuff:1,two:1,lo:0.8,rim:1.5},Bomber:{pad:.95,band:1,sl:2,pf:.8,stand:1,zip:1,cuff:1,lo:0.9,rim:1.7},TrackJacket:{pad:.7,band:1,sl:2,pf:.4,zip:1,stand:1,stripe:1,cuff:1,two:1,lo:0.8,rim:1.4},CropTrack:{rim:0,pad:.5,sl:2,pf:.35,lo:3,zip:1,zipTo:0,stand:1,cuff:1,two:1},Blazer:{pad:.6,sl:2,pf:.3,lo:.8,lapel:1,collar:1,dots:1,peplum:1,tee:0},Coat:{pad:.9,sl:2,pf:.5,lo:0,lapel:1,collar:1,len:13,fl:3.2,open:.16,belt:1,cuff:1,dots:1},TeddyCoat:{pad:1.3,sl:2,pf:.9,lo:0,lapel:1,collar:1,len:9,fl:2.8,open:.14,cuff:1},Raincoat:{pad:.8,sl:2,pf:.6,lo:0,len:8.5,fl:4.4,hood:1,dots:1,cuff:1},Poncho:{sl:0,poncho:1,ring:1},
 Corset:{rim:0,pad:.3,sl:0,hi:4.9,lo:1.7,cinch:1,corset:1},LaceCorset:{rim:0,pad:.3,sl:0,hi:4.9,lo:1.7,cinch:1,corset:1,strap:5,peplum:1,two:1},CorsetBlouse:{pad:.35,sl:1.9,cold:.2,hi:5.2,pf:.4,cinch:1,over:1,corset:1,cuff:1,two:1},
 Dress:{pad:.4,sl:.55,lo:0,len:10.5,fl:4.4,ring:1,belt:1},SlipDress:{rim:0,pad:.1,sl:0,hi:4.5,strap:5,lo:0,len:13,fl:2.2},SunDress:{pad:.2,sl:0,hi:4.9,strap:5,lo:0,len:11,fl:5.6,tiers:0,hem:.1,cinch:1},CorsetDress:{pad:.3,sl:0,hi:4.9,lo:0,len:10.5,fl:6.4,cinch:1,corset:1,tiers:3},SweaterDress:{pad:.8,sl:2,pf:.4,lo:0,len:8.5,fl:1.6,nk:1,cuff:1,hem:.1},PartyDress:{pad:.2,sl:0,hi:4.9,lo:0,len:10,fl:6.4,tiers:4,belt:1,cinch:1},
 Overalls:{pad:.45,sl:1,arm:12,bib:1,dots:1},Jumpsuit:{pad:.5,sl:2,legs:1.95,lw:.5,lk:.6,la:3,zip:1,collar:1,belt:1,chestp:1,cuff:1},Romper:{sl:.6,legs:.62,lw:.8,lk:.8,dots:1,belt:1,collar:1,cuff:1},Kimono:{sl:1.85,wide:2.1,lo:0,cross:1,belt:3,len:8,fl:2,open:.1,hem:.14,cuff:1,two:1},
 // from before, and for royals. Nobody finds these in the drawers any more, but whoever has one keeps it
 Astro:{sl:2,pf:.5,lo:0,legs:1.95,lw:.6,lk:.9,la:2.6,ring:2,belt:2,cuff:1,zip:1,two:1},ModDress:{pad:.3,sl:0,lo:0,len:9.5,fl:3.6,hem:.3,center:1,ring:1,two:1},Tunic:{pad:.35,sl:2,lo:0,len:6.4,fl:3.4,hem:.2,nk:1,belt:2,by:2.6,cuff:1,wide:1,two:1},
 CourtCoat:{sl:2,pf:.3,lo:0,center:1,pads:2,belt:2,len:13,fl:4,open:.22,hem:.14,cuff:1,ring:2,sash:1},RoyalGown:{pad:.25,sl:.72,ball:1.9,lo:0,len:24,fl:9,hem:.12,ring:2,belt:2,cuff:1},RoyalRobe:{sl:1.9,wide:1.6,lo:0,lapel:1,len:24.5,fl:6.4,open:.16,hem:.1,belt:2,ring:2,cuff:1},Armor:{pad:.3,sl:2,pf:.1,hoop:1,pads:2,belt:2,ring:2,len:6,fl:3.2,tiers:3,cuff:1,two:1}};
// bottoms. len: 1 is the knee and 2 the foot. w, k, a: how wide at the hip, the knee and the foot
const BOT={Slim:{len:1.9,side:0},
 Jeans:{len:1.95,w:.6,k:1,a:2.9,wide:1,cuff:.05},SkinnyJeans:{len:1.9,w:.15,k:.2,a:1.9,cuff:.05},Baggy:{len:1.97,w:1.4,k:2.1,a:3.8,wide:1,cuff:.06},Flares:{len:1.97,w:.35,k:.35,a:4.3,bell:1,wide:1},RippedJeans:{len:1.95,w:.7,k:1.1,rip:1,a:2.9,wide:1},CuffedJeans:{len:1.72,w:.7,k:1,a:2.9,cuff:.2},
 Wide:{len:1.97,w:1,k:1.7,a:4,wide:1},Cargos:{len:1.95,w:1.1,k:1.6,a:3.2,pocket:1,wide:1,cuff:.08},Joggers:{len:1.9,w:1,k:1.4,a:2.5,cuff:.18},TrackPants:{len:1.95,w:.8,k:1.1,a:3,side:1,wide:1,two:1},LeatherPants:{len:1.9,w:.2,k:.3,a:2},Leggings:{len:1.88,w:-.2,k:-.1,a:1.6},LegWarmers:{len:1.35,w:0,k:.05,warm:1},Capris:{len:1.45,w:.45,k:.75,a:2.5,cuff:.12},
 Shorts:{len:.55,w:1.1,k:1.4,cuff:.08},LongShorts:{len:.98,w:1.1,k:1.8,cuff:.06},CargoShorts:{len:.95,w:1.3,k:1.8,pocket:1},GymShorts:{len:.7,w:1.3,k:1.8,side:1,two:1},BikeShorts:{len:.72,w:0,k:0,cuff:.08},
 Skirt:{skirt:8.5,len:.35,hem:.1},DenimSkirt:{skirt:7.6,fl:1.5,len:.35,hem:.08},PleatedSkirt:{skirt:8,fl:4.6,len:.35,pleat:1},TieredSkirt:{skirt:11,fl:5.6,len:.4,tiers:4},SlipSkirt:{skirt:16,fl:2.4,len:.45},LongSkirt:{skirt:22,fl:5.4,len:.5},
 Overalls:{len:1.95,w:.9,k:1.2,a:3.2,cuff:.12,wide:1},Balloon:{len:1.85,w:.4,k:.6,a:1.9,balloon:1.9,cuff:.14,wide:1},Bells:{len:1.97,w:.3,k:.2,a:4.9,bell:1,wide:1,cuff:.3}};
// shoes. sh: where the shaft starts on the shin, sole: how thick, fat: how round
const SHOE={Sneakers:{stripe:1},Chunky:{fat:.45,sole:1,stripe:1,lace:1},HighTops:{sh:.72,lace:1,cuff:1},Runners:{stripe:1,fat:.1,lace:1},SkateShoes:{fat:.35,lace:1},Platforms:{sole:3,lace:1,fat:.15},
 PlatformBoots:{tuck:1,dark:1,sh:.3,sole:4,lace:1,bulk:.75,fat:.3,shaft:1,heel:1},AnkleBoots:{dark:1,sh:.66,heel:1,bulk:.35},CombatBoots:{tuck:1,dark:1,sh:.46,lace:1,sole:1,bulk:.6,fat:.15,shaft:1},CowboyBoots:{tuck:1,dark:1,sh:.34,cuff:1,heel:1,bulk:.6,point:1},GoGo:{tuck:1,dark:1,sh:.06,heel:1,bulk:.4},FuzzyBoots:{tuck:1,sh:.5,fat:.6,bulk:1.3,sole:0},MoonBoots:{tuck:1,sh:.42,cuff:1,fat:.7,sole:1,bulk:1.5},RainBoots:{tuck:1,sh:.36,cuff:1,fat:.25,bulk:.7},
 Loafers:{dark:1,gem:1,fat:.1},MaryJanes:{dark:1,mary:1,strap:[2],sole:0},PlatformMaryJanes:{dark:1,mary:1,strap:[2],sole:3,heel:1,fat:.15},Heels:{dark:1,heel:2,mary:1,strap:[.2]},
 Sandals:{open:1,strap:[.6,3.6]},Slides:{open:1,strap:[3,3.8]},Clogs:{fat:.5,sole:1,gem:0},BunnySlippers:{bunny:1,fat:.4},RollerSkates:{sh:.6,wheel:1,sole:.5,lace:1,cuff:1},KneeSocks:{sh:.16,cuff:1,bulk:.12}};
// what each piece is made of
const MADE={top:{Sweater:'knit',Cardigan:'knit',KnitVest:'knit',SweaterDress:'rib',Turtleneck:'rib',LongSleeve:'rib',Tank:'rib',Hoodie:'fleece',ZipHoodie:'fleece',CropHoodie:'fleece',Crewneck:'fleece',TeddyCoat:'fleece',Varsity:'fleece',Flannel:'fleece',Puffer:'puffer',PufferVest:'puffer',Raincoat:'shine',Astro:'shine',Armor:'shine',Bomber:'satin',LeatherJacket:'leather',DenimJacket:'denim',Jumpsuit:'canvas',Overalls:'denim',Coat:'twill',Blazer:'tweed',Poncho:'knit',Corset:'bone',LaceCorset:'bone',CorsetDress:'bone',RoyalGown:'satin',RoyalRobe:'satin',SlipDress:'satin',PartyDress:'satin',Kimono:'satin',CourtCoat:'satin',TrackJacket:'shine',CropTrack:'shine',Jersey:'canvas',BigTee:'canvas'},bot:{Wide:'twill',Jeans:'denim',SkinnyJeans:'denim',Baggy:'denim',CuffedJeans:'denim',RippedJeans:'denim',Flares:'denim',DenimSkirt:'denim',Cargos:'canvas',CargoShorts:'canvas',Bells:'cord',Joggers:'fleece',TrackPants:'shine',GymShorts:'shine',LeatherPants:'leather',Overalls:'denim',LongShorts:'denim',Balloon:'satin',SlipSkirt:'satin',Shorts:'twill'},shoe:{PlatformBoots:'leather',MoonBoots:'shine',GoGo:'leather',RainBoots:'shine',AnkleBoots:'leather',CombatBoots:'leather',CowboyBoots:'leather',Loafers:'shine',MaryJanes:'shine',PlatformMaryJanes:'shine',Heels:'shine',FuzzyBoots:'fleece',KneeSocks:'rib',BunnySlippers:'fleece',HighTops:'canvas',Sneakers:'canvas',SkateShoes:'canvas'}};
/* animal parts. They are always a choice: three places, and nobody has any unless they pick one. [what is drawn, color, second color] */
const EARS={Fox:[['fox'],'#f2a07a','#fff3e4'],Rabbit:[['rabbit'],'#fff6f4','#ffb9cf'],Mouse:[['mouse'],'#e3c9a0','#ffc4cf'],Bear:[['bear'],'#a9c9ea','#e8f4ff'],Lion:[['lion'],'#ffc48c','#fff0d8'],Monkey:[['monkey'],'#d99a80','#ffd9c4'],Pig:[['pig','snout'],'#ffb3cd','#ffd6e4'],Armadillo:[['armadillo'],'#e8a88c','#ffd9c8'],Antennae:[['antennae'],'#5a4a86','#ffe08a'],Moth:[['moth'],'#c3a8e8','#fff0d0'],Cricket:[['feelers'],'#a9cf6a','#e4f5b4'],Fins:[['fins'],'#7cc4e8','#dcf6ff'],Gills:[['gills'],'#a79af0','#ffb4dc'],Spider:[['eyes'],'#3a3348','#ff6f86'],Jelly:[['jelly'],'#9fe8da','#e6fffa'],Feathers:[['feathers'],'#cfd6ea','#ffffff']};
const WINGS={Butterfly:[['butterfly'],'#6a70c8','#c4ecff'],Moth:[['moth'],'#c3a8e8','#fff0d0'],Bee:[['bee'],'#eef7ff','#a9bfe4'],Dragonfly:[['dragonfly'],'#cbb8ff','#8fd8f0'],Bird:[['bird'],'#f2f4ff','#b4bedc'],Cricket:[['cricket'],'#cfe89a','#8fb85c'],SpiderLegs:[['spider'],'#3a3348','#ff6f86'],Stingers:[['stingers'],'#9fe8da','#e6fffa'],Shell:[['shell'],'#f0cf86','#c99a54'],Armor:[['armor'],'#eab49c','#b87a66'],Fluff:[['ruff'],'#fff6e6','#dccdf2']};
const TAIL={Fox:[['fox'],'#f2a07a','#fff3e4'],Lion:[['lion'],'#ffc48c','#c9764a'],Monkey:[['monkey'],'#c98a72','#ffd9c4'],Mouse:[['mouse'],'#f2b8b4','#ffd9d6'],Bear:[['bear'],'#a9c9ea','#e8f4ff'],Rabbit:[['rabbit'],'#fff6f4','#ffb9cf'],Pig:[['pig'],'#ffa8c6','#ffd6e4'],Fish:[['fish'],'#7ca8ee','#dcf0ff'],Eel:[['eel'],'#6fd0dc','#d4fff8'],Salamander:[['salamander'],'#8f84e0','#ffb4dc'],Armadillo:[['armadillo'],'#eab49c','#b87a66'],Bee:[['bee'],'#ffe08a','#4a3c62']};
// what hung on the back before there were animal slots stays there for whoever wears it
const WASBACK={FoxTail:['tail','fox'],FishTail:['tail','fish'],Bee:['wings','bee'],Butterfly:['wings','butterfly'],Feathers:['wings','bird']};
const FACE={Calm:{},Serious:{br:-.9,bt:-.35,sm:0,mw:.35},Grin:{mo:.6,mw:.75,sm:1,br:.5},Pout:{mw:0,sm:-.6,mo:0,br:-.2,bt:.4},Wow:{eo:1.6,mo:.9,mw:.1,sm:0,br:1.3},Sleepy:{eo:0,mw:.2,sm:.2,br:.2},Sly:{eo:.6,sm:.9,mw:.6,br:-.3,bt:-.5,gx:1},Sad:{sm:-.9,mw:.35,mo:0,bt:.95,br:.5},Laugh:{eh:1,mo:1,mw:.8,sm:1,br:.9},Mad:{bt:-1.2,br:-.8,sm:-.8,mw:.5,mo:0}};
// prints. They lie on the cloth, round the body, and take its folds and light. 1 is the second color, .5 halfway there, 2 a darker one and 3 a warm yellow
const PATTERNS=(()=>{const art=(...r)=>(x,y)=>r[(y%r.length+r.length)%r.length][(x%r[0].length+r[0].length)%r[0].length]==='#'?1:0,mod=(a,b)=>(a%b+b)%b,near=(x,y,w,h,L)=>{let b=null,bd=1e9;for(const[a,c]of L){const dx=mod(x-a+w/2,w)-w/2,dy=mod(y-c+h/2,h)-h/2,d=Math.hypot(dx,dy);if(d<bd){bd=d;b=[dx,dy,d]}}return b};
  return{Plain:null,Stripes:(x,y)=>mod(y,10)<4?1:0,Pinstripes:x=>mod(x,8)<1?1:0,Plaid:(x,y)=>{const a=mod(x,24),b=mod(y,24),l=a==17||b==17;return l?2:(a<9?.5:0)+(b<9?.5:0)},Gingham:(x,y)=>(mod(x,8)<4?.5:0)+(mod(y,8)<4?.5:0),Checks:(x,y)=>mod(x,12)<6!==mod(y,12)<6?1:0,Dots:(x,y)=>near(x,y,12,12,[[3,3],[9,9]])[2]<1.9?1:0,
    Floral:(x,y)=>{const[a,b,d]=near(x,y,24,24,[[6,6],[18,18]]);if(d<1.3)return 3;if(d<4.6&&Math.cos(Math.atan2(b,a)*5)>(d-3.4)*.7)return 1;const q=near(x,y,24,24,[[17,5],[5,17],[12,12]]);return Math.abs(q[0]-q[1])<1.2&&q[2]<2.4?.5:0},
    Camo:(x,y)=>{const a=x*Math.PI/24,b=y*Math.PI/20,n=Math.sin(a*2+1.7*Math.sin(b*2))+Math.sin(b*2.6+1.6*Math.sin(a*3+1));return n>.85?2:n<-.8?1:n>-.05&&n<.38?.5:0},
    Leopard:(x,y)=>{const[a,b,d]=near(x,y,16,16,[[4,3],[12,8],[4,13]]),q=Math.atan2(b,a);return d<1.5?.5:d<3.1&&Math.cos(q*2+x*.02)>-.55?2:0},
    Argyle:(x,y)=>{const a=mod(x,16),b=mod(y,24),d=Math.abs(a-8)/8+Math.abs(b-12)/12,e=Math.abs(mod(a+8,16)-8)/8+Math.abs(mod(b+12,24)-12)/12;return Math.abs(e-1)<.07&&d>=1?2:d<.98?1:0},
    TieDye:(x,y)=>{const a=mod(x-200+24,48)-24,b=y-378,r=Math.hypot(a,b*.9),v=Math.sin(r*.52+Math.atan2(b,a)*2);return v>.45?1:v>-.1?.5:0},
    // from before. They stay for the designs people made with them
    Hearts:art('................','..##.##.........','.#######........','.#######........','..#####.........','...###..........','....#...........','................','................','..........##.##.','.........#######','.........#######','..........#####.','...........###..','............#...','................'),Stars:art('................','....#...........','....#...........','.#######........','..#####.........','..##.##.........','..#...#.........','................','................','............#...','............#...','.........#######','..........#####.','..........##.##.','..........#...#.','................'),Waves:(x,y)=>mod(y+Math.abs(mod(x,24)-12)*.7,12)<4?1:0,Blocks:x=>mod(x,24)<12?1:0}})();
const FABRICS={Cotton:'cotton',Ribbed:'rib',Knit:'knit',Fleece:'fleece',Denim:'denim',Corduroy:'cord',Tweed:'tweed',Leather:'leather',Satin:'satin',Velvet:'velvet',Quilted:'quilted',Sequins:'sequin'};

// ---------------- colors: everything is softened a little, toward pastel. What somebody picked stays saved as it was
const hx=h=>{const n=parseInt(h.slice(1),16);return[n>>16,n>>8&255,n&255]},lumi=c=>(.3*c[0]+.59*c[1]+.11*c[2])/255;
// black, grey and white have no color in them at all. The two that used to lean to purple count as well
const plain=c=>Math.max(...c)-Math.min(...c)<=14||c[0]==43&&c[1]==35&&c[2]==56||c[0]==185&&c[1]==179&&c[2]==204,gray1=c=>{const v=Math.round(Math.max(22,lumi(c)*255));return[v,v,v]};
const soft=(c,k=1)=>{const M=Math.max(...c),m=Math.min(...c),ch=(M-m)/255,l=lumi(c);if(plain(c))return gray1(c);if(l<.16&&ch<.16)return mix3(c,[88,76,120],.3*k);const q=k*Math.min(1,ch*1.5),t=mix3(c,[255,250,246],.3*q);return l<.3&&ch>.16?mix3(t,c.map(v=>Math.min(255,v*1.5+40)),.35*k):t};
const ramp=(b,tint=1)=>{if(tint&&plain(b)){b=gray1(b);const v=b[0],d=v*.2+4,w=[d,mix(d,v,v>200?.5:.36),mix(d,v,v>200?.74:.64),mix(d,v,v>200?.9:.84),v,Math.min(255,v<60?v+26:v+(255-v)*.4)];return w.map(q=>[q,q,q])}const gray=Math.max(...b)-Math.min(...b)<10,d=mix3(b.map(v=>v*.36),gray&&tint<1?[20,20,26]:[52,24,82],.35);return[d,mix3(d,b,.34),mix3(d,b,.62),mix3(d,b,.84),b,mix3(b,[255,255,255],lumi(b)<.2?.14:.26)]};
const RC=new Map(),rp=(h,k=1,t=1)=>{const q=h+k+t;let r=RC.get(q);if(!r){r=ramp(soft(hx(h),k),t);RC.set(q,r);if(RC.size>900)RC.delete(RC.keys().next().value)}return r};
const BEAST=[['Spider','SpiderLegs',''],['Feathers','Bird',''],['Antennae','Butterfly',''],['Feathers','Bird',''],['Fox','','Fox'],['Antennae','Bee','Bee'],['Fins','','Fish'],['Lion','','Lion'],[],['Antennae','Dragonfly',''],['Monkey','','Monkey'],['Cricket','Cricket',''],['Gills','','Salamander'],['','Shell',''],['Fins','','Eel'],['Pig','','Pig'],['Mouse','','Mouse'],['Bear','','Bear'],['Rabbit','','Rabbit'],['Armadillo','Armor','Armadillo'],['Jelly','Stingers',''],['Moth','Moth','']]; // the animal of each TIIT: ears, wings and tail
// the same color, a step deeper and warmer
const warmer=c=>{const h=hueL(c,22);return h.map(v=>v*.8)};
const second=h=>{const c=hx(h);if(plain(c)){const v=lumi(c)>.75?'#b4b4b4':lumi(c)>.4?'#f4f4f4':'#e4e4e4';return v}return toHex(lumi(c)>.62?mix3(c,lumi(c)>.9?[255,150,120]:warmer(c),lumi(c)>.9?.5:.85):[255,246,232])},toHex=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const GOLDR=ramp([246,200,104]),WHITER=ramp([255,255,255]),BLACKR=[14,18,28,38,52,110].map(v=>[v,v,v]),SILVER=CHROME;
const royalTop=/^(CourtCoat|Royal)/;
const LETTER={};
// what a print is printed in when nobody picked a second color: cream on everything but pale cloth
const inked=h=>{const c=hx(h),l=lumi(c);return l<.74?(plain(c)?'#f2f2f2':'#fff4e2'):toHex(plain(c)?[92,92,92]:mix3(c,[70,44,96],.55))};
const printed=(p,c,c2,base=rp(c))=>{const f=PATTERNS[p],h2c=c2||inked(c),b=rp(h2c),m=rp(toHex(mix3(hx(c),hx(h2c),.5))),l=lumi(hx(c)),d=rp(toHex(l<.2?mix3(hx(c),[150,150,150],.5):mix3(hx(c),[20,14,24],.68))),y=rp(plain(hx(c))&&plain(hx(h2c))?'#8c8c8c':'#ffd45e');return(x,y0)=>{const v=f(x+200,y0+400);return v==0?base:v==1?b:v==2?d:v==3?y:m}};
// trims are cut from the same cloth, a shade away, unless a piece is made in two colors
const shade=h=>{const c=hx(h),l=lumi(c);return toHex(l<.25?mix3(c,[255,255,255],.16):mix3(c,[0,0,0],l>.8?.17:.27))};
// a little piece of cloth, for the buttons: n by n squares
function swatch(F,p,c,c2,n=24){const d=new Uint8ClampedArray(n*n*4),r=rp(c),f=p&&PATTERNS[p]?printed(p,c,c2):null;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const q=f?f(x,y):r,l=clothLight(FABRICS[F]||'cotton',4.5-1.5*Math.hypot(x-n*.35,y-n*.3)/n,x+400,y+400,3,2),j=Math.min(4,Math.floor(l)),v=mix3(q[j],q[j+1],l-j),i=(y*n+x)*4;d[i]=v[0];d[i+1]=v[1];d[i+2]=v[2];d[i+3]=255}return d}
// a saved look becomes everything the pencil needs
function build(F){
  const who=F.b?'atom':'iive',sk=hx(F.skin),gray=Math.max(...sk)-Math.min(...sk)<15,skin=F.skin=='#f0a0a0'?SKIN.iive:ramp(gray?sk:soft(sk,.55),gray?0:1),dark=lumi(sk)<.28,n=k=>F[k]&&F[k].n,c=(k,d)=>F[k]&&F[k].c||d,c2=(k,d)=>F[k]&&F[k].c2||d||second(c(k,'#ffffff'));
  const line=dark?[mix3(sk,[255,250,240],.86),mix3(sk,[255,250,240],.6)]:lumi(sk)>.9?[[70,54,92],[132,116,150]]:[skin[0],skin[1]],hc=c('hair','#1c1a22'),eye=F.eye?hx(F.eye):dark?[250,246,238]:lumi(sk)>.9?[44,34,62]:skin[0];
  const T=n('top')&&TOP[n('top')]||{},B=n('bot')&&BOT[n('bot')]||{},top=rp(c('top','#ffffff')),own=(k,X)=>F[k]&&F[k].c2||(X.two?second(c(k,'#ffffff')):shade(c(k,'#ffffff'))),t2=rp(own('top',T)),bot=rp(c('bot','#2b2b38')),shoe=rp(c('shoe','#ffffff')),back=rp(c('back','#ffffff'));
  const an=(slot,X)=>{const q=F[slot];return q&&X[q.n]?[X[q.n][0],q.c||X[q.n][1],q.c2||X[q.n][2]]:null};let ea=an('ears',EARS),wi=an('wings',WINGS),ta=an('tail',TAIL);const was=WASBACK[n('back')];
  if(was){const q=[[was[1]],c('back','#ffffff'),c2('back')];if(was[0]=='tail')ta=ta||q;else wi=wi||q}
  const sole=rp(F.shoe&&F.shoe.c2||((SHOE[n('shoe')]||{}).dark?shade(c('shoe','#ffffff')):(lumi(hx(c('shoe','#ffffff')))>.8?'#dedede':'#ffffff'))),trim=royalTop.test(n('top'))?GOLDR:t2,w=wi?[rp(wi[1],.5),rp(wi[2],.5)]:[skin,skin],t=ta?[rp(ta[1],.5),rp(ta[2],.5)]:[skin,skin],e=ea?[rp(ea[1],.5),rp(ea[2],.5)]:[skin,skin];
  const hl=lumi(hx(hc));const L={who,...LOOK[who],skin,T,B:{...B,n:n('bot')?1:0},S:{...(SHOE[n('shoe')]||{}),n:n('shoe')?1:0},top:n('top')?top:0,hair:HAIR[n('hair')]||'',hat:n('hat')||'',mask:n('mask')||'',back:was?'':n('back')||'',ears:F.parts?F.parts.ears||null:ea&&ea[0],wings:F.parts?F.parts.wings:wi&&wi[0][0],tail:F.parts?F.parts.tail:ta&&ta[0][0],ruff:F.parts&&F.parts.ruff,claws:F.parts&&F.parts.claws,fangs:F.parts&&F.parts.claws,
    hc:hl<.2?[.34,.62,1,1.5,2.3,3.9].map(k=>{const b=soft(hx(hc)),q=Math.max(26,lumi(b)*255)/Math.max(8,lumi(b)*255);return b.map(v=>Math.min(255,Math.max(v,8)*q*k))}):rp(hc),brow:n('hair')?(dark&&lumi(hx(hc))<.3?line[1]:dark?rp(hc)[4]:rp(hc)[lumi(hx(hc))>.6?2:3]):dark?line[1]:null,eye,ink:line,dots:F.dots||0,dot:hx(F.dotC||'#000000')};
  L.R=[skin,top,bot,shoe,sole,trim,w[0],w[1],royalTop.test(n('top'))?GOLDR:SILVER,rp(own('bot',B)),back,rp(own('back',{})),WHITER,BLACKR,t[0],t[1],rp(c('neck','#f6c868'),.4),rp(F.neck&&F.neck.c2||second(c('neck','#f6c868')),.4)];L.neck=n('neck')||'';if(T.cinch){L.waW*=.88;L.waD*=.94}
  const made=k=>F[k]&&FABRICS[F[k].f]||MADE[k][n(k)]||'cotton',ft=made('top'),fb=made('bot');L.fab={1:ft,2:fb,3:made('shoe'),4:'cotton',5:T.over?'bone':/fleece|knit|rib/.test(ft)||T.band?'rib':ft,9:/fleece/.test(fb)?'rib':'cotton',10:'twill',11:'cotton'};
  const hr=rp(c('hat','#e8542f')),h2=rp(c2('hat')),mr=rp(c('mask','#1c1a22')),m2=rp(c2('mask'));L.GP=[L.hc,hr,SILVER,e[0],e[1],/^(Visor|Shades|Aviators|Slim|CatEye)$/.test(n('mask'))||n('mask')=='Hearts'?rp(n('mask')=='Hearts'?c2('mask'):c('mask')):h2,BLACKR,skin,h2,mr,m2,GOLDR,WHITER,GOLDR,GOLDR,L.R[16],L.R[16]];
  const cloth=(k,m)=>{let q=F[k];if(!q)return null;const D=k=='top'?T:k=='bot'?B:{};if(!q.p&&!q.ink&&D.print)q={...q,p:D.print};const base=k=='top'?top:k=='bot'?bot:rp(q.c);if(q.p&&PATTERNS[q.p]){return printed(q.p,q.c,q.c2,base)}
    if(q.ink&&q.w){const s=q.ink;return(x,y)=>LETTER[s[((y+400>>1)%12)*12+(x+200>>1)%12]]||base}return null};
  L.pat={1:cloth('top'),2:cloth('bot'),3:F.shoe&&F.shoe.w?cloth('shoe'):null,10:F.back&&F.back.w?cloth('back'):null};L.hpat=F.hair&&F.hair.w?cloth('hair'):null;if(L.hpat){const f=L.hpat,b=rp(hc);L.hpat=(x,y)=>{const r=f(x,y);return r===b?null:r}}L.hatpat=F.hat&&F.hat.w?cloth('hat'):null;if(F.mask&&F.mask.w){/* glasses keep one color */}
  L.print=F.top&&F.top.ink&&!F.top.w&&n('top')?F.top.ink:null;return L}

// ---------------- the moves DIITO uses
const both=P=>{const o={...P};for(const k in SIDE)if(!/^f/.test(k))o['l'+k]=P['r'+k];o.croll=o.proll=0;o.cyaw=0;o.pyaw=0;return o};
const eatPose=u=>{const k=.5-.5*cos(u*TAU),P=MOVES.idle.f(u);return Object.assign(P,{ra:mix(20,52,k),ro:mix(20,26,k),ro2:mix(0,-26,k),rb:mix(62,92,k),rcu:.55,rpn:.4,hnod:4*k,mo:k>.6?.1:.55*(1-Math.abs(k-.5)),mw:.35,eo:1})};
const sadPose=u=>{const P=MOVES.idle.f(u);return Object.assign(P,{cpitch:13+1.4*sin(u*TAU),hnod:13,hy:-1.1,hx:0,py:P.py-1.2,ra:-3,la:-3,ro:9,lo:9,ro2:3,lo2:3,rb:7,lb:7,htilt:-3})};
const yay=u=>{const P=MOVES.cheer.f(u),d=Math.min(P.rfy,P.lfy);P.py-=d;P.rfy-=d;P.lfy-=d;P.rfp=P.lfp=Math.min(12,P.rfp);P.py=Math.min(P.py,.6);return P};
const WAVE=2.4,wavePose=u=>{const P=MOVES.idle.f(u*WAVE/3.2),up=K(u,[[0,0],[.03,0],[.2,1],[.78,1],[.95,0]]),sw=Math.sin((u-.17)/.2*TAU)*K(u,[[.16,0],[.24,1],[.72,1],[.79,0]]),to=(n,v)=>{P[n]=mix(P[n],v,up)};
  to('ra',9);to('ro',100);to('rb',4);to('ro2',152);to('rpn',1);to('rsp',.55);to('rcu',.05);for(const n of['rc0','rc1','rc2','rc3'])to(n,.03);to('rw',0);P.ro2+=17*sw;P.ro+=3*sw;P.rw-=.16*sw;P.croll-=4*up+.6*sw;P.htilt+=5*up;P.proll+=1.5*up;P.sm+=.3*up;P.br+=.35*up;return P};
// a power: 14 pictures until the arm is out, then 7 on the way back. WHEN: how far into the move each one is, cue: which one belongs to second q of a power in the app
const WHEN=[...Array.from({length:12},(_,i)=>i*.056),.67,.76,...Array.from({length:7},(_,i)=>1.76+i*.08)],CN=WHEN.length,cue=q=>q<=.85?Math.max(0,Math.min(13,Math.round(q/.056))):14+Math.min(6,Math.floor((q-.85)/.55*7));
const ANIM={idle:{f:32,sec:3.2,w:2,at:u=>MOVES.idle.f(u)},walk:{f:20,sec:1,at:u=>MOVES.walk.f(u)},run:{f:16,sec:.66667,at:u=>MOVES.run.f(u)},a:{f:CN,cast:1,sec:1.4,at:u=>MOVES.power2.f(u)},s:{f:CN,cast:1,sec:1.4,at:u=>both(MOVES.power2.f(u))},web:{f:CN,cast:1,sec:1.4,at:u=>webHand(MOVES.power2.f(u))},webs:{f:CN,cast:1,sec:1.4,at:u=>webHand(webHand(both(MOVES.power2.f(u))),'l')},hit:{f:16,sec:.8,at:u=>{const P=MOVES.hit.f(.47+.18*(.5-.5*cos(u*TAU)));P.px=1.6*sin(u*2*TAU);P.croll=4*sin(u*2*TAU);return P}},wave:{f:40,sec:WAVE,at:wavePose},yay:{f:18,sec:.9,at:yay},eat:{f:12,sec:.8,at:eatPose},sad:{f:20,sec:2.6,at:sadPose},
  fly:{f:18,sec:1,at:u=>{const P=MOVES.idle.f(u);return Object.assign(P,{py:3+1.6*sin(u*TAU),rfy:5+1.6*sin(u*TAU),lfy:7+1.6*sin(u*TAU),rfz:-5,lfz:-3,rfp:42,lfp:38,ro:34,lo:34,ro2:30,lo2:30,ppitch:10,cpitch:5,fl:3})}}};
const SWAY={};
// hair and cloth trail behind: one turn of springs for each move, so it loops
function trail(a){return SWAY[a]??=(()=>{const A=ANIM[a],n=A.cast?40:Math.round(A.sec*30),o=[],st={};if(A.cast||a=='eat')return()=>[0,0];if(a=='wave')return u=>trail('idle')(u*WAVE/3.2);for(let r=0;r<3;r++)for(let i=0;i<n;i++){const P=A.at(i/n),v=sway(st,[P.px+(P.croll+P.proll)*.22,-P.py+(a=='run'||a=='walk'?0:0)]);if(r==2)o.push(v)}return u=>o[Math.floor(u*n)%n]})()}
function poseOf(a,f,face,sec){const A=ANIM[a]||ANIM.idle,u=A.cast?(sec??WHEN[f])/2.6:f/A.f,P={...A.at(u)};P.yaw=0;P.T=A.cast?(sec??WHEN[f])*2:u*TAU*(a=='wave'?WAVE/3.2:1);P.sway=trail(ANIM[a]?a:'idle')(u);if(a=='run')P.sway=[P.sway[0],P.sway[1]-1];
  const Q=FACE[face]||{};if(a!='eat')P.mo=0;P.wk=0;P.eh=0;if(a!='idle'&&P.eo<.9)P.eo=1;for(const k in Q)P[k]=Q[k];return P}
const buf=new Uint8ClampedArray(W*H*4),out=new Uint8ClampedArray(W*H*16),LK=new Map();
const key=F=>JSON.stringify(F);
/* one picture: a the move, f which one of it, yaw where they look. Gives the pixels and where they go, counted from the spot between the feet.
   hx, hy: where a halo hangs. box: only this part, for the little pictures in the wardrobe */
function picture(F,a,f,yaw,face,q={}){
  const k=key(F);let L=LK.get(k);if(!L){LK.set(k,L=build(F));if(LK.size>60)LK.delete(LK.keys().next().value)}
  const P=poseOf(a,f,face,q.sec);P.yaw+=yaw;P.dots=L.dots;if(q.flap!=null)P.flap=q.flap;const h=draw(buf,L.who,P,L);compose(out,buf,2,1,L);if(L.print)print(out,L);
  const OW=W*2,OH=H*2;let x0=OW,y0=OH,x1=-1,y1=-1;const b=q.box||[0,0,OW,OH];for(let y=b[1];y<b[3];y++)for(let x=b[0];x<b[2];x++)if(out[(y*OW+x)*4+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;x0-=2;y0-=2;x1+=3;y1+=3;const w=x1-x0,hh=y1-y0,d=new Uint8ClampedArray(w*hh*4);for(let y=Math.max(y0,b[1]);y<Math.min(y1,b[3]);y++){const s=Math.max(x0,b[0]),e=Math.min(x1,b[2]),i=(y*OW+s)*4;d.set(out.subarray(i,i+(e-s)*4),((y-y0)*w+s-x0)*4)}
  const s=-1;return{w,h:hh,x:x0-CX*2,y:y0-GY*2,d,hx:Math.round((h[0]-CX)*2),hy:Math.round((h[1]-GY)*2)-46,top:topOf()}}
const topOf=()=>{for(let i=0;i<W*H;i++)if(hmask[i]||hm[i])return((i/W|0)-GY)*2;return-130};
function print(o,L){const c=draw.chest;if(!c||c[2]<.3)return;const OW=W*2,x0=c[0]*2,y0=c[1]*2,k=c[2];for(let y=-9;y<9;y++)for(let x=-9;x<9;x++){const X=Math.round(x0+x),Y=Math.round(y0+y),i=(Y>>1)*W+(X>>1);if(X<0||Y<0||X>=OW||Y>=H*2||(mt[i]!=1&&mt[i]!=5)||pt[i]!=2||!kd[i])continue;const u=Math.floor((X-x0)/k*.75+6),v=Math.floor((Y-y0)*.75+6);if(u<0||v<0||u>11||v>11)continue;const r=LETTER[L.print[v*12+u]];if(!r)continue;const g=r[Math.max(2,Math.min(4,Math.round(sb[i])))],j=(Y*OW+X)*4;o[j]=g[0];o[j+1]=g[1];o[j+2]=g[2]}}
// where hands and mouth are in every picture of a move: [the hand that casts, the other one, the mouth], for powers
function hold(F,a,f,yaw){const P=poseOf(a,f,'Calm');P.yaw+=yaw;const was=BONES;BONES=1;draw(buf,F.b?'atom':'iive',P,build(F));BONES=was}
function hands(b){const F={b,skin:'#f0a0a0'},o={};BONES=1;for(const a of['idle','run','a','s','hit','web','webs']){o[a]=[];for(let f=0;f<ANIM[a].f;f++){hold(F,a,f,0);const p=a=='web'||a=='webs'?draw.wrist:ANIM[a].cast?draw.palm:draw.hand,r=v=>v.map(n=>+n.toFixed(1)),m=draw.hc;o[a].push([r(p[1]),r(p[-1]),r([m[0],m[1]+3,m[2]+9])])}}BONES=0;return o}
function bites(){BONES=1;const o=[0,45].map(y=>Array.from({length:ANIM.eat.f},(_,f)=>{hold({b:0,skin:'#f0a0a0'},'eat',f,y);const v=V(add(draw.hand[-1],[0,1,1]));return[Math.round((v[0]-CX)*2),Math.round((GY-v[1])*2)]}));BONES=0;return o}
function inks(t){for(const k in t)LETTER[k]=t[k]?ramp(soft(t[k],.7)):null}
// what was drawn last: where its hands are, turned by deg
const last=(web,deg)=>{const p=web?draw.wrist:draw.palm,c=Math.cos(deg*rad),s=Math.sin(deg*rad),t=v=>[v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c],m=draw.hc;return[t(p[1]),t(p[-1]),t([m[0],m[1]+3,m[2]+9])]};
return{picture,last,hold,cue,hands,bites,inks,HAIR,TOP,BOT,SHOE,EARS,WINGS,TAIL,FACE,PATTERNS,FABRICS,swatch,ANIM,WHEN,BEAST,soft,hx,lumi,toHex,second,LETTER}})();
if(typeof window=='undefined'&&typeof self!='undefined')self.onmessage=e=>{const m=e.data;if(m.inks)return Doll.inks(m.inks);let p=null;try{p=Doll.picture(m.F,m.a,m.f,m.yaw,m.face,m.q)}catch(x){self.postMessage({id:m.id,err:String(x&&x.stack||x)});return}self.postMessage({id:m.id,p},p?[p.d.buffer]:[])};
if(typeof module!='undefined')module.exports=Doll;
