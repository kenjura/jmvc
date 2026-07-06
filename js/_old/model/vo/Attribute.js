function Attribute(args) {
	if (args) {
		this.name = args.name;
		this.baseValue = args.baseValue;
		this.character = args.character;
		this.system = args.system;
		
		this.aliases = args.aliases;
		this.displayType = args.displayType;
		this.valueType = args.valueType;
		this.hidden = args.hidden;
		this.calculatedAs = args.calculatedAs;
	}
}
Attribute.prototype = {
    get value(){
	return this.getValue();
    }
};

Attribute.prototype.display = function(displayMode) {
	// displays an attribute as text
	// REQUIRED ARGUMENTS: none
	// OPTIONAL ARGUMENTS:
	//   displayMode: string. For attributes with a special displayType that allows multiple modes (such as d20stat), this selects which mode
	// OTHER REQUIREMENTS:
	//   this.character must be an instance of Character; you cannot get the value of an attribute not assigned to a Character
	//   this.system must be an instance of System (this is probably set as a default in the constructor)
	//if (displayMode==null) displayMode = 'normal';
	
	// calculate final value
	var valueMode = this.displayType=='d20stat' ? 'score' : '';
	var finalValue = this.getValue(valueMode);
	
	// determine attribute display type
	switch (this.displayType) {
		case 'd20stat':
			switch (displayMode) {
				case 'normal':
				case 'score':
					return finalValue;
				case 'mod':
				case 'modifier':
				case 'bonus':
					return scoreToModString(finalValue);
				case 'both':
				default:
					return finalValue+' ('+scoreToModString(finalValue)+')';
			}
			break;
		case 'base10':
			return 10 + finalValue;
		case 'normal':
		default:
			return finalValue;
	}
}

Attribute.prototype.getValue = function(valueMode) {
	// calculates a final attribute value
	// REQUIRED ARGUMENTS: none
	// OPTIONAL ARGUMENTS:
	//   valueMode: name of special value mode, if any
	// OTHER REQUIREMENTS:
	//   this.character must be an instance of Character; you cannot get the value of an attribute not assigned to a Character
	//   this.system must be an instance of System (this is probably set as a default in the constructor)

	if (valueMode==null) valueMode = '';
	var character = this.character;
	var system = this.system;
	
	// determine baseValue from character
	var baseValue = this.baseValue;	
	
	var calcValue;
	
	// calculate final value
	switch (this.calculatedAs) {
		case 'normal':
		case '':
			calcValue = baseValue;
			break;
		default:
			calcValue = Interpreter.interpretCalculatedAs(character,this.calculatedAs,baseValue,system);

	}
		
	// return value
	switch (this.valueType) {
		case 'd20stat':
			switch (valueMode) {
				case 'score': return calcValue;
				case 'mod': default: return scoreToModNumber(calcValue);
			}
		default:
			return calcValue;
	}
}

Attribute.prototype.getBreakdown = function() {
	// returns an object representing the breakdown of all components of the final attribute value
	// REQUIRED ARGUMENTS: none
	// OPTIONAL ARGUMENTS: none
	
	var breakdown = {};
	breakdown.baseValue = this.baseValue;
	
	if (this.calculatedAs != 'normal') {
		var breakdownFromFormula = Interpreter.interpretCalculatedAs(this.character,this.calculatedAs,this.baseValue,this.system,true);
		for (var i in breakdownFromFormula) {
			breakdown[i] = breakdownFromFormula[i];
		}
	}
	
	// SHOULD USE THIS LINE return breakdown;
	// for now I'm lazy
	var str = '';
	for (var i in breakdown) {
		str += i + '=' + breakdown[i] + ', ';
	}
	return str;
}