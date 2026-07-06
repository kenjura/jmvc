function Feat(args) {
	if (args) {
		this.name = args.name;
		this.character = args.character;
		this.system = args.system;
		this.featPrereqs = args.featPrereqs;
		this.otherPrereqs = args.otherPrereqs;
		this.buffs = args.buffs;
		this.benefits = args.benefits;
	}
}
Feat.prototype = {
	get isAllowed() { return this.getIsAllowed(); }
};

Feat.prototype.getIsAllowed = function() {
	// returns true if this feat may be taken by this character, and false if it may not be
	
	// things to check: feat prereqs, other prereqs
	
	// check feat prereqs
	var reqFeats = this.featPrereqs.replace(/ /g,'').split(',');
	for (var i in reqFeats) {
		if (this.character.getFeat(reqFeats[i])==null) return false;
	}
	
	return true;
}