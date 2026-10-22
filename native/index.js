const arrowFn = () => {
    console.log('стрелочная функция');
}
function onMainClick(){
    console.log('main');
    arrowFn();
}
function onCardClick(){
    console.log('card');
}
function onMaxBtnClick(){
    console.log('max');
}