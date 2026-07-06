function Skill(args) {
	if (args) {
		this.name = args.name;
		this.character = args.character;
		this.system = args.system;
		this.basedOn = args.basedOn;
		this.trained = args.trained;
	}
}
Skill.prototype = {
    get value(){
	error('not yet implemented');
        return this._foo;
    }
};

Skill.prototype.display = function() {
	// displays a skill value as text
	// REQUIREMENTS: inherits requirements of this.getValue
	
	return formatModifier(this.getValue());
}

Skill.prototype.getValue = function() {
	// calculates a final skill value
	// REQUIRED ARGUMENTS: none
	// OPTIONAL ARGUMENTS: none
	// OTHER REQUIREMENTS:
	//   this.character must be an instance of Character; you cannot get the value of an attribute not assigned to a Character
	//   this.system must be an instance of System (this is probably set as a default in the constructor)
	
	// get base attribute value
	var baseAttr = this.character.getAttribute(this.basedOn,'alias');
	var baseAttrValue = baseAttr.getValue('mod');
	
	// trained?
	var trainedMod = this.trained ? 5 : 0;
	
	// get final value
	var finalValue = this.baseValue + baseAttrValue + trainedMod + Math.floor(this.character.level/2);
	
	// return
	return finalValue;
}

Skill.prototype.getBreakdown = function() {
	// returns an object representing the breakdown of all components of the final skill value
	// REQUIRED ARGUMENTS: none
	// OPTIONAL ARGUMENTS: none
	
	var breakdown = {};
	breakdown.baseValue = this.baseValue;
		
	var baseAttr = this.character.getAttribute(this.basedOn,'alias');
	breakdown[this.basedOn] = baseAttr.getValue('mod');
	
	breakdown.trained = this.trained ? 5 : 0;
		
	breakdown.level = Math.floor(this.character.level/2);
		
	// SHOULD USE THIS LINE return breakdown;
	// for now I'm lazy
	var str = '';
	for (var i in breakdown) {
		str += i + '=' + breakdown[i] + ', ';
	}
	return str;
}