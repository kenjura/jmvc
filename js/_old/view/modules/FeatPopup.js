function FeatPopup(options) {
	// private properties
	this.components = [];
	
	// set local properties based on options
	if (options) {
		this.id = options.id;
		this.system = options.system;
		this.character = options.character;
	}
	
	// set defaults, if options were null
	if (this.id==null) this.id = 'FeatPopup'+Math.floor(Math.random()*10000);
	if (this.system==null) this.system = Application.system;
	if (this.character==null) error('FeatPopup > character is a required field.');
	
	// list notification interests
	Controller.register('FeatPopup_FeatClicked',this.handleFeatClick,this);
}

FeatPopup.prototype.handleFeatClick = function(payload) {
	var featName = payload.featName;
	this.character.addFeat(featName);
	Controller.notify('CloseAllPopups');
	Controller.notify('InvalidateCharacterData');
}

FeatPopup.prototype.addComponent = function(component) {
	// component = handle to instance of an IComponent
	this.components.push(component);
}

FeatPopup.prototype.render = function(target) {	
	// data
	this.featList = this.system.getFeatsWithAllowed(this.character);
	
	var template = Template.retrieve(Application.config.templateRoot+'FeatPopup.html');
	var html = Template.render(template,this);
	if (target!=null) target.innerHTML = html;
	return html;
}

FeatPopup.prototype.delete = function() {
	var node = document.getElementById(this.id);
	node.parentNode.removeChild(node);
}