(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.Bitmap4 = function() {
	this.initialize(img.Bitmap4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,286,258);


(lib.fallback = function() {
	this.initialize(img.fallback);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,300,250);


(lib.Vans = function() {
	this.initialize(img.Vans);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,270,148);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.Symbol5 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Bitmap4();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol5, new cjs.Rectangle(0,0,286,258), null);


(lib.Symbol2 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.fallback();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol2, new cjs.Rectangle(0,0,300,250), null);


(lib.Button1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AAZA6IgZhHIgXBHIgJAAIglhzIAVAAIAVBEIAYhEIAHAAIAYBEIAVhEIAVAAIglBzg");
	this.shape.setTransform(119.475,22.05);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#FFFFFF").s().p("AglArQgMgQAAgbQAAgYANgRQAOgRAWAAQAXAAANAPQAOAPAAAcQAAAbgOAQQgNAQgYAAQgYAAgMgQgAgVgdQgHALAAASQAAATAHALQAGALAOAAQAOAAAHgLQAIgKAAgUQAAgogcAAQgNAAgIALg");
	this.shape_1.setTransform(106.8,21.975);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#FFFFFF").s().p("AAiA6Ig3hHIAABGIgUAAIAAhyIAKAAIA1BEIAAhEIAUAAIAABzg");
	this.shape_2.setTransform(95.775,22.05);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#FFFFFF").s().p("AglA6IAAhyIAYgBQAaAAANAJQAMAIAAASQAAAmgtAAIgKgBIAAArgAgRgCIAIABQANAAAHgEQAGgGABgKQAAgSgcABIgHAAg");
	this.shape_3.setTransform(81.5,21.95);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#FFFFFF").s().p("AglArQgMgQAAgbQAAgYANgRQAOgRAWAAQAYAAANAPQANAPAAAcQAAAbgOAQQgOAQgXAAQgXAAgNgQgAgVgdQgHALAAASQAAATAGALQAIALANAAQAOAAAHgLQAJgKgBgUQAAgogcAAQgOAAgHALg");
	this.shape_4.setTransform(70.95,21.975);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#FFFFFF").s().p("AAXA5IAAgzIgtAAIAAAzIgUAAIAAhxIAUAAIAAAtIAtAAIAAgtIAUAAIAABxg");
	this.shape_5.setTransform(59.8,21.975);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#FFFFFF").s().p("AgiAzIAIgSQAMAIALAAQASAAgBgMQABgGgFgGQgEgFgMgGQgNgGgFgEQgFgFgCgFQgCgGgBgHQAAgOAKgIQAKgJAOAAQAUAAAJAHIgGASQgKgIgMAAQgHAAgDAEQgEAEAAAFQAAAKAVALQALAGAFADQAFAFADAGQADAHAAAHQAAAOgMAJQgKAJgSAAQgQAAgNgIg");
	this.shape_6.setTransform(50.25,21.975);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D71920").s().p("AspDSQgeAAAAgeIAAlnQAAgeAeAAIZTAAQAeAAAAAeIAAFnQAAAegeAAg");
	this.shape_7.setTransform(84,21);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_7},{t:this.shape_6},{t:this.shape_5},{t:this.shape_4},{t:this.shape_3},{t:this.shape_2},{t:this.shape_1},{t:this.shape}]}).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(0,0,168,42);


(lib.Symbol4 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.btn = new lib.Button1();
	this.btn.name = "btn";
	this.btn.setTransform(84,21,1,1,0,0,0,84,21);
	new cjs.ButtonHelper(this.btn, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol4, new cjs.Rectangle(0,0,168,42), null);


(lib.Symbol3 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.Symbol2();
	this.instance.setTransform(150,125,1,1,0,0,0,150,125);

	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D71920").s().p("Aw8EYQgeAAAAgeIAAnzQAAgeAeAAMAh5AAAQAeAAAAAeIAAHzQAAAegeAAg");
	this.shape.setTransform(168.5,133.05);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape},{t:this.instance}]}).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.Symbol3, new cjs.Rectangle(0,0,300,250), null);


