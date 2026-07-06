function ViewStack(options) {	
	// set local properties based on options
	this.id = options.id;
	this.target = options.target;
	this.views = options.views;
	this.tabBar = options.tabBar;
	
	// set defaults, if options were null
	//if (this.dataSource==null) error('ViewStack > dataSource cannot be null.');
	//if (this.dataField==null) error('ViewStack > dataField cannot be null.');
	if (this.id==null) this.id = 'ViewStack'+Math.floor(Math.random()*10000);
	
	// register notification interests
	Controller.register('ViewStack_Update',this.render,this);
}

ViewStack.prototype.render = function(target) {
	var template = Template.retrieve(Application.config.templateRoot+'ViewStack.html');
	
	var data = { id:this.id, views:this.views };
	
	var html = Template.render(template,data);
	if (target!=null) target.innerHTML = html;
	else if (this.target!=null) this.target.innerHTML = html;
	return html;
}