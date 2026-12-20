$(document).ready(function () {

 

  $('#action-btn').on('click', function () {
    document.title = 'Дела обновлены!';

    $('#todo-list li').each(function (index) {
      if (index % 2 === 0) {
       
        $(this).css('background-color', 'green');
      } else {
        
        $(this).css('background-color', 'pink');
      }
    });

    
    $('#todo-list').append('<li>Изучить jQuery</li>');
  });


  
  $('#name').on('blur', function () {
    if ($(this).val().trim() === '') {
      $(this).addClass('error');    
    } else {
      $(this).removeClass('error');
    }
  });

 
  $('#my-form').on('submit', function (event) {
    event.preventDefault(); 

    var name = $('#name').val().trim();

    if (name === '') {
      $('#name').addClass('error');
      $('#greeting').text('Введите имя!');
      return;
    }

    $('#greeting').text('Привет, ' + name + '!');
  });

});