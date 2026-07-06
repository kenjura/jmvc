FormulaInterpreter = {};

FormulaInterpreter.interpretCalculatedAs = function(character,formula,baseValue,system) {
	warning('FormulaInterpreter.interpretCalculatedAs: DEPRECATED!!!');
	// example formula: value + str - dex
	//   this class will look up the final value of "str" and "dex" (given the character and system)
	//   then perform the following math:  baseValue + (value of str) - (value of dex)
	//   then return that value
	// WARNING: formulas that reference the container attribute will be infinitely recursive!!!
	
	var attributeRegEx = /([^\+\-\*\/\^ ]+)/g;
	
	// step 1: find all attributes in formula and get their values
	var attributeNames = formula.match( attributeRegEx );
	
	// step 2: for each attribute, find its value
	//   optional: cache values to avoid duplicate lookups (this is unlikely to be needed)
	var attributes = [{name:'value',value:baseValue}];
	for (var i = 0; i < attributeNames.length; i++) {
		if (attributeNames[i]=='value') continue;
		if (attributeNames[i]=='level') continue;
		var attr = { name:attributeNames[i] , value:SystemProxy.calculateAttributeValue(character,attributeNames[i],system) };
		attributes.push(attr);
	}
	
	// step 3: replace attribute names with their values
	formula = formula.replace( attributeRegEx , function(match, attrName) {
		if (attrName=='level') return character.level;
		for (var i = 0; i < attributes.length; i++) {
			if (attributes[i].name==attrName) return attributes[i].value;
		}
	});
	// step 4: do the actual calculation
	var result = eval(formula);
	
	return result;
}