AnimalProxy = {};
	
AnimalProxy.createDemoAnimal = function() {
	var animal = new Animal({name:'tiger',species:'tigris tigris',numberOfLegs:4,growlNoise:'RROOOAAAARRRR!'});
	/*animal.name = 'tiger';
	animal.species = 'tigris tigris';
	animal.numberOfLegs = 4;
	animal.growlNoise = 'RRROOOOAAAARRRR!!!';
	animal.exterior = { foo:'bar', fur: { color: 'orangeAndBlack' } };
	animal.databind();*/
	return animal;
}

AnimalProxy.createRandomAnimal = function() {
	var name;
	var species;
	var numberOfLegs;
	var growlNoise;
	var exterior;
	
	switch(Math.floor(Math.random()*26)) {
		case 0: name = 'Aardvark'; numberOfLegs=4; break;
		case 1: name = 'Bat'; numberOfLegs=2; break;
		case 2: name = 'Cheetah'; numberOfLegs=4; break;
		case 3: name = 'Deinonychus'; numberOfLegs=2; break;
		case 4: name = 'Elephant'; numberOfLegs=4; break;
		case 5: name = 'Ferret'; numberOfLegs=4; break;
		case 6: name = 'Giraffe'; numberOfLegs=4; break;
		case 7: name = 'Hippopotamus'; numberOfLegs=4; break;
		case 8: name = 'Ibix'; numberOfLegs=2; break;
		case 9: name = 'Jackal'; numberOfLegs=4; break;
		case 10: name = 'Koala'; numberOfLegs=4; break;
		case 11: name = 'Lemur'; numberOfLegs=4; break;
		case 12: name = 'Mastadon'; numberOfLegs=4; break;
		case 13: name = 'Narwhal'; numberOfLegs=0; break;
		case 14: name = 'Opossum'; numberOfLegs=4; break;
		case 15: name = 'Parakeet'; numberOfLegs=2; break;
		case 16: name = 'Quelea'; numberOfLegs=2; break;
		case 17: name = 'Rabbit'; numberOfLegs=4; break;
		case 18: name = 'Sand Dollar'; numberOfLegs=0; break;
		case 19: name = 'Tortoise'; numberOfLegs=4; break;
		case 20: name = 'Unicorn'; numberOfLegs=4; break;
		case 21: name = 'Vicuña'; numberOfLegs=4; break;
		case 22: name = 'Wombat'; numberOfLegs=4; break;
		case 23: name = 'Xinjiani Ground-Jay'; numberOfLegs=2; break;
		case 24: name = 'Yak'; numberOfLegs=4; break;
		case 25: name = 'Zebra'; numberOfLegs=4; break;
	}
	
	switch(Math.floor(Math.random()*10)) {
		case 0: growlNoise = 'ROAR!'; break;
		case 1: growlNoise = 'SKREE!'; break;
		case 2: growlNoise = 'MOO!'; break;
		case 3: growlNoise = 'BAAA!'; break;
		case 4: growlNoise = 'OINK!'; break;
		case 5: growlNoise = 'SHNARF!'; break;
		case 6: growlNoise = 'TWEET!'; break;
		case 7: growlNoise = 'GOBBLE!'; break;
		case 8: growlNoise = 'BLEET!'; break;
		case 9: growlNoise = 'MAKAK!'; break;
		case 10: growlNoise = 'SHAZOO!'; break;
	}
	
	var furColor = AnimalProxy.getRandomColor();
	exterior = { fur: { color: furColor } };
	
	var animal = new Animal({name:name,species:'',numberOfLegs:numberOfLegs,growlNoise:growlNoise,exterior:exterior});
	return animal;
}

AnimalProxy.createZoo = function() {
	var zoo = [];
	for (var i = 0; i < 100; i++) {
		zoo.push(AnimalProxy.createRandomAnimal());
	}
	return zoo;
}

AnimalProxy.getRandomColor = function() {
	var color;
	switch(Math.floor(Math.random()*10)) {
		case 0: color = 'brown'; break;
		case 1: color = 'white'; break;
		case 2: color = 'black'; break;
		case 3: color = 'red'; break;
		case 4: color = 'orange'; break;
		case 5: color = 'white and black striped'; break;
		case 6: color = 'orange and black striped!'; break;
		case 7: color = 'feathers'; break;
		case 8: color = 'blue'; break;
		case 9: color = 'purple'; break;
		case 10: color = 'octarine'; break;
	}
	return color;
}