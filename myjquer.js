$(document).ready(function () {
    //your jquery code here
    console.log("we Are Using jQuery");
    // jquery syntax looks like this
    // $('selector').action()

    // click on all the p elements. 
    $('p').click(); //click on p
    $('p').click(function () {
        console.log('you clicked on p', this);
        // $('#id').hide();
        // $('.class').hide();
    }); //do this when we click on p

    // $('p').dblclick(function () {
    //     console.log('you double clicked on p',this);
    //     // $('#id').hide();
    //     // $('.class').hide();
    // });

    // $('p').hover(function () {
    //     console.log('you hover on: ',this);
    //     // $('#id').hide();
    //     // $('.class').hide();
    // },
    // function(){

    //     console.log('Thanks for coming')
    // });




    // there are three main type of selector in jQuery
    // 1. element selector 
    // 2. id selector 
    // 3. class selector

    // 1. element selector - this is an example of element selector which click on all p
    $('p').click();

    // 2. id selector - this is example of id selector
    $('#second').click();

    // 3. class selector - this is example of class selector
    $('.odd').click();

    // other selector
    // $('*').click()  // click on all the element
    // $('p.odd').click()  // click on all the element
    // $('p:first').click()  // click on all the element

    // events in jquery
    // Mouse events = click,dblclick,mouseeneter,mouseleave
    // Keyboardevent = keypress,MediaKeyStatusMap
    // form events = SubmitEvent,change,focus, blur
    // document/window events = FontFaceSetLoadEvent,resize,scroll.unload

    // demoing on method
    $('p').on({
        click: function() {
            console.log('Thanks for clicking', this);
        },
        mouseleave: function(){
            console.log("mouseleave");
        }
    })

//     $('#wiki').hide(1000, function (){
//        console.log("show");    
//  })
//  $('#wiki').hide(1000, function (){
//       console.log("hiden");    
//  })
// $('#but').click(function(){
//     $('#wiki'),toggle(1000);
// })

$('#but').click(function(){
    $('#wiki'),fadeOut(1000);
})
// $('#but').click(function(){
//     $('#wiki'),fadeIn(1000);
// })
// $('#but').click(function(){
//     $('#wiki'),fadeToggle(1000);
// })
// $('#but').click(function(){
//     $('#wiki'),fadeTo(1000);
// })
// fadeIn()
// fadeOut()
// fadeToggle()
// fadeTo()

     $('#wiki').slideup
     



})

