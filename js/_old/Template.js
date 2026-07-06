var Template = {};

Template.cache = new Array();

Template.retrieve = function(location, onRetrieve) {
	// location = mandatory, valid URL to template location
	// onRetrieve = optional function. 
	//   If present, called on async load, with body as parameter.
	//   Else, will use sync call to get template, then return body.
	
	var sync = (onRetrieve == null);
	
	// check cache first
	for (var i in Template.cache) {
		if (Template.cache[i].location == location) {
			if (!sync) onRetrieve.call(Template.cache[i].body);
			else return Template.cache[i].body;
		}
	}
	
	// go get template via AJAX
	var xhr = new XMLHttpRequest();
	xhr.open("GET", location+'?timestamp=' + new Date().getTime(), !sync);
	if (!sync) {
		xhr.onreadystatechange = function() {
			if (this.readyState=='4' && this.status != '200') error('Template > retrieve > AJAX error, status '+this.status+'. Response='+this.responseText);
			if (this.readyState=='4' && this.status == '200') Template.handleRetrieve(this, onRetrieve);
		}
	}
	
	xhr.send();
	
	if (sync) {
		Template.cache.push( { location: location, body: xhr.responseText } );
		return xhr.responseText;
	}
}

Template.handleRetrieve = function(xhr, onRetrieve) {
	var body = xhr.responseText;
	
	Template.cache.push( { location: location, body: body } );
	onRetrieve.call(body);
}

Template.render = function(body, data, module) {
	// given a template body, renders a template
	// body = html from Template.handleRetrieve
	// data = data object of some kind
	// module = handle to module or component matching this template (optional)
	// markup language:
	//   {~data.foo~}	simply evaluates data.foo
	//   {~loop:data.bar~} ... {~row.baz~} ... {~end loop~}	loops through array data.bar.  inside loop, data.bar[i] is "row".  row.baz evaluates in obvious way.
	
	verbose('Template.render. data='+data.name+'. body='+body);
	
	Template.renderPasses = 0;
	//Template.renderPass(body, data);	// recursive approach, not currently used
	
	// first pass: loops
	body = body.replace( /{~loop:(.*?)~}([\s\S]*?){~end loop~}/gi , replaceInLoop );
	
	function replaceInLoop(entireMatch, loopObject, loopBody) {
		//info ('Found a loop. LoopObject='+loopObject+'.');
		var ret = '';
		var collection;
		try { 
			if (loopObject.indexOf('data.') > -1) collection = eval(loopObject);
			else if (loopObject.indexOf(':')==0) collection = eval(loopObject.substr(1));
			else collection = eval('data.'+loopObject);
		} catch (e) {
			error('Template > render > 1st-pass evaluation error. Tried to evaluate loop object "'+loopObject+'" but failed. Error='+e.message);
			return '(?)';
		}
		for (var i in collection) {
			var row = collection[i];
			
			var rowHtml = '';
			
			// normal evals
			rowHtml = loopBody.replace( /{~(.*?)~}/gi  , function(entireMatch, evalObject) {
				try {
					if (evalObject.indexOf('row.') > -1 || evalObject.indexOf('data.') > -1) return eval(evalObject);
					else return eval('row.'+evalObject);
				} catch(e) {
					error('Template > render > 1st-pass evaluation error. Tried to evaluate row expression "'+evalObject+'" but failed. Error='+e.message);
					return '(?)';
				}
			});
			
			// literal JS evals
			rowHtml = rowHtml.replace( /{:([\s\S]*?):}/gi , function(entireMatch, evalStr) {
				try {
					return eval(evalStr);
				} catch(e) {
					error('Template > render > evaluation error. Tried to evaluate row expression "'+evalStr+'" but failed. Error='+e.message);
					return '(?)';
				}		
			});
			
			// conditional evals
			rowHtml = rowHtml.replace( /{\?([\s\S]*?)\?([\s\S]*?)\?([\s\S]*?)\?}/gi , function(entireMatch, condition, ifTrue, ifFalse) {
				try {
					if (eval(condition)) {return ifTrue} else {return ifFalse}
				} catch(e) {
					error('Template > render > evaluation error. Tried to evaluate conditional expression "if '+condition+' then '+ifTrue+' else '+ifFalse+'" but failed. Error='+e.message);
					return '(?)';
				}		
			});
			
			// nested templates
			rowHtml = rowHtml.replace( /{{(.*?)}}/gi , function(entireMatch, templateConstructor) {
				try {
					var evalStr;
					if (module) evalStr = 'module.addComponent(new '+templateConstructor+').render();'
					else evalStr = 'new '+templateConstructor+'.render();'
					return eval(evalStr);
				} catch(e) {
					error('Template > render > evaluation error in loop. Tried to evaluate nested tmeplate "'+evalStr+'" but failed. Error='+e.message);
					return '(?)';			
				}
			});
			
			
			ret += rowHtml;
			
			
		}
		return ret;
	};
	
	// second pass: evals
	body = body.replace( /{~(.*?)~}/gi , function(entireMatch, evalObject) {
		try {
			if (evalObject.indexOf('data.') > -1) return eval(evalObject);
			else return eval('data.'+evalObject);
		} catch(e) {
			error('Template > render > 2nd-pass evaluation error. Tried to evaluate eval expression "'+evalObject+'" but failed. Error='+e.message);
			return '(?)';
		}
	});
	
	// third pass: literal JavaScript
	body = body.replace( /{:([\s\S]*?):}/gi , function(entireMatch, evalStr) {
		try {
			return eval(evalStr);
		} catch(e) {
			error('Template > render > 3rd-pass evaluation error. Tried to evaluate literal JS expression "'+evalStr+'" but failed. Error='+e.message);
			return '(?)';
		}		
	});
	
	// fourth pass: nested templates
	body = body.replace( /{{(.*?)}}/gi , function(entireMatch, templateConstructor) {
		try {
			var evalStr;
			if (module) evalStr = 'module.addComponent(new '+templateConstructor+').render();'
			else evalStr = 'new '+templateConstructor+'.render();'
			return eval(evalStr);
		} catch(e) {
			error('Template > render > 4th-pass evaluation error. Tried to evaluate nested tmeplate "'+evalStr+'" but failed. Error='+e.message);
			return '(?)';			
		}
	});
	
	return body;
}

Template.renderPass = function(body, data) {
	// takes a pass at rendering, renders deepest tags first
}
