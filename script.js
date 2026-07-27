$(document).ready(function(){

    $('form').on('submit',function(e){
        e.preventDefault();
    

     const tarefanova = $('#tarefa').val();
     const missao = $(`<li>${tarefanova}</li>`);
     $('#lista-usuario').append(missao);
    
    });
    $('#lista-usuario').on('click', 'li', function(){
     $(this).css('text-decoration','line-through');
    
    })

});