// stage content:
(lib._2DAnimationGroup14fixedlink = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [0];
	// timeline functions:
	this.frame_0 = function() {
		var _this = this;
		/*
		Clicking on the specified symbol instance executes a function.
		*/
		_this.btn.on('click', function(){
		/*
		Loads the URL in a new browser window.
		*/
		window.open('https://v-surge.github.io/vans-find-your-pair/', '_top');
		});
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(267));

	// ButtonLayer
	this.btn = new lib.Symbol4();
	this.btn.name = "btn";
	this.btn.setTransform(450,133,1,1,0,0,0,84,21);
	new cjs.ButtonHelper(this.btn, 0, 1, 1);

	this.timeline.addTween(cjs.Tween.get(this.btn).wait(25).to({x:438},0).wait(1).to({x:426.05},0).wait(1).to({x:414.1},0).wait(1).to({x:402.15},0).wait(1).to({x:390.2},0).wait(1).to({x:378.2},0).wait(1).to({x:366.25},0).wait(1).to({x:354.3},0).wait(1).to({x:342.35},0).wait(1).to({x:330.4},0).wait(1).to({x:318.4},0).wait(1).to({x:306.45},0).wait(1).to({x:294.5},0).wait(1).to({x:282.55},0).wait(1).to({x:270.6},0).wait(1).to({x:258.6},0).wait(1).to({x:246.65},0).wait(1).to({x:234.7},0).wait(1).to({x:222.75},0).wait(1).to({x:210.8},0).wait(1).to({x:198.8},0).wait(1).to({x:186.85},0).wait(1).to({x:174.9},0).wait(1).to({x:162.95},0).wait(1).to({x:151},0).wait(71).to({x:139},0).wait(1).to({x:127.05},0).wait(1).to({x:115.1},0).wait(1).to({x:103.15},0).wait(1).to({x:91.2},0).wait(1).to({x:79.3},0).wait(1).to({x:67.3},0).wait(1).to({x:55.35},0).wait(1).to({x:43.4},0).wait(1).to({x:31.45},0).wait(1).to({x:19.5},0).wait(1).to({x:7.55},0).wait(1).to({x:-4.45},0).wait(1).to({x:-16.4},0).wait(1).to({x:-28.35},0).wait(1).to({x:-40.3},0).wait(1).to({x:-52.25},0).wait(1).to({x:-64.2},0).wait(1).to({x:-76.2},0).wait(1).to({x:-88.15},0).wait(1).to({x:-100.1},0).wait(1).to({x:-112.05},0).wait(1).to({x:-124},0).wait(1).to({x:-135.95},0).wait(1).to({x:-147.95},0).wait(123));

	// Bitmap_4
	this.instance = new lib.Symbol5();
	this.instance.setTransform(743,129,1,1,0,0,0,143,129);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(25).to({x:731},0).wait(1).to({x:719},0).wait(1).to({x:707},0).wait(1).to({x:695},0).wait(1).to({x:683},0).wait(1).to({x:671},0).wait(1).to({x:659},0).wait(1).to({x:647},0).wait(1).to({x:635},0).wait(1).to({x:623},0).wait(1).to({x:611},0).wait(1).to({x:599},0).wait(1).to({x:587},0).wait(1).to({x:575},0).wait(1).to({x:563},0).wait(1).to({x:551},0).wait(1).to({x:539},0).wait(1).to({x:527},0).wait(1).to({x:515},0).wait(1).to({x:503},0).wait(1).to({x:491},0).wait(1).to({x:479},0).wait(1).to({x:467},0).wait(1).to({x:455},0).wait(1).to({x:443},0).wait(71).to({scaleX:1.0052,scaleY:1.0052,x:431.7},0).wait(1).to({scaleX:1.0104,scaleY:1.0104,x:420.45,y:129.05},0).wait(1).to({scaleX:1.0156,scaleY:1.0156,x:409.2,y:129},0).wait(1).to({scaleX:1.0208,scaleY:1.0208,x:397.9,y:129.05},0).wait(1).to({scaleX:1.026,scaleY:1.026,x:386.65,y:129},0).wait(1).to({scaleX:1.0312,scaleY:1.0312,x:375.4},0).wait(1).to({scaleX:1.0364,scaleY:1.0364,x:364.15,y:129.05},0).wait(1).to({scaleX:1.0416,scaleY:1.0416,x:352.9,y:129},0).wait(1).to({scaleX:1.0468,scaleY:1.0468,x:341.65,y:129.05},0).wait(1).to({scaleX:1.052,scaleY:1.052,x:330.4,y:129},0).wait(1).to({scaleX:1.0572,scaleY:1.0572,x:319.15,y:129.05},0).wait(1).to({scaleX:1.0624,scaleY:1.0624,x:307.85},0).wait(1).to({scaleX:1.0676,scaleY:1.0676,x:296.6,y:129},0).wait(1).to({scaleX:1.0728,scaleY:1.0728,x:285.35,y:129.05},0).wait(1).to({scaleX:1.078,scaleY:1.078,x:274.1,y:129},0).wait(1).to({scaleX:1.0832,scaleY:1.0832,x:262.85,y:129.05},0).wait(1).to({scaleX:1.0884,scaleY:1.0884,x:251.6,y:129},0).wait(1).to({scaleX:1.0936,scaleY:1.0936,x:240.35},0).wait(1).to({scaleX:1.0988,scaleY:1.0988,x:229.1,y:129.05},0).wait(1).to({scaleX:1.104,scaleY:1.104,x:217.8,y:129},0).wait(1).to({scaleX:1.1092,scaleY:1.1092,x:206.55,y:129.05},0).wait(1).to({scaleX:1.1144,scaleY:1.1144,x:195.3,y:129},0).wait(1).to({scaleX:1.1196,scaleY:1.1196,x:184.05,y:129.05},0).wait(1).to({scaleX:1.1248,scaleY:1.1248,x:172.8},0).wait(1).to({scaleX:1.13,scaleY:1.13,x:161.6,y:129},0).wait(50).to({x:146.25},0).wait(1).to({x:130.9},0).wait(1).to({x:115.55},0).wait(1).to({x:100.2},0).wait(1).to({x:84.9},0).wait(1).to({x:69.55},0).wait(1).to({x:54.2},0).wait(1).to({x:38.85},0).wait(1).to({x:23.5},0).wait(1).to({x:8.2},0).wait(1).to({x:-7.15},0).wait(1).to({x:-22.5},0).wait(1).to({x:-37.85},0).wait(1).to({x:-53.2},0).wait(1).to({x:-68.5},0).wait(1).to({x:-83.85},0).wait(1).to({x:-99.2},0).wait(1).to({x:-114.55},0).wait(1).to({x:-129.9},0).wait(1).to({x:-145.2},0).wait(1).to({x:-160.55},0).wait(25).to({_off:true},1).wait(27));

	// fallback_png
	this.instance_1 = new lib.Symbol3();
	this.instance_1.setTransform(450,125,1,1,0,0,0,150,125);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(25).to({x:438},0).wait(1).to({x:426},0).wait(1).to({x:414},0).wait(1).to({x:402},0).wait(1).to({x:390},0).wait(1).to({x:378},0).wait(1).to({x:366},0).wait(1).to({x:354},0).wait(1).to({x:342},0).wait(1).to({x:330},0).wait(1).to({x:318},0).wait(1).to({x:306},0).wait(1).to({x:294},0).wait(1).to({x:282},0).wait(1).to({x:270},0).wait(1).to({x:258},0).wait(1).to({x:246},0).wait(1).to({x:234},0).wait(1).to({x:222},0).wait(1).to({x:210},0).wait(1).to({x:198},0).wait(1).to({x:186},0).wait(1).to({x:174},0).wait(1).to({x:162},0).wait(1).to({x:150},0).wait(71).to({x:138.05},0).wait(1).to({x:126.1},0).wait(1).to({x:114.15},0).wait(1).to({x:102.2},0).wait(1).to({x:90.25},0).wait(1).to({x:78.3},0).wait(1).to({x:66.3},0).wait(1).to({x:54.35},0).wait(1).to({x:42.4},0).wait(1).to({x:30.45},0).wait(1).to({x:18.5},0).wait(1).to({x:6.55},0).wait(1).to({x:-5.45},0).wait(1).to({x:-17.4},0).wait(1).to({x:-29.35},0).wait(1).to({x:-41.3},0).wait(1).to({x:-53.25},0).wait(1).to({x:-65.2},0).wait(1).to({x:-77.2},0).wait(1).to({x:-89.15},0).wait(1).to({x:-101.1},0).wait(1).to({x:-113.05},0).wait(1).to({x:-125},0).wait(1).to({x:-136.95},0).wait(1).to({x:-148.95},0).wait(95).to({_off:true},1).wait(27));

	// Layer_1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#D71920").s().p("AucA8IAAh3Ic5AAIAAB3g");
	this.shape.setTransform(147.5,172);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#D71920").s().p("Au1A8IAAh3IdrAAIAAB3g");
	this.shape_1.setTransform(147.575,172);

	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.f("#D71920").s().p("AvPA8IAAh3IefAAIAAB3g");
	this.shape_2.setTransform(147.625,172);

	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.f("#D71920").s().p("AvoA8IAAh3IfRAAIAAB3g");
	this.shape_3.setTransform(147.725,172);

	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.f("#D71920").s().p("AwBA8IAAh3MAgEAAAIAAB3g");
	this.shape_4.setTransform(147.8,172);

	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.f("#D71920").s().p("AwbA8IAAh3MAg3AAAIAAB3g");
	this.shape_5.setTransform(147.85,172);

	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("#D71920").s().p("Aw0A8IAAh3MAhpAAAIAAB3g");
	this.shape_6.setTransform(147.925,172);

	this.shape_7 = new cjs.Shape();
	this.shape_7.graphics.f("#D71920").s().p("AxOA8IAAh3MAicAAAIAAB3g");
	this.shape_7.setTransform(148,172);

	this.shape_8 = new cjs.Shape();
	this.shape_8.graphics.f("#D71920").s().p("AxnA8IAAh3MAjPAAAIAAB3g");
	this.shape_8.setTransform(148.05,172);

	this.shape_9 = new cjs.Shape();
	this.shape_9.graphics.f("#D71920").s().p("AyBA8IAAh3MAkDAAAIAAB3g");
	this.shape_9.setTransform(148.15,172);

	this.shape_10 = new cjs.Shape();
	this.shape_10.graphics.f("#D71920").s().p("AyaA8IAAh3MAk1AAAIAAB3g");
	this.shape_10.setTransform(148.225,172);

	this.shape_11 = new cjs.Shape();
	this.shape_11.graphics.f("#D71920").s().p("AyzA8IAAh3MAlnAAAIAAB3g");
	this.shape_11.setTransform(148.275,172);

	this.shape_12 = new cjs.Shape();
	this.shape_12.graphics.f("#D71920").s().p("AzNA8IAAh3MAmaAAAIAAB3g");
	this.shape_12.setTransform(148.35,172);

	this.shape_13 = new cjs.Shape();
	this.shape_13.graphics.f("#D71920").s().p("AzmA8IAAh3MAnNAAAIAAB3g");
	this.shape_13.setTransform(148.4,172);

	this.shape_14 = new cjs.Shape();
	this.shape_14.graphics.f("#D71920").s().p("Az/A8IAAh3MAn/AAAIAAB3g");
	this.shape_14.setTransform(148.475,172);

	this.shape_15 = new cjs.Shape();
	this.shape_15.graphics.f("#D71920").s().p("A0ZA8IAAh3MAozAAAIAAB3g");
	this.shape_15.setTransform(148.575,172);

	this.shape_16 = new cjs.Shape();
	this.shape_16.graphics.f("#D71920").s().p("A0yA8IAAh3MAplAAAIAAB3g");
	this.shape_16.setTransform(148.625,172);

	this.shape_17 = new cjs.Shape();
	this.shape_17.graphics.f("#D71920").s().p("A1LA8IAAh3MAqXAAAIAAB3g");
	this.shape_17.setTransform(148.7,172);

	this.shape_18 = new cjs.Shape();
	this.shape_18.graphics.f("#D71920").s().p("A1lA8IAAh3MArLAAAIAAB3g");
	this.shape_18.setTransform(148.775,172);

	this.shape_19 = new cjs.Shape();
	this.shape_19.graphics.f("#D71920").s().p("A1+A8IAAh3MAr9AAAIAAB3g");
	this.shape_19.setTransform(148.825,172);

	this.shape_20 = new cjs.Shape();
	this.shape_20.graphics.f("#D71920").s().p("A2XA8IAAh3MAsvAAAIAAB3g");
	this.shape_20.setTransform(148.9,172);

	this.shape_21 = new cjs.Shape();
	this.shape_21.graphics.f("#D71920").s().p("A2xA8IAAh3MAtjAAAIAAB3g");
	this.shape_21.setTransform(149,172);

	this.shape_22 = new cjs.Shape();
	this.shape_22.graphics.f("#D71920").s().p("A3KA8IAAh3MAuVAAAIAAB3g");
	this.shape_22.setTransform(149.05,172);

	this.shape_23 = new cjs.Shape();
	this.shape_23.graphics.f("#D71920").s().p("A3kA8IAAh3MAvJAAAIAAB3g");
	this.shape_23.setTransform(149.125,172);
	this.shape_23._off = true;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape}]}).to({state:[{t:this.shape_1}]},1).to({state:[{t:this.shape_2}]},1).to({state:[{t:this.shape_3}]},1).to({state:[{t:this.shape_4}]},1).to({state:[{t:this.shape_5}]},1).to({state:[{t:this.shape_6}]},1).to({state:[{t:this.shape_7}]},1).to({state:[{t:this.shape_8}]},1).to({state:[{t:this.shape_9}]},1).to({state:[{t:this.shape_10}]},1).to({state:[{t:this.shape_11}]},1).to({state:[{t:this.shape_12}]},1).to({state:[{t:this.shape_13}]},1).to({state:[{t:this.shape_14}]},1).to({state:[{t:this.shape_15}]},1).to({state:[{t:this.shape_16}]},1).to({state:[{t:this.shape_17}]},1).to({state:[{t:this.shape_18}]},1).to({state:[{t:this.shape_19}]},1).to({state:[{t:this.shape_20}]},1).to({state:[{t:this.shape_21}]},1).to({state:[{t:this.shape_22}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).to({state:[{t:this.shape_23}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.shape_23).wait(23).to({_off:false},0).wait(244));

	// Vans__png
	this.instance_2 = new lib.Vans();
	this.instance_2.setTransform(15,54);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({_off:true},240).wait(27));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-172.1,108.3,1058.1,166.5);
// library properties:
lib.properties = {
	id: '3454F10A376CB0479557B0FDBE0604D2',
	width: 300,
	height: 250,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/Bitmap4.png", id:"Bitmap4"},
		{src:"images/fallback.png", id:"fallback"},
		{src:"images/Vans.png", id:"Vans"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['3454F10A376CB0479557B0FDBE0604D2'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;