function walkDog(){

	setTimeout(() => {
		console.log("You walk the dog");
	}, 1500);
}

function cleanKitch(){
    setTimeout(() => {
		console.log("You clean the kitchen");
	}, 2500);
}

function takeOutTrash(){
	setTimeout(() => {
		console.log("You take out the trash");
	}, 500);
}



function walkDog(callback){

	setTimeout(() => {
		console.log("You walk the dog");
		callback();
	}, 1500);
}

function cleanKitch(callback){
	setTimeout(() => {
		console.log("You clean the kitchen");
        callback();
	}, 2500);
}

function takeOutTrash(callback){
	setTimeout(() => {
		console.log("You take out the trash");
		callback();
	}, 500);
}

walkDog( () => {
	cleanKitchen( () => { 
		takeOutTrash( () => console.log("You finished all the chores"));
	})
})






