Databinding = {};

Databinding.bind = function(object, propertyName) {
	
	// to do: check to see if property exists. if not, create it. if so, move on.
	if (object[propertyName]) {
		if (object['_'+propertyName]) {
			error('JMVC_Databinding > bind > ERROR: cannot bind property "'+propertyName+'", as property "_'+propertyName+'" already exists in parent object. Object to follow.');
			error(object);
			return;
		}
		object['_'+propertyName] = object[propertyName];
	}
	
	var target = object['_'+propertyName];

	// if property is an object, it is necessary to drill down and bind to all child objects
	// must be careful to avoid infinite recursion! to do so, I'll use a cheap hack. "For now", he says.
	var tag = true;//Math.floor(Math.random()*999999999);

	object.dataBindingTag = tag;
	if (typeof(target)=='object') {
		for (var i in target) {
			// if this object has already been tagged, just skip it
			if (typeof(target[i])=='object'&&target[i].dataBindingTag&&target[i].dataBindingTag==tag) {
				//warn('avoiding infinite recursion for object '+i);
				continue;
			}
			
			// replace parameter with local parameter
			//target['_'+i] = target[i];
			
			// bind property
			Databinding.bind(target,i,'_'+i);
		}
	}

	// use Object.defineProperty to set getter/setter. But IE <9 doesn't support. 
	try {
		Object.defineProperty(object, propertyName, {
			get : function() { 
				return target;
			},  
			set : function(val) {
				target = val;
				Databinding.requestUpdate({object:object,propertyName:propertyName,value:val});
			},
			enumerable : false});
	} catch(e) {
		try {
			object.__defineGetter__(propertyName, function() { return target; });
			object.__defineSetter__(propertyName, function(val) { target = val; Databinding.requestUpdate({object:object,value:val}); });
		} catch(e) {
			error('JMVC_Databinding > bind > ERROR: Browser does not support either method of assigning getters.');
		}
	}
	
	// to do: go through tree and clean up tags
}	

Databinding.timer;
Databinding.requestUpdate = function(payload) {
	// payload = { object: object containing bound value, value: new value of said value }
	
	if (Databinding.timer)
		window.clearTimeout(Databinding.timer);
	
	Databinding.timer = window.setTimeout(function() { 
		Controller.notify('DataBoundValueChanged',payload);
	}, 100);
}
	
/*
Databinding.bind = function(object, propertyName, localVariableName) {
	// creates databinding hooks on a given property of a given object
	// warning: this may only be done to a property that does not exist yet
	// if you have a property "foo" that you want to databind, change the local variable to "_foo" or something.
	// this function will add the property "foo", tied to "_foo", with databinding.
	// REQUIRED:
	//    object = instance of some object
	//    propertyName = name of property in object instance to create
	//    localVariableName = name of object's existing local variable that holds the value of the new property
	
	var target = object[localVariableName];
	
	// if property is an object, it is necessary to drill down and bind to all child objects
	// must be careful to avoid infinite recursion! to do so, I'll use a cheap hack. "For now", he says.
	var tag = Math.floor(Math.random()*999999999);
	if (typeof(target)=='object') {
		for (var i in target) {
			// if this object has already been tagged, just skip it
			if (typeof(target[i])=='object'&&target[i].dataBindingTag&&target[i].dataBindingTag==tag) continue;
			
			// replace parameter with local parameter
			target['_'+i] = target[i];
			
			// bind property
			Databinding.bind(target,i,'_'+i);
		}
	}
	
	Object.defineProperty(object, propertyName, {
		get : function() { 
			return target;
		},  
		set : function(val) {
			target = val;
			Controller.notify('DataBoundValueChanged',{object:object,value:val});
		},
        enumerable : true});

	object.dataBindingTag = tag;
	
	// to do: go through tree and clean up tags
}
*/

if (Object.prototype.__defineGetter__&&!Object.defineProperty) {
   Object.defineProperty=function(obj,prop,desc) {
      if ("get" in desc) obj.__defineGetter__(prop,desc.get);
      if ("set" in desc) obj.__defineSetter__(prop,desc.set);
   }
}


Databinding.evaluate = function(strToEval, thisObj) {
	superVerbose('Databinding > evaluate > evaluating "'+strToEval+'". thisObj to follow...');
	superVerbose(thisObj);
	
	if (typeof(strToEval)!='string') return '(?)';
	
	if (strToEval.substr(0,1)=='{' && strToEval.substr(-1,1)=='}') {
		strToEval = strToEval.substr(1,strToEval.length-2);
	}
	
	try { 
		return eval('thisObj.'+strToEval);
	} catch(e) {
		try {
			return eval(strToEval);
		} catch(e) {
			error('Databinding > evaluate > could not evaluate string "'+strToEval+'" in either context. thisObj to follow...');
			error(thisObj);
		}
	}
	return '(?)';
}