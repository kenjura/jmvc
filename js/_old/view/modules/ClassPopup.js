function ClassPopup(options) {
	// private properties
	this.components = [];
	
	// set local properties based on options
	this.id = options.id;
	this.system = options.system;
	this.character = options.character;
	
	// set defaults, if options were null
	if (this.id==null) this.id = 'ClassPopup'+Math.floor(Math.random()*10000);
	if (this.system==null) this.system = Application.system;
	if (this.character==null) error('ClassPopup > character is a required field.');
	
	// data
	this.classList = SystemProxy.getClassList(this.system);
	
	// list notification interests
	Controller.register('ClassPopup_ClassClicked',this.handleClassClick,this);
}

ClassPopup.prototype.handleClassClick = function(payload) {
	var className = payload.className;
	var numberOfLevels = payload.numberOfLevels;
	CharacterProxy.addClassLevels(className,numberOfLevels,this.character,this.system);
	Controller.notify('CloseAllPopups');
	Controller.notify('InvalidateCharacterData');
}

ClassPopup.prototype.addComponent = function(component) {
	// component = handle to instance of an IComponent
	this.components.push(component);
}

ClassPopup.prototype.render = function(target) {
	var template = Template.retrieve(Application.config.templateRoot+'ClassPopup.html');
	var html = Template.render(template,this);
	if (target!=null) target.innerHTML = html;
	return html;
}

ClassPopup.prototype.delete = function() {
	var node = document.getElementById(this.id);
	node.parentNode.removeChild(node);
}