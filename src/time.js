function devolverHora() {
    const fecha = new Date();
    const hora = fecha.getHours();
    let horaString
    let minutosString
    let segundosString

    if(hora < 10)
    {
        horaString = `0${hora}`
    } else {
        horaString = hora
    }

    const minutos = fecha.getMinutes();
    if(minutos < 10)
    {
        minutosString = `0${minutos}`
    } else {
        minutosString = minutos
    }

    const segundos = fecha.getSeconds();
    if(segundos < 10)
    {
        segundosString = `0${segundos}`
    } else{
        segundosString = segundos
    }

    return `${horaString}:${minutosString}:${segundosString}`;
}



function devolverFechacompleta() {
    const fecha = new Date();
    const dia = fecha.getDate();
    const mes = fecha.getMonth() + 1;
    const año = fecha.getFullYear();
    const hora = devolverHora();
    return `${dia}/${mes}/${año} ${hora}`;
}

export { devolverFechacompleta, devolverHora };