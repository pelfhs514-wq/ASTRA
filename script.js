var stars = [
    ["양자리 Aries", "3월 21일 ~ 4월 19일", "양자리는 봄을 알리는 별자리입니다. 용기와 새로운 시작을 상징합니다.", "aries.png"],
    ["황소자리 Taurus", "4월 20일 ~ 5월 20일", "황소자리는 힘과 인내를 상징하는 별자리입니다.", "taurus.png"],
    ["쌍둥이자리 Gemini", "5월 21일 ~ 6월 21일", "쌍둥이자리는 두 형제의 이야기를 담고 있는 별자리입니다.", "gemini.png"],
    ["게자리 Cancer", "6월 22일 ~ 7월 22일", "게자리는 소중한 사람을 지키는 마음을 상징합니다.", "cancer.png"],
    ["사자자리 Leo", "7월 23일 ~ 8월 22일", "사자자리는 용기와 자신감을 상징하는 별자리입니다.", "leo.png"],
    ["처녀자리 Virgo", "8월 23일 ~ 9월 22일", "처녀자리는 지혜와 순수함을 상징하는 별자리입니다.", "virgo.png"],
    ["천칭자리 Libra", "9월 23일 ~ 10월 22일", "천칭자리는 균형과 조화를 상징합니다.", "libra.png"],
    ["전갈자리 Scorpio", "10월 23일 ~ 11월 22일", "전갈자리는 강한 의지와 열정을 상징합니다.", "scorpio.png"],
    ["사수자리 Sagittarius", "11월 23일 ~ 12월 21일", "사수자리는 자유와 모험을 상징합니다.", "sagittarius.png"],
    ["염소자리 Capricorn", "12월 22일 ~ 1월 19일", "염소자리는 노력과 끈기를 상징합니다.", "capricorn.png"],
    ["물병자리 Aquarius", "1월 20일 ~ 2월 18일", "물병자리는 독창성과 새로운 생각을 상징합니다.", "aquarius.png"],
    ["물고기자리 Pisces", "2월 19일 ~ 3월 20일", "물고기자리는 상상력과 감성을 상징합니다.", "pisces.png"]
];

function show() {
    var n = document.getElementById("star").value;

    document.getElementById("star-name").innerHTML = stars[n][0];
    document.getElementById("star-date").innerHTML = stars[n][1];
    document.getElementById("star-text").innerHTML = stars[n][2];

    document.getElementById("star-img").src = "media/" + stars[n][3];
    document.getElementById("star-img").alt = stars[n][0] + " 이미지";
}
