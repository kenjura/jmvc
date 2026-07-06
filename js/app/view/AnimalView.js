function AnimalView(args) {
	if (args) {
		this.id = args.id;
		this.data = args.data;
	}
	Controller.register('DataBoundValueChanged',this.handleDataBoundValueChanged,this);
	//this.foo = eval('this.data._name');
	//eval('this.foo=this.data.name');
	//this.foo = { value:this.data.name, toString: function() { return this.value.toString(); } };
}

AnimalView.isInComponentLibrary = true;
AnimalView.prototype = new JMVC_Component();
/*AnimalView.prototype.handleDataBoundValueChanged = function(data) {
	if (data.object==this.data) Controller.notify('TEMP_ForceRefresh'); //this.parent.requestUpdate();
}*/
AnimalView.prototype.className = 'AnimalView';
AnimalView.prototype.tagName = 'AnimalView';
AnimalView.prototype.template = 
	'<div id="{~id~}" class="AnimalView">\
		<ul>\
			<li>Hello I am a {~data.name~}.</li>\
			<li>My fur is {~data.exterior.fur.color~}.</li>\
			<li>I have {~data.legs~} legs.</li>\
			<li>{~data.growl()~}</li>\
		</ul>\
	</div>';