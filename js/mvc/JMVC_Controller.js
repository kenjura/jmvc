var Controller = {};

Controller.registeredObjects;
Controller.register = function(notification, handler, thisObj) {
	if (Controller.registeredObjects == null) Controller.registeredObjects = new Array();
	
	// does the registration already exist? if so, don't duplicate
	for (var i = 0; i < Controller.registeredObjects.length; i++) {
		if (Controller.registeredObjects[i].notification == notification && Controller.registeredObjects[i].handler == handler && Controller.registeredObjects[i].thisObj == thisObj) {
			warning('Controller > register > Duplicate registration detected. notification='+notification+', obj to follow.');
			warning(thisObj);
			return;
		}
	}
	
	// since we got this far, it must not be a duplicate. make a new entry
	Controller.registeredObjects.push({notification:notification,handler:handler,thisObj:thisObj});
}
	
Controller.notify = function(notification, args) {	
	verbose('Controller > notify > received notification "'+notification+'". args='+args);
	
	// step 1: if anyone has registered to be notified of this event, call them now
	if (Controller.registeredObjects == null) Controller.registeredObjects = new Array();
	for (var i = 0; i < Controller.registeredObjects.length; i++) {
		var obj = Controller.registeredObjects[i];
		if (obj.notification==notification) {
			superVerbose('Controller > notify > calling handler. notification='+notification+', thisObj='+obj.thisObj+', args='+args+', handler='+obj.handler);
			obj.handler.call(obj.thisObj, args);
		}
	}
	
}

Controller.dump = function() {
	for (var i = 0; i < Controller.registeredObjects.length; i++) {
		var o = Controller.registeredObjects[i];
		var n = o.notification;
		var h = o.handler;
		var t = o.thisObj;
		if (t instanceof JMVC_Component) t = '[Component: '+t.tagName+'#'+t.id+']';
		info('Controller > dump > #'+i+': \n\tnotification='+o.notification+' \n\tthisObj='+t+' \n\thandler='+h);
	}
}