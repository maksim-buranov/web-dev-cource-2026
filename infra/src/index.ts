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
const sqr: (a: number) => number = (a) => a * a;
const sqr2 = (a: number) => a * a;