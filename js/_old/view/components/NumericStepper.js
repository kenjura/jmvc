function NumericStepper(options) {
	// set local properties based on options
	this.dataSource = options.dataSource;
	this.dataField = options.dataField;
	this.id = options.id;
	
	// set defaults, if options were null
	if (this.dataSource==null) error('NumericStepper > dataSource cannot be null.');
	if (this.dataField==null) error('NumericStepper > dataField cannot be null.');
	if (this.id==null) this.id = 'NumericStepper'+Math.floor(Math.random()*10000);
	
	// register notification interests
	Controller.register('NumericStepper_Change',this.handleChange,this);
}

NumericStepper.prototype.render = function(target) {
	var template = Template.retrieve(Application.config.templateRoot+'NumericStepper.html');
	var html = Template.render(template,this);
	if (target!=null) target.innerHTML = html;
	return html;
}

NumericStepper.prototype.delete = function() {
	var node = document.getElementById(this.id);
	node.parentNode.removeNode(node);
}

NumericStepper.prototype.handleChange = function(args) {
	// since every instance of NumericStepper handles every 'NumericStepper_Change' event, we'll have to find out which one we're looking for. should be simple...
	if (args.id!=this.id) { return; }
	
	// now then. let's make the change
	this.dataSource[this.dataField] += Number(args.delta);
	
	// inform any interested parties
	Controller.notify('InvalidateCharacterData');	// to do: limit only to applicable Character
}



