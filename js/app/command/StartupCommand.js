function StartupCommand() {
	
}
StartupCommand.prototype = new JMVC_Command();

StartupCommand.prototype.execute = function() {
	info('StartupCommand > execute > begin.');
	
	// get data
	application.animal = AnimalProxy.createDemoAnimal();
	application.zoo = AnimalProxy.createZoo();
	
	// technically, you can do this whenever, but might as well wait until the data is at least initialized
	JMVC_JVML.parseAndRenderDocument();
}

StartupCommand.prototype.handleChangeAnimalType = function() {
	application.animal.name = 'NOTATALLATIGER';
}

StartupCommand.prototype.handleAddOneLeg = function() {
	for (var i = 0; i < application.zoo.length; i++) {
		application.zoo[i].numberOfLegs++;
	}
}

StartupCommand.prototype.handleRemoveOneLeg = function() {
	for (var i = 0; i < application.zoo.length; i++) {
		application.zoo[i].numberOfLegs--;
	}
}

StartupCommand.prototype.handleRandomizeColors = function() {
	for (var i = 0; i < application.zoo.length; i++) {
		application.zoo[i].exterior.fur.color = AnimalProxy.getRandomColor();
	}
}

var startupCommand = new StartupCommand();



StartupCommand.prototype.TEMP_doStartupStuff = function() {
	error('StartupCommand > TEMP_doStartupStuff > DO NOT USE THIS FUNCTION.');
	return;
	/*
	info(new Date());
	document.body.innerHTML = application.render();	
	*/
}