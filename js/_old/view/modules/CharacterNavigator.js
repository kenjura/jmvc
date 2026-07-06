function CharacterNavigator(options) {
	// private properties
	this.components = [];
	
	// set local properties based on options
	this.id = options.id;
	this.characters = options.characters;
	
	// set defaults, if options were null
	if (this.id==null) this.id = 'CharacterNavigator'+Math.floor(Math.random()*10000);
	
	
	// list notification interests
	Controller.register('InvalidateCharacterData',this.update,this);
}

CharacterNavigator.prototype.update = function() {
	this.delete();
	this.render();
}

CharacterNavigator.prototype.addComponent = function(component) {
	// component = handle to instance of an IComponent
	this.components.push(component);
}

CharacterNavigator.prototype.render = function(target) {
	// data	
	this.data = { 
		id:this.id,
		tabBarDataSource:this.characters,
		tabBarDataField:'name',
		viewStackViews:null
	}
	
	var template = Template.retrieve(Application.config.templateRoot+'CharacterNavigator.html');
	var html = Template.render(template,this.data);
	if (target==null) {
		target = document.createElement('div');
		target.setAttribute('id',this.id);
		document.body.appendChild(target);
	}
	target.innerHTML = html;
}

CharacterNavigator.prototype.delete = function() {
	var node = document.getElementById(this.id);
	node.parentNode.removeChild(node);
}