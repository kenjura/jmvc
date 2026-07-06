function TabBar(options) {
	// set local properties based on options
	this.dataSource = options.dataSource;
	this.dataField = options.dataField;
	this.id = options.id;
	this.target = options.target;
	this.viewStack = options.viewStack;
	
	// set defaults, if options were null
	//if (this.dataSource==null) error('TabBar > dataSource cannot be null.');
	//if (this.dataField==null) error('TabBar > dataField cannot be null.');
	if (this.id==null) this.id = 'TabBar'+Math.floor(Math.random()*10000);
	
	// register notification interests
	Controller.register('TabBar_Update',this.render,this);
	Controller.register('TabBar_TabClicked',this.handleTabClicked,this);
}

TabBar.prototype.handleTabClicked = function(tabName) {
	if (this.viewStack) {
		this.viewStack.setView(tabName);
	}
}

TabBar.prototype.render = function(target) {
	var template = Template.retrieve(Application.config.templateRoot+'TabBar.html');
	
	var data = { id:this.id, dataSource:this.dataSource, dataField:this.dataField };
	
	var html = Template.render(template,data);
	if (target!=null) target.innerHTML = html;
	else if (this.target!=null) this.target.innerHTML = html;
	return html;
}