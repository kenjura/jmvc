Interpreter = {};

Interpreter.interpretCalculatedAs = function(character,formula,baseValue,system,doBreakdown) {
	// interprets a "calculated as" formula (examples below)
	// REQUIRED ARGUMENTS:
	//   character: instance of Character
	//   formula: string. The formula to interpret (see below)
	//   baseValue: Number. Base value of attribute.
	//   system: instance of System
	// OPTIONAL ARGUMENTS:
	//   doBreakdown: boolean. Instead of normal return, return an object breaking down each component of the final value.
	// EXPLANATION:
	// example formula: value + str - dex
	//   this class will look up the final value of "str" and "dex" (given the character and system)
	//   then perform the following math:  baseValue + (value of str) - (value of dex)
	//   then return that value
	// WARNING: formulas that reference the container attribute will be infinitely recursive!!!
	
	var breakdown = {};
	
	var attributeRegEx = /([^\+\-\*\/\^ ]+)/g;
	
	// step 1: find all attributes in formula and get their values
	var attributeNames = formula.match( attributeRegEx );
	
	// step 2: for each attribute, find its value
	//   optional: cache values to avoid duplicate lookups (this is unlikely to be needed)
	var attributes = [{name:'value',value:baseValue}];
	for (var i = 0; i < attributeNames.length; i++) {
		if (attributeNames[i]=='value') continue;
		if (attributeNames[i]=='level') continue;
		if (!isNaN(attributeNames[i])) continue;
		var attr = { name:attributeNames[i] , value:character.getAttribute(attributeNames[i]).getValue('mod') };
		attributes.push(attr);
	}
	
	// step 3: replace attribute names with their values
	formula = formula.replace( attributeRegEx , function(match, attrName) {
		if (!isNaN(attrName)) return attrName;
		if (attrName=='level') {
			if (doBreakdown) { breakdown[attrName] = character.level; return 0; }
			return character.level;
		}
		for (var i = 0; i < attributes.length; i++) {
			if (attributes[i].name==attrName) {
				if (doBreakdown) { breakdown[attrName] = attributes[i].value; return 0; }
				else return attributes[i].value;
			}
		}
	});
	
	// step 3.5: if breakdown, return now
	if (doBreakdown) return breakdown;
	
	// step 4: do the actual calculation
	var result = eval(formula);
	
	return result;
}