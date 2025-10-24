let calen = prompt('напиши отценку')

switch (calen) {
    case '1' :
        alert('разачерованно')
        break;
    case '2' :
        alert('плохо')
        break;
    case '3' :
        alert('не плохо')
        break;
    case '4' :
        alert('отлично')
        break;
    case '5' :
        alert('замечательно')
        break;
    default:
        alert('напиши от одного до пяти!')
        break;
}