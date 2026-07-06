function Animal(args) {	
	// local variables
	var _name;
	var _species;
	var _numberOfLegs;
	var _growlNoise;
	var _exterior;
	
	// set properties from args	
	if (args) {
		_name = args.name;
		_species = args.species;
		_numberOfLegs = args.numberOfLegs;
		_growlNoise = args.growlNoise;
		_exterior = args.exterior;
	}
	
	if (!_exterior) _exterior = { foo:'bar', fur: { color: 'orangeAndBlack' }, animal: this, objFoo: { animal: this, exterior: _exterior} };
	this.exterior = _exterior;	
	
	this.name = args.name;
	this.species = args.species;
	this.numberOfLegs = args.numberOfLegs;
	this.growlNoise = args.growlNoise;	
	
	this.databind();
}
/*
Animal.prototype = {
	get legs() { return this.numberOfLegs; },
	set legs(val) { this.numberOfLegs = val; }
}
*/

Animal.prototype.databind = function() {	
	// databinding
	Databinding.bind(this, 'name');
	Databinding.bind(this, 'species');
	Databinding.bind(this, 'numberOfLegs');
	Databinding.bind(this, 'growlNoise');
	Databinding.bind(this, 'exterior');
	
}

Animal.prototype.growl = function() {
	return this.growlNoise;
}