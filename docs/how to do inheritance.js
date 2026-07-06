function ParentClass() { 
	this.parentVar=222; 
	this.parentMethod = function() { return 'ParentMethod says: childVar='+this.childVar; }; 
	this.overridenMethod = function() { return 'ParentClass > overridenMethod says hi'; };
};
function ChildClass() { 
	this.childVar=333; 
	this.childMethod = function() { return 'ChildMethod says: parentVar='+this.parentVar; }; 
	this.overridenMethod = function() { return 'ChildClass > overridenMethod says howdy'; };
};
function GrandParentClass() {
	this.grandParentVar = 111;
	this.grandParentMethod = function() { return 'GrandParentMethod says: childVar='+this.childVar+' and parentVar='+this.parentVar; };
}

// after ParentClass is fully defined, but before instantiating any ChildClass instances...

ParentClass.prototype = new GrandParentClass();
ChildClass.prototype = new ParentClass();

// then...

var c = new ChildClass();

// c now has all methods and properties of both, and they work together
// ChildClass automatically overrides all similarly-named methods in ParentClass, with no possibility of calling super()

console.log(c.childVar);
console.log(c.parentVar);
console.log(c.grandParentVar);
console.log(c.childMethod());
console.log(c.parentMethod());
console.log(c.grandParentMethod());
console.log(c.overridenMethod());