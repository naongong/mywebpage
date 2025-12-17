$(document).ready(function() {
   
    $('#content').hide().fadeIn(1000);

    
    $('nav a').hover(function() {
        $(this).css('color', '#ffeb3b');
    }, function() {
        $(this).css('color', '#fff');
    });
});
$(document).ready(function() {

    var indexAudio = document.getElementById("indexAudio");
    var profileAudio = document.getElementById("profileAudio");
    var bucketAudio = document.getElementById("bucketAudio");
    var galleryAudio = document.getElementById("galleryAudio");

    // 화면 아무 곳이나 한 번 클릭하면 음악 재생 시작
    $('body').one('click', function() {
        // 홈 페이지
        if (indexAudio) {
            indexAudio.play().catch(function(e) { console.log("index 재생 차단"); });
        }
        
        // 프로필 페이지
        if (profileAudio) {
            profileAudio.play().catch(function(e) { console.log("profile 재생 차단"); });
        }
        
        // 버킷리스트 페이지
        if (bucketAudio) {
            bucketAudio.play().catch(function(e) { console.log("bucket 재생 차단"); });
        }

        // 갤러리 페이지
        if (galleryAudio) {
            galleryAudio.play().catch(function(e) { console.log("gallery 재생 차단"); });
        }
    });
});

