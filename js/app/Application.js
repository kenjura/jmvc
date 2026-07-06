function Application() {
	this.foo = 'foo';
	this.animal;
	this.zoo;
}
Application.prototype = new JMVC_Application();
Application.prototype.tagName = 'Application';
Application.prototype.template = '<h1>Application</h1>'+
	'<p>Animal1: {{animal1}}</p>'+
	'<p>{{button1}}</p>'+
	'<p>{{button2}}</p>'+
	'<p>{{button3}}</p>'+
	'<p>{{button4}}</p>'+
	'{~loop:zoo~}'+
	'{{zooAnimal[~i~]}}'+
	'{~end loop~}';

var application = new Application();
application.id = 'application';