var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var import_dotenv = __toESM(require("dotenv"), 1);
import_dotenv.default.config();
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var HADITHS = [
  {
    id: 1,
    text: "Amallar niyatga qarab baholanadi.",
    source: "Sahihi Buxoriy",
    narrator: "Umar ibn Xattob",
    category: "Niyat"
  },
  {
    id: 2,
    text: "Sizlardan birortangiz o'zi uchun yaxshi ko'rgan narsani birodari uchun ham yaxshi ko'rmagunicha haqiqiy mo'min bo'la olmaydi.",
    source: "Sahihi Buxoriy",
    narrator: "Anas ibn Molik",
    category: "Odob"
  },
  {
    id: 3,
    text: "Musingizni toza tuting, chunki Islom poklik dinidir.",
    source: "Sahihi Muslim",
    narrator: "Oisha (r.a)",
    category: "Poklik"
  },
  {
    id: 4,
    text: "Haqiqiy musulmon - tili va qo'lidan boshqa musulmonlar ozor ko'rmaydigan kishidir.",
    source: "Sahihi Buxoriy",
    narrator: "Abdulloh ibn Amr",
    category: "Axloq"
  },
  {
    id: 5,
    text: "Kim bir kishiga yaxshilik yo'lini ko'rsatsa, unga o'sha yaxshilikni qilgan kishining savobidek savob beriladi.",
    source: "Sahihi Muslim",
    narrator: "Abu Mas'ud al-Ansoriy",
    category: "Yaxshilik"
  },
  {
    id: 6,
    text: "Alloh sizlarning suratingizga va boyligingizga emas, qalbingizga va amalingizga qaraydi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Qalb"
  },
  {
    id: 7,
    text: "Yaxshi so'z - sadaqadir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Sadaqa"
  },
  {
    id: 8,
    text: "Jannat onalar oyog'i ostidadir.",
    source: "Nasoi",
    narrator: "Muoviya ibn Johima",
    category: "Ona"
  },
  {
    id: 9,
    text: "Allohga qasamki, qo'shnisi uning yomonligidan omonda bo'lmagan kishi mo'min emasdir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Qo'shnichilik"
  },
  {
    id: 10,
    text: "Osonlashtiring, qiyinlashtirmang. Bashorat bering (qiziqtiring), nafratlantirmang.",
    source: "Sahihi Buxoriy",
    narrator: "Anas ibn Molik",
    category: "Da'vat"
  },
  {
    id: 11,
    text: "Kim bir mo'minning dunyo g'amlaridan birini ariq qilsa, Alloh uning qiyomat g'amlaridan birini ariq qiladi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Yordam"
  },
  {
    id: 12,
    text: "Eng yaxshingiz - ahliga (oilasiga) eng yaxshi munosabatda bo'lganingizdir.",
    source: "Termiziy",
    narrator: "Oisha (r.a)",
    category: "Oila"
  },
  {
    id: 13,
    text: "Musingizni (mo'ylabingizni) qisqartiring, soqolingizni qo'ying.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Sunnat"
  },
  {
    id: 14,
    text: "Hayo iymondan bir bo'lakdir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Iymon"
  },
  {
    id: 15,
    text: "Musulmon musulmonning birodaridir. Unga zulm qilmaydi va unga yomonlik tilamaydi.",
    source: "Sahihi Muslim",
    narrator: "Abdulloh ibn Umar",
    category: "Birodarlik"
  },
  {
    id: 16,
    text: "Kim bir marta salovat aytsa, Alloh unga o'n marta salovat aytadi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Salovat"
  },
  {
    id: 17,
    text: "Duo - ibodatning mag'zidir.",
    source: "Termiziy",
    narrator: "Anas ibn Molik",
    category: "Duo"
  },
  {
    id: 18,
    text: "Eng afzal sadaqa - suv ichirishdir.",
    source: "Nasoi",
    narrator: "Sa'd ibn Uboda",
    category: "Sadaqa"
  },
  {
    id: 19,
    text: "Sizlarning eng yaxshingiz Qur'onni o'rgangan va uni o'rgatganingizdir.",
    source: "Sahihi Buxoriy",
    narrator: "Usmon ibn Affon",
    category: "Qur'on"
  },
  {
    id: 20,
    text: "Sabr - ziyodir (nurdir).",
    source: "Sahihi Muslim",
    narrator: "Abu Molik al-Ash'ariy",
    category: "Sabr"
  },
  {
    id: 21,
    text: "Zulm qiyomat kuni qorong'uliklardir.",
    source: "Sahihi Buxoriy",
    narrator: "Abdulloh ibn Umar",
    category: "Adolat"
  },
  {
    id: 22,
    text: "Kim bir mardikor yollasa, uning haqini teri qurimasdan beringiz.",
    source: "Ibn Moja",
    narrator: "Abdulloh ibn Umar",
    category: "Mehnat"
  },
  {
    id: 23,
    text: "Mazlumning duosidan qo'rqing, chunki u bilan Alloh o'rtasida parda yo'qdir.",
    source: "Sahihi Buxoriy",
    narrator: "Muoz ibn Jabal",
    category: "Duo"
  },
  {
    id: 24,
    text: "Gunohdan tavba qiluvchi gunohi yo'q kishi kabidir.",
    source: "Ibn Moja",
    narrator: "Abdulloh ibn Mas'ud",
    category: "Tavba"
  },
  {
    id: 25,
    text: "O'zingga ravo ko'rgan narsani boshqalarga ham ravo ko'r.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Odob"
  },
  {
    id: 26,
    text: "Kim Allohga va oxirat kuniga iymon keltirgan bo'lsa, qo'shnisiga ozor bermasin.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Qo'shnichilik"
  },
  {
    id: 27,
    text: "Tozalik iymonning yarmidir.",
    source: "Sahihi Muslim",
    narrator: "Abu Molik al-Ash'ariy",
    category: "Poklik"
  },
  {
    id: 28,
    text: "Ikki ne'mat borki, ko'p insonlar uning qadriga yetmaydilar: sog'lik va bo'sh vaqt.",
    source: "Sahihi Buxoriy",
    narrator: "Ibn Abbos",
    category: "Vaqt"
  },
  {
    id: 29,
    text: "Alloh har bir ishda yumshoqlikni (rifqni) yaxshi ko'radi.",
    source: "Sahihi Buxoriy",
    narrator: "Oisha (r.a)",
    category: "Axloq"
  },
  {
    id: 30,
    text: "Kim bir musulmonning aybini yopsa, Alloh uning aybini bu dunyoda va oxiratda yopadi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Yaxshilik"
  },
  {
    id: 31,
    text: "Iymon etmishdan ortiq bo'lakdir, eng afzali 'La ilaha illalloh' deyishdir.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Iymon"
  },
  {
    id: 32,
    text: "Alloh chiroylidir va chiroylilikni yaxshi ko'radi.",
    source: "Sahihi Muslim",
    narrator: "Ibn Mas'ud",
    category: "Go'zallik"
  },
  {
    id: 33,
    text: "Mo'min kishi bir teshikdan ikki marta chaqilmaydi.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Hikmat"
  },
  {
    id: 34,
    text: "Qayerda bo'lsang ham Allohdan qo'rq.",
    source: "Termiziy",
    narrator: "Abu Zar",
    category: "Taqvo"
  },
  {
    id: 35,
    text: "Boylik matohning ko'pligida emas, balki qalbning to'qligidadir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Qanoat"
  },
  {
    id: 36,
    text: "Odamlarga rahm qilmaganga Alloh ham rahm qilmaydi.",
    source: "Sahihi Muslim",
    narrator: "Jarir ibn Abdulloh",
    category: "Rahm-shafqat"
  },
  {
    id: 37,
    text: "Kim birovning oldida uning birodarini obro'sini himoya qilsa, Alloh qiyomatda uning yuzini do'zaxdan to'sadi.",
    source: "Termiziy",
    narrator: "Abu Dardo",
    category: "Birodarlik"
  },
  {
    id: 38,
    text: "Tilingga ehtiyot bo'l, uying senga keng bo'lsin va gunohlaringga yig'la.",
    source: "Termiziy",
    narrator: "Uqba ibn Omir",
    category: "Nafs"
  },
  {
    id: 39,
    text: "Oxirat dunyosiga nisbatan bu dunyo biringiz barmog'ini dengizga botirib chiqarganidagi suv kabi (oz)dir.",
    source: "Sahihi Muslim",
    narrator: "Mustavrid ibn Shaddod",
    category: "Zuhd"
  },
  {
    id: 40,
    text: "G'azablanma!",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "G'azab"
  },
  {
    id: 41,
    text: "Musulmon musulmon kishiga haromdir: qoni, moli va obro'si.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Birodarlik"
  },
  {
    id: 42,
    text: "Kim ilmdagi bir yo'lni tutsa, Alloh unga jannat yo'lini oson qiladi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Ilm"
  },
  {
    id: 43,
    text: "Insonlarning eng yaxshisi insonlarga foydasi ko'proq tegadiganidir.",
    source: "Tabaroniy",
    narrator: "Jobir ibn Abdulloh",
    category: "Xizmat"
  },
  {
    id: 44,
    text: "Sadaqa berish bilan mol kamayib qolmaydi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Sadaqa"
  },
  {
    id: 45,
    text: "Sizlardan biringiz janjallashib qolsa, 'Men ro'zadorman' desin.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Ro'za"
  },
  {
    id: 46,
    text: "Har bir kishi o'zi sevgan kishi bilan birgadir (qiyomatda).",
    source: "Sahihi Buxoriy",
    narrator: "Ibn Mas'ud",
    category: "Muhabbat"
  },
  {
    id: 47,
    text: "Zaboniy (tilingizni) yomon so'zlardan tiying.",
    source: "Termiziy",
    narrator: "Abu Hurayra",
    category: "Til"
  },
  {
    id: 48,
    text: "Eng afzal jihod - zolim sulton huzurida aytilgan haq so'zdir.",
    source: "Abu Dovud",
    narrator: "Abu Said al-Xudriy",
    category: "Haqiqat"
  },
  {
    id: 49,
    text: "Fitnaga yo'l qo'ymang, u yotgan bir sher kabidir.",
    source: "Musnad",
    narrator: "Anas ibn Molik",
    category: "Tinchlik"
  },
  {
    id: 50,
    text: "Allohdan qo'rqing va farzandlaringiz orasida adolatli bo'ling.",
    source: "Sahihi Buxoriy",
    narrator: "No'mon ibn Bashir",
    category: "Adolat"
  },
  {
    id: 51,
    text: "Kim bir kishini hidoyatga chaqirsa, unga ergashganlarning ajri kabi savob beriladi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Da'vat"
  },
  {
    id: 52,
    text: "Mo'min mo'min uchun bino kabidir, bir-birini mustahkamlab turadi.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Muso al-Ash'ariy",
    category: "Birodarlik"
  },
  {
    id: 53,
    text: "Yaxshilikka dalolat qiluvchi uni qiluvchi kabidir.",
    source: "Termiziy",
    narrator: "Anas ibn Molik",
    category: "Yaxshilik"
  },
  {
    id: 54,
    text: "Kishi do'stining dinidadir. Shunday ekan, kim bilan do'stlashayotganingizga qarang.",
    source: "Abu Dovud",
    narrator: "Abu Hurayra",
    category: "Do'stlik"
  },
  {
    id: 55,
    text: "Allohga eng suyukli amallar \u2014 oz bo'lsa ham davomli bo'lganidir.",
    source: "Sahihi Buxoriy",
    narrator: "Oisha (r.a)",
    category: "Amallar"
  },
  {
    id: 56,
    text: "Kim bir musulmonning aybini yashirsa, Alloh qiyomatda uning aybini yashiradi.",
    source: "Sahihi Buxoriy",
    narrator: "Ibn Umar",
    category: "Odob"
  },
  {
    id: 57,
    text: "Sizlardan biringiz o'zi uchun yaxshi ko'rgan narsasini birodari uchun ham yaxshi ko'rmaguncha mo'min bo'lolmaydi.",
    source: "Sahihi Buxoriy",
    narrator: "Anas ibn Molik",
    category: "Iymon"
  },
  {
    id: 58,
    text: "Jannat onalar oyog'i ostidadir.",
    source: "Nasoi",
    narrator: "Muoviya ibn Johima",
    category: "Ona"
  },
  {
    id: 59,
    text: "Haqiqiy musulmon \u2014 tili va qo'lidan boshqa musulmonlar omonda bo'lgan kishidir.",
    source: "Sahihi Buxoriy",
    narrator: "Ibn Umar",
    category: "Axloq"
  },
  {
    id: 60,
    text: "Kim juma kuni g'usl qilib, masjidga erta borsa, katta savob oladi.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Ibodat"
  },
  {
    id: 61,
    text: "Sadaqa gunohlarni suv olovni o'chirganidek o'chiradi.",
    source: "Termiziy",
    narrator: "Muoz ibn Jabal",
    category: "Sadaqa"
  },
  {
    id: 62,
    text: "Dunyoda xuddi musofir yoki yo'lovchi kabi bo'l.",
    source: "Sahihi Buxoriy",
    narrator: "Ibn Umar",
    category: "Zuhd"
  },
  {
    id: 63,
    text: "Kim bir kishiga zulm qilsa, qiyomatda u o'ziga zulmat bo'lib qaytadi.",
    source: "Sahihi Muslim",
    narrator: "Jobir ibn Abdulloh",
    category: "Adolat"
  },
  {
    id: 64,
    text: "Yaxshi so'z ham sadaqadir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Nutq"
  },
  {
    id: 65,
    text: "Kishining islomining go'zalligi \u2014 o'zi uchun foydasiz narsalarni tark etishidir.",
    source: "Termiziy",
    narrator: "Abu Hurayra",
    category: "Hikmat"
  },
  {
    id: 66,
    text: "Alloh sizlarning suratingizga emas, qalblaringizga va amallaringizga qaraydi.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Ixlis"
  },
  {
    id: 67,
    text: "Vaqtingizni g'animat biling, zero u qaytib kelmas boylikdir.",
    source: "Al-Hokim",
    narrator: "Ibn Abbos",
    category: "Vaqt"
  },
  {
    id: 68,
    text: "Kim bir yomonlikni ko'rsa, uni qo'li bilan to'xtatsin, qodir bo'lmasa tili bilan...",
    source: "Sahihi Muslim",
    narrator: "Abu Said al-Xudriy",
    category: "Amr ma'ruf"
  },
  {
    id: 69,
    text: "Alloh rahmli kishilarga rahm qiladi. Yerdagilarga rahm qiling, shunda osmondagilar sizga rahm qiladi.",
    source: "Abu Dovud",
    narrator: "Abdulloh ibn Amr",
    category: "Rahm-shafqat"
  },
  {
    id: 70,
    text: "Omonatga xiyonat qilgan kishining iymoni yo'qdir.",
    source: "Ahmad",
    narrator: "Anas ibn Molik",
    category: "Omonat"
  },
  {
    id: 71,
    text: "Olimlar payg'ambarlarning vorislaridir.",
    source: "Abu Dovud",
    narrator: "Abu Dardo",
    category: "Ilm"
  },
  {
    id: 72,
    text: "Duo ibodatning o'zi (mag'zi)dir.",
    source: "Termiziy",
    narrator: "Muoz ibn Jabal",
    category: "Duo"
  },
  {
    id: 73,
    text: "Kishi o'z oilasi uchun sarflagan har bir narsasi sadaqadir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Mas'ud",
    category: "Saxovat"
  },
  {
    id: 74,
    text: "Bashorat bering (suyuntiring), nafratlantirmang. Osonlashtiring, qiyinlashtirmang.",
    source: "Sahihi Buxoriy",
    narrator: "Anas ibn Molik",
    category: "Muomala"
  },
  {
    id: 75,
    text: "Kim subh namozini o'qisa, u Allohning himoyasidadir.",
    source: "Sahihi Muslim",
    narrator: "Jundub ibn Abdulloh",
    category: "Namoz"
  },
  {
    id: 76,
    text: "Ikki kishi o'rtasini isloh qilish eng afzal amallardan biridir.",
    source: "Abu Dovud",
    narrator: "Abu Dardo",
    category: "Islom"
  },
  {
    id: 77,
    text: "Har bir dinning o'z xulqi bor, Islomning xulqi hayodir.",
    source: "Ibn Moja",
    narrator: "Anas ibn Molik",
    category: "Axloq"
  },
  {
    id: 78,
    text: "Go'zal xulq \u2014 iymonning eng komil darajasidir.",
    source: "Termiziy",
    narrator: "Abu Hurayra",
    category: "Axloq"
  },
  {
    id: 79,
    text: "Yolg'on so'zlashdan saqlaning, chunki u gunohga, gunoh esa do'zaxga yetaklaydi.",
    source: "Sahihi Muslim",
    narrator: "Ibn Mas'ud",
    category: "Nutq"
  },
  {
    id: 80,
    text: "Allohning roziligi ota-onaning roziligidadir.",
    source: "Termiziy",
    narrator: "Abdulloh ibn Amr",
    category: "Ota-ona"
  },
  {
    id: 81,
    text: "Kim birovni kofirlikda ayblasa-yu, u kishi unday bo'lmasa, u so'z o'ziga qaytadi.",
    source: "Sahihi Buxoriy",
    narrator: "Ibn Umar",
    category: "Iymon"
  },
  {
    id: 82,
    text: "Tilingni har doim Allohning zikri bilan namlab (band) tut.",
    source: "Termiziy",
    narrator: "Abdulloh ibn Busr",
    category: "Zikr"
  },
  {
    id: 83,
    text: "Alloh bandasi qachonki bir taom yesa yoki ichimlik ichsa, Unga hamd aytishidan rozi bo'ladi.",
    source: "Sahihi Muslim",
    narrator: "Anas ibn Molik",
    category: "Shukr"
  },
  {
    id: 84,
    text: "Mo'minlarning iymoni eng komili \u2014 xulqi go'zal bo'lganidir.",
    source: "Abu Dovud",
    narrator: "Abu Hurayra",
    category: "Axloq"
  },
  {
    id: 85,
    text: "Dunyoni yaxshi ko'rish barcha xatolarning boshidir.",
    source: "Bayhaqiy",
    narrator: "Anas ibn Molik",
    category: "Zuhd"
  },
  {
    id: 86,
    text: "Qo'shnisi och o'tirib, o'zi to'q uxlab yotgan kishi bizdan emasdir.",
    source: "Tabaroniy",
    narrator: "Anas ibn Molik",
    category: "Saxovat"
  },
  {
    id: 87,
    text: "Iymoningizni 'La ilaha illalloh' bilan yangilab turing.",
    source: "Ahmad",
    narrator: "Abu Hurayra",
    category: "Iymon"
  },
  {
    id: 88,
    text: "Mung'ayib (etim)ga g'amxo'rlik qilgan kishi bilan jannatda mana shunday (ikki barmoq kabi) bo'lamiz.",
    source: "Sahihi Buxoriy",
    narrator: "Sahl ibn Sad",
    category: "Etimlar"
  },
  {
    id: 89,
    text: "Yengillashtiring, qiyinlashtirmang.",
    source: "Sahihi Muslim",
    narrator: "Abu Hurayra",
    category: "Muomala"
  },
  {
    id: 90,
    text: "Eng yomon odam \u2014 dunyosi uchun oxiratini sotgan kishidir.",
    source: "Ibn Moja",
    narrator: "Abu Umoma",
    category: "Nafs"
  },
  {
    id: 91,
    text: "Zulm qiyomat kunining qorong'uligidir.",
    source: "Sahihi Muslim",
    narrator: "Jobir ibn Abdulloh",
    category: "Adolat"
  },
  {
    id: 92,
    text: "Mo'min kishi kishi o'z birodari uchun ko'zgu kabidir.",
    source: "Abu Dovud",
    narrator: "Abu Hurayra",
    category: "Birodarlik"
  },
  {
    id: 93,
    text: "Tilingni va farjingni saqlasang, jannatga kafolat beraman.",
    source: "Sahihi Buxoriy",
    narrator: "Sahl ibn Sad",
    category: "Taqvo"
  },
  {
    id: 94,
    text: "Isrof qilmang, agar oqayotgan daryo bo'yida bo'lsangiz ham.",
    source: "Ibn Moja",
    narrator: "Abdulloh ibn Amr",
    category: "Tabiat"
  },
  {
    id: 95,
    text: "Qalbing yumshashini xohlasang, miskinlarga taom ber va etimning boshini sila.",
    source: "Ahmad",
    narrator: "Abu Hurayra",
    category: "Rahm-shafqat"
  },
  {
    id: 96,
    text: "Insonlarga tashakkur (rahmat) aytmagan kishi Allohga ham shukr qilmagan bo'ladi.",
    source: "Termiziy",
    narrator: "Abu Said",
    category: "Odob"
  },
  {
    id: 97,
    text: "Kishi o'z birodari bilan uch kundan ortiq arazlashib yurishi halol emas.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Ayyub al-Ansoriy",
    category: "Axloq"
  },
  {
    id: 98,
    text: "Alloh taolo har bir dardni shifosi bilan birga tushirgan.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Salomatlik"
  },
  {
    id: 99,
    text: "Ichi bo'sh hayo kishi uchun ziynatdir.",
    source: "Muslim",
    narrator: "Imron ibn Husayn",
    category: "Go'zallik"
  },
  {
    id: 100,
    text: "Allohga iymon keltirdim deganingdan so'ng, to'g'ri bo'l (istiqomatda tur).",
    source: "Sahihi Muslim",
    narrator: "Sufyon ibn Abdulloh",
    category: "Iymon"
  },
  {
    id: 101,
    text: "Sizlarning eng yaxshingiz qarzini chiroyli ado etganingizdir.",
    source: "Sahihi Buxoriy",
    narrator: "Abu Hurayra",
    category: "Muomala"
  },
  {
    id: 102,
    text: "Qalbinda zarracha kibr bo'lgan kishi jannatga kirmaydi.",
    source: "Sahihi Muslim",
    narrator: "Ibn Mas'ud",
    category: "Nafs"
  },
  {
    id: 103,
    text: "Tushida biror narsa ko'rgan kishi uni yaxshi bo'lsa aytsin, yomon bo'lsa aytmasin.",
    source: "Sahihi Muslim",
    narrator: "Abu Qatoda",
    category: "Tush"
  },
  {
    id: 104,
    text: "Bir-biringizga hadya beringiz, shunda o'rtangizda muhabbat paydo bo'ladi.",
    source: "Al-Buxoriy (Adab al-Mufrad)",
    narrator: "Abu Hurayra",
    category: "Muhabbat"
  },
  {
    id: 105,
    text: "Musulmon musulmon kishiga uch narsada birodardir...",
    source: "Abu Dovud",
    narrator: "Abu Hurayra",
    category: "Birodarlik"
  }
];
var ai = process.env.GEMINI_API_KEY ? new import_genai.GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } }
}) : null;
app.get("/api/hadiths", (req, res) => {
  res.json(HADITHS);
});
app.post("/api/gemini/insight", async (req, res) => {
  if (!ai) {
    return res.status(500).json({ error: "Gemini API key not configured" });
  }
  const { hadithText } = req.body;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Ushbu hadisning mazmunini bugungi kundagi oddiy inson tushunadigan juda sodda tilda tushuntirib ber. Kitobiy so'zlardan qoch, xuddi do'stingga maslahat bergandek gapir: "${hadithText}". Javob faqat o'zbek tilida, 2-3 jumlada bo'lsin.`
    });
    res.json({ insight: response.text });
  } catch (error) {
    console.error("Gemini Error:", error);
    res.status(500).json({ error: "Xatolik yuz berdi" });
  }
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
