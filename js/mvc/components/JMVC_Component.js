var jmvcComponentDependencyCheck = 'jmvcComponentDependencyCheck';

function JMVC_Component() {
	this.components = [];
	
	if (this.id) Controller.register('DataBoundValueChanged',this.handleDataBoundValueChanged,this);
}

// core
JMVC_Component.isInComponentLibrary = false;
JMVC_Component.prototype.id = null;
JMVC_Component.prototype.data = null;
JMVC_Component.prototype.className = 'JMVC_Component'; // class name, for use in CSS
JMVC_Component.prototype.tagName = 'Component'; // tag name as represented in HTML
JMVC_Component.prototype.evalContext = null; // if null, assumed to be global

// events
JMVC_Component.prototype.click = null;

// deprecated?
JMVC_Component.prototype.parent;
JMVC_Component.prototype.html;
JMVC_Component.prototype.components;

// methods
JMVC_Component.prototype.getHTMLNode = function() {
	var e = g(this.id);
	if (!e) error('JMVC_Component > postRender > could not find HTML element matching this component. ID='+this.id);
	return e;
}
JMVC_Component.prototype.addComponent = function(component) {
	// to-do: add global ID support
	//    easy: limit all IDs of all components across entire tree to be unique
	//    harder: allow each component to have its own ID scope; still enforce unique IDs within scope
	
	// for now...
	if (!component.id) { error('JMVC_Component > addComponent > you tried to add a component with no ID. Component object to follow.'); error(component); return; }
	
	// add as child node
	this.components.push(component);
	
	// set child node's parent value
	component.parent = this;
}
JMVC_Component.prototype.getComponent = function(id) {
	for (var i = 0; i < this.components.length; i++) {
		if (this.components[i] && this.components[i].id == id) return this.components[i];
	}
};
JMVC_Component.prototype.handleDataBoundValueChanged = function() {
	verbose('JMVC_Component > handleDataBoundValueChanged > begin. component className='+this.className+', id='+this.id);
	//verbose(this);
	//Controller.notify('TEMP_ForceRefresh'); 
	this.update();
}
JMVC_Component.prototype.preRender = function() {
	// meant to be overridden
}
JMVC_Component.prototype.postRender = function() {
	// meant to be overridden
}
JMVC_Component.prototype.creationComplete = function() {
	// meant to be overridden
}

JMVC_Component.prototype.eval = function(str) {
	//verbose('JMVC_Component('+this.tagName+'#'+this.id+') > eval > attempting to eval: '+str);
	//verbose(this);
	if (str.substr(0,1)=='~'&&str.substr(-1,1)=='~') str = str.substr(1,str.length-2);
	try {
		return eval(str); // global scope
	} catch(e) {
		try {
			return eval('this.'+str); // local scope
		} catch(e) {
			error('JMVC_Component('+this.tagName+'#'+this.id+') > eval > could not eval "'+str+'" in either global or local scope. Error message: '+e.message);
			return;
		}
	}
	
}

JMVC_Component.prototype.render = function() {
	this.preRender();
	
	// evaluate any evals
	for (var i in this) {
		var prop = this[i];
		if (typeof(prop)!='string') continue;
		if (i=='template') continue;
		if (prop.substr(0,1)=='{'&&prop.substr(-1,1)=='}') 
			this[i] = this.eval(prop.substr(1,prop.length-2));
		else if (prop.indexOf('{')>-1) {
			var _this = this;
			this[i] = prop.replace( /\{([^\}]*)\}/g , function(entireMatch, strToEval) {
				return _this.eval(strToEval);
			});
		}
	}
	/*
	if (!this.data) this.data = {};
	if (typeof(this.data)=='string') this.data = eval(this.data);
	this.data.innerHTML = this.innerHTML;
	*/
	
	/*
	// handle databound expressions
	var comp = this;
	innerHTML = this.template;
	innerHTML = innerHTML.replace( /{([^}]*)}/gi , function(entireMatch, strToEval) {
		// strToEval could be one of two things: either a literal JS expression, such as "application.foo"...
		//  -- or an expression in the components scope, such as "foo", meaning "this.foo"
		
		var val = null;
		try {
			val = eval(strToEval);
		} catch(e) {
			val = eval('comp.'+strToEval);
		}
		
		if (typeof(val)=='string'&&val.substr(0,1)=='{'&&val.substr(-1,1)=='}') {
			val = eval(val.substr(1,val.length-2));
		}
		
		return val;
	});
	*/
	
	// render innerHTML
	//  -- this.innerHTML contains the original innerHTML of the JVML node.
	//  -- if the template contains {~innerHTML~}, that will be placed there. Otherwise, it is ignored.
	//  -- the var innerHTML below will contain the actual, rendered innerHTML of the entire component
	var innerHTML = '';
	innerHTML = Template.render(this);
	
	
	
	
	// render outerHTML
	//var outerHTML = '<span id="'+this.id+'" class="'+this.className+'">'+innerHTML+'</span>';
	// for now, assuming all templates render outerhtml properly
	var outerHTML = innerHTML;
		
	this.postRender();
		
	return outerHTML;
}
JMVC_Component.prototype.renderOld = function(innerHTML) {
	// step 1: render all child nodes (this is recursive)
	for (var i = 0; i < this.components.length; i++) {
		this.components[i].render();
	}
	
	// step 1.5
	this.preRender();
	
	// step 2: render self
	if (!this.data) this.data = {};
	this.data.innerHTML = innerHTML;
	this.html = Template.render(this);
	
	// step 3: add mandatory ID tag
	// before you do, check to see if one already exists
	var firstLine = this.html.match( /(.*?)$/m );
	if (!firstLine || firstLine=='') { 
		error('JMVC_Component > render> bizarre error. Template has no first line.');
		return '';
	}
	if (!firstLine.length || firstLine.length<1) {
		error('JMVC_Component > render> bizarre error. Match failed.');
		return '';		
	}
	if (firstLine[0].indexOf('id="'+this.id+'"')<0) {
		var header = '<span id="'+this.id+'" class="'+this.className+'">';
		var footer = '</span>';
		this.html = header + this.html + footer;
	}
	
	this.postRender.call(this);
	
	return this.html;
}
JMVC_Component.prototype.update = function() {
	var target = document.getElementById(this.id);
	if (!target) {
		error('JMVC_Component > update > ERROR: could not find any element with id "'+this.id+'".');
		return;
	}
	
	// to do: start at top level and work down. if parent is re-rendering, no need to re-render child
	
	// for now...
	this.preRender();
	var time1 = (new Date()).getTime();
	target.innerHTML = Template.render(this);
	var time2 = (new Date()).getTime();
	info('JMVC_Component > update > rendered in '+(time2-time1)+' ms');
	
	this.postRender.call(this);
}
JMVC_Component.prototype.requestUpdate = function() {
	// am I the top-level app? if so, call render()
	
	// NOT IMPLEMENTED
}

JMVC_Component.prototype.template = '';



// static
JMVC_Component.getComponentByHTMLNodeId = function(id,baseComponent) {
	var components;
	if (!baseComponent) components = c;
	else components = baseComponent.components;
	
	for (var i = 0; i < components.length; i++) {
		if (components[i].id == id) return components[i];
		if (components[i].components && components[i].components.length) {
			var ret = JMVC_Component.getComponentByHTMLNodeId(id,components[i]);
			if (ret) return ret;
		}
	}
	
	return null;
}