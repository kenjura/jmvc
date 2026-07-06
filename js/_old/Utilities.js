function inArray(array, element) {
	for (var i = 0; i < array.length; i++) {
		if (array[i] == element) return true;
	}
	return false;
}
function cBool(value) {
	switch (String(value).toLowerCase()) {
		case "true": case "1": return true;
		case "false": case "0": return false;
		default: 
			error('Utilities > cBool > invalid value "'+value+'". Cannot convert to boolean.');
			return null;
	}
}
function trimStr(str, maxChars) {
	if (str.length > maxChars) return str.substr(0,maxChars)+'...';
	else return str;
}
function toProperCase(s)
{
  return s.toLowerCase().replace(/^(.)|\s(.)/g, 
          function($1) { return $1.toUpperCase(); });
}
function scoreToModNumber(score) {
	return Math.floor((score-10)/2);
}
function scoreToModString(score) {
	var mod = scoreToModNumber(score);
	if (mod>=0) return "+"+mod;
	else return ""+mod;
}
function formatModifier(number) {
	if (number>=0) return "+"+number;
	else return ""+number;	
}
function cloneSimpleObject(sourceObject) {
	var newObj = {};
	for (var i in sourceObject) {
		newObj[i] = sourceObject[i];
	}
	return newObj[i];
}
function mergeObjects(superiorObject,inferiorObject) {
	// merges all properties of inferiorObject into superiorObject, returns superiorObject, which retains its type
	for (var i in inferiorObject) {
		superiorObject[i] = inferiorObject[i];
	}
	return superiorObject;
}
function cloneArray(sourceArray) {
	var newArray = [];
	for (var i = 0; i < sourceArray.length; i++) {
		newArray.push(sourceArray[i]);
	}
	return newArray;
}
/*
Array.prototype.elementExists(element) {
	for (var i = 0; i < this.length; i++) {
		if (this[i]==element) return true;
	}
	return false;
}
*/
/* ------------------------------- COOKIES ------------------------- */
// courtesy of QuirksMode
function createCookie(name,value,days) {
	if (days) {
		var date = new Date();
		date.setTime(date.getTime()+(days*24*60*60*1000));
		var expires = "; expires="+date.toGMTString();
	}
	else var expires = "";
	document.cookie = name+"="+value+expires+"; path=/";
}

function readCookie(name) {
	var nameEQ = name + "=";
	var ca = document.cookie.split(';');
	for(var i=0;i < ca.length;i++) {
		var c = ca[i];
		while (c.charAt(0)==' ') c = c.substring(1,c.length);
		if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
	}
	return null;
}

function eraseCookie(name) {
	createCookie(name,"",-1);
}

/* ------------------------------- TRACING ------------------------- */

var TraceLevel = {};
TraceLevel.ERROR = 1;	
TraceLevel.WARNING = 2;
TraceLevel.INFO = 3;
TraceLevel.VERBOSE = 4;

var traceLevel = TraceLevel.INFO;

function error(str) { trace(str,TraceLevel.ERROR); }
function warning(str) { trace(str,TraceLevel.WARNING); }
function info(str) { trace(str,TraceLevel.INFO); }
function verbose(str) { trace(str,TraceLevel.VERBOSE); }

function trace(str, level) {
	if (level == null) level = TraceLevel.VERBOSE;
	/*
	switch (level) {
		case TraceLevel.ERROR: str = 'ERROR:    ' + str; break;
		case TraceLevel.WARNING: str = 'WARNING:' + str; break;
		case TraceLevel.INFO: str = 'INFO:      ' + str; break;
		case TraceLevel.VERBOSE: str = 'VERBOSE:' + str; break;
		default: str = 'Unknown trace level '+level;
	}
	*/
	if (level <= traceLevel) {
		try {
			switch(level) {
				case TraceLevel.ERROR: console.error(str); break;
				case TraceLevel.WARNING: console.warn(str); break;
				case TraceLevel.INFO: console.info(str); break;
				case TraceLevel.VERBOSE: console.log(str); break;
			}
		} catch (e) {
		
		}
	}
}

