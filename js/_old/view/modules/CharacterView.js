function CharacterView(options) {
	// private properties
	this.components = [];
	
	// set local properties based on options
	this.character = options.character;
	this.id = options.id;
	
	// set defaults, if options were null
	if (this.character==null) this.character = CharacterProxy.createNewCharacter();
	if (this.id==null) this.id = 'CharacterView'+Math.floor(Math.random()*10000);
	
	
	// list notification interests
	Controller.register('InvalidateCharacterData',this.update,this);
	Controller.register('CharacterView_AddNewLevel',this.handleAddNewLevel,this);
	Controller.register('CharacterView_AddNewFeat',this.handleAddNewFeat,this);
	Controller.register('CharacterView_DeleteLevel',this.handleDeleteLevel,this);
	Controller.register('CharacterView_DeleteFeat',this.handleDeleteFeat,this);
	Controller.register('CharacterView_TrainSkill',this.handleTrainSkill,this);
}

CharacterView.prototype.handleAddNewLevel = function() {
	Controller.notify('AddNewLevel',this.character);
}

CharacterView.prototype.handleDeleteLevel = function(level) {
	CharacterProxy.deleteLevel(level, this.character, this.system);
	Controller.notify('InvalidateCharacterData');
}

CharacterView.prototype.handleAddNewFeat = function() {
	Controller.notify('AddNewFeat',this.character);
}
CharacterView.prototype.handleDeleteFeat = function(id) {
	this.character.deleteFeat(id);
	Controller.notify('InvalidateCharacterData');
}

CharacterView.prototype.handleTrainSkill = function(args) {
	this.character.getSkill(args.skillName).trained = args.value == 'true';
	Controller.notify('InvalidateCharacterData');
}

CharacterView.prototype.update = function() {
	this.delete();
	this.render();
}

CharacterView.prototype.addComponent = function(component) {
	// component = handle to instance of an IComponent
	this.components.push(component);
}

CharacterView.prototype.render = function(target) {
	// data
	this.data = { 
		id:this.id,
		character:this.character, 
		system:this.system
	}
	
	var template = Template.retrieve(Application.config.templateRoot+'CharacterView.html');
	var html = Template.render(template,this.data);
	if (target==null) {
		target = document.createElement('div');
		target.setAttribute('id',this.id);
		document.body.appendChild(target);
	}
	target.innerHTML = html;
}

CharacterView.prototype.delete = function() {
	var node = document.getElementById(this.id);
	node.parentNode.removeChild(node);
}