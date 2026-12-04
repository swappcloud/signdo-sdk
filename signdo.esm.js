function e(e = "contain", t = "center") {
	return {
		objectFit: e === "cover" ? "cover" : "contain",
		objectPosition: t === "baseline" ? "center bottom" : t === "top-left" ? "left top" : "center center",
		width: e === "fit-width" ? "100%" : e === "fit-height" ? "auto" : "100%",
		height: e === "fit-height" ? "100%" : e === "fit-width" ? "auto" : "100%"
	};
}
// ../core/src/events.ts
function t(e, t) {
	return t.sequence > e;
}
// src/transport.ts
var n = class {
	options;
	source = null;
	pollTimer = null;
	lastSequence = 0;
	attempt = 0;
	closed = !1;
	constructor(e) {
		this.options = e;
	}
	start() {
		this.closed = !1, this.connect();
	}
	url(e) {
		return `${this.options.apiBase.replace(/\/$/, "")}${e}${e.includes("?") ? "&" : "?"}channelToken=${encodeURIComponent(this.options.channelToken)}`;
	}
	connect() {
		if (!this.closed) try {
			let e = new EventSource(this.url(`/v1/signature-transactions/${this.options.transactionId}/events`));
			this.source = e, e.onopen = () => {
				this.attempt = 0, this.stopPolling();
			}, e.onmessage = (e) => this.handle(e.data);
			for (let t of [
				"transaction.snapshot",
				"transaction.scanned",
				"transaction.signing_started",
				"transaction.signed",
				"transaction.delivered",
				"transaction.confirmed",
				"transaction.expired",
				"transaction.cancelled",
				"transaction.failed"
			]) e.addEventListener(t, (e) => this.handle(e.data));
			e.addEventListener("overloaded", () => {
				e.close(), this.startPolling();
			}), e.onerror = () => {
				if (e.close(), this.source = null, this.closed) return;
				this.startPolling(), this.attempt += 1;
				let t = Math.min(3e4, 500 * 2 ** this.attempt) * (.5 + Math.random() / 2);
				window.setTimeout(() => this.connect(), t);
			};
		} catch (e) {
			this.options.onError?.(e), this.startPolling();
		}
	}
	handle(e) {
		let n;
		try {
			n = JSON.parse(e);
		} catch {
			return;
		}
		t(this.lastSequence, n) && (this.lastSequence = n.sequence, this.options.onEvent(n));
	}
	startPolling() {
		this.pollTimer !== null || this.closed || (this.pollTimer = window.setInterval(async () => {
			try {
				let e = await fetch(this.url(`/v1/signature-transactions/${this.options.transactionId}/status`));
				if (!e.ok) return;
				let t = await e.json();
				this.handle(JSON.stringify({
					eventId: "poll",
					transactionId: this.options.transactionId,
					sequence: t.sequence,
					type: `transaction.${t.status.toLowerCase()}`,
					timestamp: (/* @__PURE__ */ new Date()).toISOString(),
					status: t.status
				}));
			} catch {}
		}, 2e3));
	}
	stopPolling() {
		this.pollTimer !== null && (window.clearInterval(this.pollTimer), this.pollTimer = null);
	}
	close() {
		this.closed = !0, this.stopPolling(), this.source?.close(), this.source = null;
	}
};
// ../../../node_modules/.pnpm/dompurify@3.5.1/node_modules/dompurify/dist/purify.es.mjs
function r(e, t) {
	this.v = e, this.k = t;
}
function i(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function a(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (Array.isArray(e) && (n == null || n === (typeof Symbol < "u" && [][Symbol.iterator]) || n === []["@@iterator"])) return e;
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function o() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function s(e, t) {
	return a(e, t) || c(e, t) || o();
}
function c(e, t) {
	if (e) {
		if (typeof e == "string") return i(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? i(e, t) : void 0;
	}
}
function l(e) {
	var t, n;
	function i(t, n) {
		try {
			var o = e[t](n), s = o.value, c = s instanceof r;
			Promise.resolve(c ? s.v : s).then(function(n) {
				if (c) {
					var r = t === "return" && s.k ? t : "next";
					if (!s.k || n.done) return i(r, n);
					n = e[r](n).value;
				}
				a(!!o.done, n);
			}, function(e) {
				i("throw", e);
			});
		} catch (e) {
			a(2, e);
		}
	}
	function a(e, r) {
		e === 2 ? t.reject(r) : t.resolve({
			value: r,
			done: e
		}), (t = t.next) ? i(t.key, t.arg) : n = null;
	}
	this._invoke = function(e, r) {
		return new Promise(function(a, o) {
			var s = {
				key: e,
				arg: r,
				resolve: a,
				reject: o,
				next: null
			};
			n ? n = n.next = s : (t = n = s, i(e, r));
		});
	}, typeof e.return != "function" && (this.return = void 0);
}
l.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
	return this;
}, l.prototype.next = function(e) {
	return this._invoke("next", e);
}, l.prototype.throw = function(e) {
	return this._invoke("throw", e);
}, l.prototype.return = function(e) {
	return this._invoke("return", e);
};
var u = Object.entries, d = Object.keys, f = Object.setPrototypeOf, p = Object.isFrozen, m = Object.getPrototypeOf, ee = Object.getOwnPropertyDescriptor, h = Object.freeze, g = Object.seal, _ = Object.create, te = typeof Reflect < "u" && Reflect, ne = te.apply, v = te.construct;
h ||= function(e) {
	return e;
}, g ||= function(e) {
	return e;
}, ne ||= function(e, t) {
	var n = [...arguments].slice(2);
	return e.apply(t, n);
}, v ||= function(e) {
	return new e(...[...arguments].slice(1));
};
var y = D(Array.prototype.forEach), re = D(Array.prototype.lastIndexOf), ie = D(Array.prototype.pop), ae = D(Array.prototype.push), oe = D(Array.prototype.slice), se = D(Array.prototype.splice), ce = Array.isArray, le = O(Set), ue = D(Set.prototype.add), de = D(Set.prototype.has), fe = D(Set.prototype.delete), pe = O(Map), me = D(Map.prototype.get), he = D(Map.prototype.set), b = D(String.prototype.toLowerCase), ge = D(String.prototype.toString), _e = D(String.prototype.match), ve = D(String.prototype.replace), ye = D(String.prototype.indexOf), be = D(String.prototype.trim), x = D(Number.prototype.toString), xe = D(Boolean.prototype.toString), Se = typeof BigInt > "u" ? null : D(BigInt.prototype.toString), S = typeof Symbol > "u" ? null : D(Symbol.prototype.toString), C = D(Object.prototype.hasOwnProperty), w = D(Object.prototype.toString), Ce = RegExp.prototype.test, T = function(e, t) {
	return e instanceof RegExp && (e.lastIndex = 0), ne(Ce, e, [t]);
}, E = O(TypeError);
function D(e) {
	return function(t) {
		var n = [...arguments].slice(1);
		return ne(e, t, n);
	};
}
function O(e) {
	return function() {
		return v(e, [...arguments]);
	};
}
function k(e, t) {
	let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : b;
	if (f && f(e, null), !ce(t)) return e;
	let r = t.length;
	for (; r--;) {
		let i = t[r];
		if (typeof i == "string") {
			let e = n(i);
			e !== i && (p(t) || (t[r] = e), i = e);
		}
		e[i] = !0;
	}
	return e;
}
function we(e) {
	for (let t = 0; t < e.length; t++) C(e, t) || (e[t] = null);
	return e;
}
function Te(e) {
	let t = _(null);
	for (let r of u(e)) {
		var n = s(r, 2);
		let i = n[0], a = n[1];
		C(e, i) && (t[i] = ce(a) ? we(a) : a && typeof a == "object" && a.constructor === Object ? Te(a) : a);
	}
	return t;
}
function Ee(e) {
	let t = _(null), n = d(e), r = n.length;
	for (; r--;) t[n[r]] = e[n[r]];
	return t;
}
function De(e) {
	switch (typeof e) {
		case "string": return e;
		case "number": return x(e);
		case "boolean": return xe(e);
		case "bigint": return Se ? Se(e) : "0";
		case "symbol": return S ? S(e) : "Symbol()";
		case "undefined": return w(e);
		case "function":
		case "object": {
			if (e === null) return w(e);
			let t = e, n = A(t, "toString");
			if (typeof n == "function") {
				let e = n(t);
				return typeof e == "string" ? e : w(e);
			}
			return w(e);
		}
		default: return w(e);
	}
}
function A(e, t) {
	for (; e !== null;) {
		let n = ee(e, t);
		if (n) {
			if (n.get) return D(n.get);
			if (typeof n.value == "function") return D(n.value);
		}
		e = m(e);
	}
	function n() {
		return null;
	}
	return n;
}
function Oe(e, t) {
	for (; e !== null;) {
		let n = ee(e, t);
		if (n) return n.get ? D(n.get) : null;
		e = m(e);
	}
	return null;
}
function ke(e) {
	if (!e) return !1;
	try {
		return T(e, ""), !0;
	} catch {
		return !1;
	}
}
var Ae = h(/* @__PURE__ */ "a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr".split(".")), je = h(/* @__PURE__ */ "svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern".split(".")), Me = h([
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence"
]), Ne = h([
	"animate",
	"color-profile",
	"cursor",
	"discard",
	"font-face",
	"font-face-format",
	"font-face-name",
	"font-face-src",
	"font-face-uri",
	"foreignobject",
	"hatch",
	"hatchpath",
	"mesh",
	"meshgradient",
	"meshpatch",
	"meshrow",
	"missing-glyph",
	"script",
	"set",
	"solidcolor",
	"unknown",
	"use"
]), Pe = h(/* @__PURE__ */ "math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts".split(".")), Fe = h([
	"maction",
	"maligngroup",
	"malignmark",
	"mlongdiv",
	"mscarries",
	"mscarry",
	"msgroup",
	"mstack",
	"msline",
	"msrow",
	"semantics",
	"annotation",
	"annotation-xml",
	"mprescripts",
	"none"
]), Ie = h(["#text"]), Le = h(/* @__PURE__ */ "accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns".split(".")), Re = h(/* @__PURE__ */ "accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan".split(".")), ze = h(/* @__PURE__ */ "accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns".split(".")), Be = h([
	"xlink:href",
	"xml:id",
	"xlink:title",
	"xml:space",
	"xmlns:xlink"
]), Ve = g(/{{[\w\W]*|^[\w\W]*}}/g), He = g(/<%[\w\W]*|^[\w\W]*%>/g), Ue = g(/\${[\w\W]*/g), We = g(/{{|}}|\${|<%|%>/), Ge = g(/[^\t\n\f\r ]/), Ke = g(/\u0000/g), qe = g(/^data-[\-\w.\u00B7-\uFFFF]+$/), Je = g(/^aria-[\-\w]+$/), Ye = g(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Xe = g(/^(?:\w+script|data):/i), Ze = g(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), Qe = g(/^html$/i), $e = g(/^[a-z][.\w]*(-[.\w]+)+$/i), et = g(/<[/\w!]/g), tt = g(/<[/\w]/g), nt = g(/<[/\w]|^-?>|--!?>|<!-$/g), rt = g(/<\/no(script|embed|frames)/i), it = g(/\/>/i), at = g(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), ot = g(/^[\r\n\t ]+/), j = {
	element: 1,
	text: 3,
	processingInstruction: 7,
	comment: 8,
	document: 9,
	documentFragment: 11
}, st = h(k({}, [
	"style",
	"script",
	"xmp",
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"noscript"
])), ct = h(k({}, ["textarea", "title"])), lt = h(k({}, [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"embed",
	"frame",
	"hr",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
])), ut = function() {
	return typeof window > "u" ? null : window;
}, dt = function(e, t) {
	if (typeof e != "object" || typeof e.createPolicy != "function") return null;
	let n = null, r = "data-tt-policy-suffix";
	t && t.hasAttribute(r) && (n = t.getAttribute(r));
	let i = "dompurify" + (n ? "#" + n : "");
	try {
		return e.createPolicy(i, {
			createHTML(e) {
				return e;
			},
			createScriptURL(e) {
				return e;
			}
		});
	} catch {
		return console.warn("TrustedTypes policy " + i + " could not be created."), null;
	}
}, ft = function() {
	return {
		afterSanitizeAttributes: [],
		afterSanitizeElements: [],
		afterSanitizeShadowDOM: [],
		beforeSanitizeAttributes: [],
		beforeSanitizeElements: [],
		beforeSanitizeShadowDOM: [],
		uponSanitizeAttribute: [],
		uponSanitizeElement: [],
		uponSanitizeShadowNode: []
	};
}, M = function(e, t, n, r) {
	return C(e, t) && ce(e[t]) ? k(r.base ? Ee(r.base) : {}, e[t], r.transform) : n;
}, pt = function(e, t, n) {
	let r = C(e, t) ? e[t] : void 0;
	return r && typeof r == "object" ? Te(r) : n;
};
function mt() {
	let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : ut(), t = (e) => mt(e);
	if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== j.document || !e.Element) return t.isSupported = !1, t;
	let n = e.document, r = n, i = r.currentScript, a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter, l = e.DOMParser, d = e.MutationObserver, f = e.trustedTypes, p = s.prototype, m = A(p, "remove"), ee = A(p, "removeChild"), te = A(p, "removeAttributeNode"), ne = A(p, "nextSibling"), v = A(p, "childNodes"), x = A(p, "parentNode"), xe = A(p, "shadowRoot"), Se = A(p, "attributes"), S = o && o.prototype ? A(o.prototype, "nodeType") : null, w = o && o.prototype ? A(o.prototype, "nodeName") : null, Ce = o && o.prototype ? A(o.prototype, "ownerDocument") : null, D = function(e) {
		return S ? S(e) : e.nodeType;
	}, O = function(e) {
		return w ? w(e) : e.nodeName;
	}, we = Oe(p, "namespaceURI"), ht = function(e) {
		return we ? we(e) : e.namespaceURI;
	}, gt = function(e) {
		return D(e) === j.element ? Se(e) : null;
	};
	if (typeof a == "function") {
		let e = n.createElement("template");
		e.content && e.content.ownerDocument && (n = e.content.ownerDocument);
	}
	let N, P = "", _t, vt = !1, F = 0, I = function() {
		if (F > 0) throw E("A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the \"DOMPurify and Trusted Types\" section of the README.");
	}, L = function(e) {
		I(), F++;
		try {
			return N.createHTML(e);
		} finally {
			F--;
		}
	}, yt = function(e) {
		return N && Xt ? L(e) : e;
	}, bt = function(e) {
		I(), F++;
		try {
			return N.createScriptURL(e);
		} finally {
			F--;
		}
	}, xt = function() {
		return vt ||= (_t = dt(f, i), !0), _t;
	}, R = n, St = R.implementation, Ct = R.createNodeIterator, wt = R.createDocumentFragment, Tt = R.getElementsByTagName, Et = r.importNode, z = ft();
	t.isSupported = typeof u == "function" && typeof x == "function" && St && St.createHTMLDocument !== void 0;
	let Dt = Ve, Ot = He, kt = Ue, At = qe, jt = Je, Mt = Xe, Nt = Ze, Pt = $e, Ft = Ye, B = null, It = k({}, [
		...Ae,
		...je,
		...Me,
		...Pe,
		...Ie
	]), V = null, Lt = k({}, [
		...Le,
		...Re,
		...ze,
		...Be
	]), H = null, Rt = null, zt = null, U = Object.seal(_(null, {
		tagCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		},
		attributeCheck: {
			writable: !0,
			configurable: !1,
			enumerable: !0,
			value: null
		}
	})), Bt = !0, Vt = !0, Ht = !1, Ut = !0, W = !1, G = !0, K = !1, Wt = !1, Gt = null, Kt = null, qt = !1, Jt = !1, Yt = !1, Xt = !1, Zt = !0, Qt = !1, $t = "user-content-", en = !0, tn = !1, q = null, J = null, nn = !1, Y = null, rn = k({}, /* @__PURE__ */ "annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp".split(".")), an = null, on = k({}, [
		"audio",
		"video",
		"img",
		"source",
		"image",
		"track"
	]), sn = null, cn = k({}, [
		"alt",
		"class",
		"for",
		"id",
		"label",
		"name",
		"pattern",
		"placeholder",
		"role",
		"summary",
		"title",
		"value",
		"style",
		"xmlns"
	]), ln = "http://www.w3.org/1998/Math/MathML", un = "http://www.w3.org/2000/svg", X = "http://www.w3.org/1999/xhtml", dn = X, fn = !1, pn = null, mn = k({}, [
		ln,
		un,
		X
	], ge), hn = h(k({}, [
		"mi",
		"mo",
		"mn",
		"ms",
		"mtext"
	])), gn = null, _n = h(k({}, ["annotation-xml"])), vn = null, yn = h(_(null)), bn = k({}, [
		"title",
		"style",
		"font",
		"a",
		"script"
	]), xn = null, Sn = ["application/xhtml+xml", "text/html"], Z = null, Cn = null, wn = null, Tn = n.createElement("form"), En = function(e) {
		return e instanceof RegExp || e instanceof Function;
	}, Dn = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		e && typeof e == "object" || (e = {}), e = Te(e), xn = Sn.indexOf(e.PARSER_MEDIA_TYPE) === -1 ? "text/html" : e.PARSER_MEDIA_TYPE, Z = xn === "application/xhtml+xml" ? ge : b, B = M(e, "ALLOWED_TAGS", It, { transform: Z }), V = M(e, "ALLOWED_ATTR", Lt, { transform: Z }), pn = M(e, "ALLOWED_NAMESPACES", mn, { transform: ge }), sn = M(e, "ADD_URI_SAFE_ATTR", cn, {
			transform: Z,
			base: cn
		}), an = M(e, "ADD_DATA_URI_TAGS", on, {
			transform: Z,
			base: on
		}), Y = M(e, "FORBID_CONTENTS", rn, { transform: Z }), Rt = M(e, "FORBID_TAGS", _(null), { transform: Z }), zt = M(e, "FORBID_ATTR", _(null), { transform: Z }), nn = C(e, "USE_PROFILES") ? e.USE_PROFILES && typeof e.USE_PROFILES == "object" ? Te(e.USE_PROFILES) : e.USE_PROFILES : !1, Bt = e.ALLOW_ARIA_ATTR !== !1, Vt = e.ALLOW_DATA_ATTR !== !1, Ht = e.ALLOW_UNKNOWN_PROTOCOLS || !1, Ut = e.ALLOW_SELF_CLOSE_IN_ATTR !== !1, W = e.SAFE_FOR_TEMPLATES || !1, G = e.SAFE_FOR_XML !== !1, K = e.WHOLE_DOCUMENT || !1, Jt = e.RETURN_DOM || !1, Yt = e.RETURN_DOM_FRAGMENT || !1, Xt = e.RETURN_TRUSTED_TYPE || !1, qt = e.FORCE_BODY || !1, Zt = e.SANITIZE_DOM !== !1, Qt = e.SANITIZE_NAMED_PROPS || !1, en = e.KEEP_CONTENT !== !1, tn = e.IN_PLACE || !1, Ft = ke(e.ALLOWED_URI_REGEXP) ? e.ALLOWED_URI_REGEXP : Ye, dn = typeof e.NAMESPACE == "string" ? e.NAMESPACE : X, gn = pt(e, "MATHML_TEXT_INTEGRATION_POINTS", hn), vn = pt(e, "HTML_INTEGRATION_POINTS", _n);
		let t = pt(e, "CUSTOM_ELEMENT_HANDLING", yn);
		if (H = _(null), C(t, "tagNameCheck") && En(t.tagNameCheck) && (H.tagNameCheck = t.tagNameCheck), C(t, "attributeNameCheck") && En(t.attributeNameCheck) && (H.attributeNameCheck = t.attributeNameCheck), C(t, "allowCustomizedBuiltInElements") && typeof t.allowCustomizedBuiltInElements == "boolean" && (H.allowCustomizedBuiltInElements = t.allowCustomizedBuiltInElements), g(H), W && (Vt = !1), Yt && (Jt = !0), nn && ((C(e, "ALLOWED_TAGS") || C(e, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), B = k({}, Ie), V = _(null), nn.html === !0 && (k(B, Ae), k(V, Le)), nn.svg === !0 && (k(B, je), k(V, Re), k(V, Be)), nn.svgFilters === !0 && (k(B, Me), k(V, Re), k(V, Be)), nn.mathMl === !0 && (k(B, Pe), k(V, ze), k(V, Be))), U.tagCheck = null, U.attributeCheck = null, C(e, "ADD_TAGS") && (typeof e.ADD_TAGS == "function" ? U.tagCheck = e.ADD_TAGS : ce(e.ADD_TAGS) && (B === It && (B = Ee(B)), k(B, e.ADD_TAGS, Z))), C(e, "ADD_ATTR") && (typeof e.ADD_ATTR == "function" ? U.attributeCheck = e.ADD_ATTR : ce(e.ADD_ATTR) && (V === Lt && (V = Ee(V)), k(V, e.ADD_ATTR, Z))), C(e, "ADD_FORBID_CONTENTS") && ce(e.ADD_FORBID_CONTENTS) && (Y === rn && (Y = Ee(Y)), k(Y, e.ADD_FORBID_CONTENTS, Z)), en && (B["#text"] = !0), K && k(B, [
			"html",
			"head",
			"body"
		]), B.table && (B.tbody = !0, delete Rt.tbody), e.TRUSTED_TYPES_POLICY) {
			if (typeof e.TRUSTED_TYPES_POLICY.createHTML != "function") throw E("TRUSTED_TYPES_POLICY configuration option must provide a \"createHTML\" hook.");
			if (typeof e.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw E("TRUSTED_TYPES_POLICY configuration option must provide a \"createScriptURL\" hook.");
			let t = N;
			N = e.TRUSTED_TYPES_POLICY;
			try {
				P = L("");
			} catch (e) {
				throw N = t, e;
			}
		} else e.TRUSTED_TYPES_POLICY === null ? (N = void 0, P = "") : (N === void 0 && (N = xt()), N && typeof P == "string" && (P = L("")));
		Cn = h(e);
	}, On = k({}, [
		...je,
		...Me,
		...Ne
	]), kn = k({}, [...Pe, ...Fe]), An = function(e, t, n) {
		return t === X ? e === "svg" : t === ln ? e === "svg" && (n === "annotation-xml" || gn[n]) : !!On[e];
	}, jn = function(e, t, n) {
		return t === X ? e === "math" : t === un ? e === "math" && vn[n] : !!kn[e];
	}, Mn = function(e, t, n) {
		return t === un && !vn[n] || t === ln && !gn[n] ? !1 : !kn[e] && (bn[e] || !On[e]);
	}, Nn = function(e) {
		let t = ht(e), n = b(O(e)), r = x(e), i = dn, a = "template";
		return r && D(r) === j.element && (i = ht(r), a = b(O(r))), pn[t] ? t === un ? An(n, i, a) : t === ln ? jn(n, i, a) : t === X ? Mn(n, i, a) : xn === "application/xhtml+xml" : !1;
	}, Q = function(e) {
		ae(t.removed, { element: e }), Yn(e);
		try {
			x(e).removeChild(e);
		} catch {
			if (m(e), !x(e)) throw E("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
		}
	}, Pn = function(e, t, n) {
		try {
			te(e, t);
		} catch {
			try {
				e.removeAttribute(n);
			} catch {}
		}
	}, Fn = function(e) {
		zn(e);
		let t = v(e);
		t && y(oe(t), (t) => {
			try {
				ee(e, t);
			} catch {}
		}), D(e) === j.element && Ln(e, !1);
	}, In = function(e, n, r) {
		if (!r) try {
			r = n.getAttributeNode(e);
		} catch {
			r = null;
		}
		if (ae(t.removed, {
			attribute: r || null,
			from: n
		}), r) Pn(n, r, e);
		else try {
			n.removeAttribute(e);
		} catch {}
		if (e === "is") {
			if (Jt || Yt) try {
				Q(n);
			} catch {}
			else try {
				n.setAttribute(e, "");
			} catch {}
		}
	}, Ln = function(e, t) {
		let n = Se(e);
		if (n) for (let r = n.length - 1; r >= 0; --r) {
			let i = n[r], a = i && i.name;
			typeof a == "string" && !(t && V[Z(a)]) && Pn(e, i, a);
		}
	}, Rn = function(e, t) {
		let n = arguments.length > 2 && arguments[2] !== void 0 && arguments[2], r = [e];
		for (; r.length > 0;) {
			let e = r.pop();
			if (t(e) === !1) continue;
			if (n && D(e) === j.element) {
				let t = xe(e);
				sr(t) && r.push(t);
			}
			let i = v(e);
			if (i) for (let e = i.length - 1; e >= 0; --e) r.push(i[e]);
		}
	}, zn = function(e) {
		Rn(e, (e) => {
			D(e) === j.element && Ln(e, !0);
		});
	}, Bn = function(e) {
		let t = [];
		return Rn(e, (e) => {
			t.push(e);
		}, !0), t;
	}, Vn = function(e) {
		let t = null;
		return d && y(e, (e) => {
			D(e) === j.element && Z(O(e)) === "selectedcontent" && (t ||= new d(() => void 0), t.observe(e, { childList: !0 }));
		}), t;
	}, Hn = function(e) {
		y(e.takeRecords(), (e) => {
			y(e.addedNodes, zn), y(e.removedNodes, zn);
		}), e.disconnect();
	}, Un = function(e, t) {
		let n = le();
		y(Bn(e), (e) => {
			D(e) === j.element && ue(n, e);
		}), y(t, (e) => {
			D(e) === j.element && !de(n, e) && Ln(e, !0);
		});
	}, Wn = function(e, n) {
		let r = !1;
		return y(t.removed, (t) => {
			t.element && (r ||= t.element === e, zn(t.element));
		}), Un(e, n), r;
	}, Gn = function(e, t) {
		Fn(e), Wn(e, t);
	}, Kn = function(e, t) {
		let n = q, r = null, i = () => (r || (r = le(), y(t, (e) => {
			ue(r, e);
		})), r);
		for (let t = 0;; t++) {
			let r = Bn(e), a = [e], o = !1;
			if (y(r, (e) => {
				D(e) === j.documentFragment ? ae(a, e) : !o && !de(n, e) && (o = de(i(), e));
			}), !o) return;
			if (t >= 8) throw E("the tree kept changing during in-place sanitization; refusing to return it");
			y(a, (t, n) => {
				qn(t, n > 0, e, i());
			});
		}
	}, qn = function(e, t, n, r) {
		let i = $n(e), a;
		for (; a = i.nextNode();) de(r, a) && !de(q, a) && (t && $(z.uponSanitizeShadowNode, a, null), Cr(a, n));
	}, Jn = function(e) {
		if (!q) return;
		ue(q, e);
		let t = me(J, e);
		if (t !== void 0) {
			if (t >= 8) throw E("the tree kept changing during in-place sanitization; refusing to return it");
			he(J, e, t + 1);
		}
	}, Yn = function(e) {
		q && (fe(q, e), me(J, e) === void 0 && he(J, e, 0));
	}, Xn = function(e, t) {
		return G ? e === "patchsrc" || e === "for" && t !== "label" && t !== "output" : !1;
	}, Zn = function(e) {
		G && Rn(e, (e) => {
			let t = D(e);
			if (t === j.processingInstruction || t === j.comment && T(tt, e.data)) {
				try {
					m(e);
				} catch {}
				return !1;
			}
			if (t === j.element) {
				let t = e, n = Z(O(e));
				try {
					t.hasAttribute && t.hasAttribute("patchsrc") && t.removeAttribute("patchsrc"), t.hasAttribute && t.hasAttribute("for") && Xn("for", n) && t.removeAttribute("for");
				} catch {}
			}
			return !0;
		});
	}, Qn = function(e) {
		let t = null, r = null;
		if (qt) e = "<remove></remove>" + e;
		else {
			let t = _e(e, ot);
			r = t && t[0];
		}
		xn === "application/xhtml+xml" && dn === X && (e = "<html xmlns=\"http://www.w3.org/1999/xhtml\"><head></head><body>" + e + "</body></html>");
		let i = N ? L(e) : e;
		if (dn === X) try {
			t = new l().parseFromString(i, xn);
		} catch {}
		if (!t || !t.documentElement) {
			t = St.createDocument(dn, "template", null);
			try {
				t.documentElement.innerHTML = fn ? P : i;
			} catch {}
		}
		let a = t.body || t.documentElement;
		return e && r && a.insertBefore(n.createTextNode(r), a.childNodes[0] || null), dn === X ? Tt.call(t, K ? "html" : "body")[0] : K ? t.documentElement : a;
	}, $n = function(e) {
		let t = arguments.length > 1 && arguments[1] !== void 0 && arguments[1], n = Ce ? Ce(e) : e.ownerDocument;
		return Ct.call(n || e, e, (t ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
	}, er = function(e) {
		return e = ve(e, Dt, " "), e = ve(e, Ot, " "), e = ve(e, kt, " "), e;
	}, tr = function(e) {
		ir(e);
		let t = e.querySelectorAll?.call(e, "template");
		t && y(t, (e) => {
			sr(e.content) && tr(e.content);
		});
	}, nr = k({}, [
		"caption",
		"colgroup",
		"col",
		"thead",
		"tbody",
		"tfoot",
		"tr",
		"td",
		"th",
		"style",
		"script",
		"template"
	]), rr = function(e) {
		if (xn === "application/xhtml+xml") return;
		let t = e.querySelectorAll?.call(e, "table,tbody,thead,tfoot,tr,colgroup");
		t && t.length !== 0 && y(t, (t) => {
			y(oe(v(t)), (n) => {
				let r = D(n);
				if (!(r === j.text ? T(Ge, n.data) : r === j.element && !nr[b(O(n))])) return;
				let i = t;
				for (; i && b(O(i)) !== "table";) i = i === e ? null : x(i);
				let a = i && i !== e ? x(i) : null;
				if (a) try {
					a.insertBefore(n, i);
				} catch {}
			});
		});
	}, ir = function(e) {
		rr(e), e.normalize();
		let t = $n(e, !0), n = null, r = t.nextNode();
		for (; r;) {
			let e = r.data;
			if (T(Ke, e) && (e = ve(e, Ke, ""), r.data = e), T(We, e) && (e = er(e), r.data = e), e && D(r) === j.text) {
				if (n) {
					let t = n.data;
					T(We, t[t.length - 1] + e[0]) && (n.data = er(t + e[0]));
				}
				n = r;
			}
			r = t.nextNode();
		}
	}, ar = function(e) {
		let t = w ? w(e) : null;
		return typeof t != "string" || Z(t) !== "form" ? !1 : typeof e.nodeName != "string" || typeof e.textContent != "string" || typeof e.removeChild != "function" || e.attributes !== Se(e) || typeof e.removeAttribute != "function" || typeof e.removeAttributeNode != "function" || typeof e.getAttributeNode != "function" || typeof e.setAttribute != "function" || typeof e.namespaceURI != "string" || typeof e.insertBefore != "function" || typeof e.hasChildNodes != "function" || e.nodeType !== S(e) || e.childNodes !== v(e);
	}, or = function(e) {
		if (!S || typeof e != "object" || !e) return null;
		try {
			let t = S(e);
			return typeof t == "number" ? t : null;
		} catch {
			return null;
		}
	}, sr = function(e) {
		return or(e) === j.documentFragment;
	}, cr = function(e) {
		return or(e) !== null;
	};
	function $(e, n, r) {
		e.length !== 0 && y(e, (e) => {
			e.call(t, n, r, Cn);
		});
	}
	let lr = function(e, t) {
		let n = !!lt[t], r = !!st[t];
		return !n && !r && !ct[t] || ht(e) !== X ? !1 : n ? e.hasChildNodes() : cr(e.firstElementChild) ? !0 : r && typeof e.textContent == "string" && T(et, e.textContent);
	}, ur = function(e, t, n, r) {
		return !!(G && n === j.element && (t !== "body" || x(e) !== r) && e.hasChildNodes() && !cr(e.firstElementChild) && T(et, e.textContent) && T(et, e.innerHTML) || G && n === j.element && lr(e, t) || n === j.processingInstruction || G && n === j.comment && T(nt, e.data));
	}, dr = function(e, t) {
		return e instanceof RegExp ? T(e, t) : e instanceof Function && !!e(t, ...[...arguments].slice(2));
	}, fr = function(e, t, n) {
		if (!Rt[t] && vr(t) && dr(H.tagNameCheck, t)) return !1;
		if (en && !Y[t] && !Y[b(t)]) {
			let t = x(e), r = v(e);
			if (r && t && e !== n) {
				let n = r.length;
				for (let i = n - 1; i >= 0; --i) t.insertBefore(r[i], ne(e));
			}
		}
		return Q(e), !0;
	}, pr = function(e, t, n, r) {
		return e.length === 0 ? t : t === n || t === r ? Ee(t) : t;
	}, mr = function(e, t) {
		return e === t || x(e) !== null ? !1 : (tn && zn(e), Yn(e), !0);
	}, hr = function(e, n) {
		if (Jn(e), $(z.beforeSanitizeElements, e, null), mr(e, n)) return !0;
		if (ar(e)) return Q(e), !0;
		let r = Z(O(e)), i = D(e);
		if (B = pr(z.uponSanitizeElement, B, It, Gt), $(z.uponSanitizeElement, e, {
			tagName: r,
			allowedTags: B
		}), mr(e, n)) return !0;
		if (ur(e, r, i, n)) return Q(e), !0;
		if ((Rt[r] || !(U.tagCheck instanceof Function && U.tagCheck(r)) && !B[r]) && fr(e, r, n)) return !0;
		if (i === j.element && !Nn(e) || (r === "noscript" || r === "noembed" || r === "noframes") && T(rt, e.innerHTML)) return Q(e), !0;
		if (W && i === j.text) {
			let n = e.textContent, r = er(n);
			n !== r && (ae(t.removed, { element: e.cloneNode() }), e.textContent = r);
		}
		return $(z.afterSanitizeElements, e, null), mr(e, n);
	}, gr = function(e, t, r) {
		if (zt[t] || Xn(t, e) || Zt && (t === "id" || t === "name") && (r in n || r in Tn)) return !1;
		let i = V[t] || U.attributeCheck instanceof Function && U.attributeCheck(t, e);
		if (Vt && T(At, t) || Bt && T(jt, t)) return !0;
		if (!i) return vr(e) && dr(H.tagNameCheck, e) && dr(H.attributeNameCheck, t, e) || t === "is" && H.allowCustomizedBuiltInElements && dr(H.tagNameCheck, r);
		if (sn[t]) return !0;
		let a = ve(r, Nt, "");
		return T(Ft, a) || (t === "src" || t === "xlink:href" || t === "href") && e !== "script" && ye(r, "data:") === 0 && an[e] || Ht && !T(Mt, a) ? !0 : !r;
	}, _r = k({}, [
		"annotation-xml",
		"color-profile",
		"font-face",
		"font-face-format",
		"font-face-name",
		"font-face-src",
		"font-face-uri",
		"missing-glyph"
	]), vr = function(e) {
		return !_r[b(e)] && T(Pt, e);
	}, yr = function(e, t, n, r) {
		if (N && typeof f == "object" && typeof f.getAttributeType == "function" && !n) switch (f.getAttributeType(e, t)) {
			case "TrustedHTML": return L(r);
			case "TrustedScriptURL": return bt(r);
		}
		return r;
	}, br = function(e, t, n, r) {
		try {
			return n ? e.setAttributeNS(n, t, r) : e.setAttribute(t, r), !ar(e) || (Q(e), !1);
		} catch {
			return In(t, e), !1;
		}
	}, xr = function(e, t) {
		return G && T(at, t) ? !0 : b(e) === "attributename" && ye(t, "href") !== -1;
	}, Sr = function(e, n) {
		if ($(z.beforeSanitizeAttributes, e, null), mr(e, n)) return;
		let r = gt(e);
		if (!r || ar(e)) return;
		V = pr(z.uponSanitizeAttribute, V, Lt, Kt);
		let i = {
			attrName: "",
			attrValue: "",
			keepAttr: !0,
			allowedAttributes: V,
			forceKeepAttr: void 0
		}, a = r.length, o = Z(O(e));
		for (; a--;) {
			let n = r[a];
			if (!n) continue;
			let s = n.name, c = n.namespaceURI, l = n.value, u = Z(s), d = l, f = s === "value" ? d : be(d), p = !1;
			i.attrName = u, i.attrValue = f, i.keepAttr = !0, i.forceKeepAttr = void 0, $(z.uponSanitizeAttribute, e, i), f = i.attrValue, Qt && (u === "id" || u === "name") && ye(f, $t) !== 0 && (In(s, e, n), f = $t + f, p = !0), xr(s, f) ? In(s, e, n) : i.forceKeepAttr || (i.keepAttr ? !Ut && T(it, f) ? In(s, e, n) : (W && (f = er(f)), gr(o, u, f) ? (f = yr(o, u, c, f), f !== d && br(e, s, c, f) && p && ie(t.removed)) : In(s, e, n)) : In(s, e, n));
		}
		$(z.afterSanitizeAttributes, e, null), mr(e, n);
	}, Cr = function(e, t) {
		hr(e, t), Sr(e, t), sr(e.content) && wr(e.content);
	}, wr = function(e) {
		let t = null, n = $n(e);
		for ($(z.beforeSanitizeShadowDOM, e, null); t = n.nextNode();) if ($(z.uponSanitizeShadowNode, t, null), Cr(t, e), D(t) === j.element) {
			let e = xe(t);
			sr(e) && (Tr(e), wr(e));
		}
		W && ir(e), $(z.afterSanitizeShadowDOM, e, null);
	}, Tr = function(e) {
		let t = [{
			node: e,
			shadow: null
		}];
		for (; t.length > 0;) {
			let e = t.pop();
			if (e.shadow) {
				wr(e.shadow);
				continue;
			}
			let n = e.node, r = D(n) === j.element, i = v(n);
			if (i) for (let e = i.length - 1; e >= 0; --e) t.push({
				node: i[e],
				shadow: null
			});
			if (r) {
				let e = w ? w(n) : null;
				if (typeof e == "string" && Z(e) === "template") {
					let e = n.content;
					sr(e) && t.push({
						node: e,
						shadow: null
					});
				}
			}
			if (r) {
				let e = xe(n);
				sr(e) && t.push({
					node: null,
					shadow: e
				}, {
					node: e,
					shadow: null
				});
			}
		}
	}, Er = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, i = null, a = null, o = null, s = null;
		if (fn = !e, fn && (e = "<!-->"), typeof e != "string" && !cr(e) && (e = De(e), typeof e != "string")) throw E("dirty is not a string, aborting");
		if (!t.isSupported) return e;
		Wt ? (B = Gt, V = Kt) : Dn(n), wn = Cn, t.removed = [];
		let c = tn && typeof e != "string" && cr(e), l = [], u = q, d = J;
		if (c) {
			Zn(e), l = Bn(e);
			let t = O(e);
			if (typeof t == "string") {
				let n = Z(t);
				if (!B[n] || Rt[n]) throw Gn(e, l), E("root node is forbidden and cannot be sanitized in-place");
			}
			if (ar(e)) throw Gn(e, l), E("root node is clobbered and cannot be sanitized in-place");
			q = le(), J = pe();
		} else if (cr(e)) {
			i = Qn("<!---->");
			let t = i.ownerDocument;
			a = t.importNode(e, !0);
			let n = a.nodeType === j.element && ht(a) === X;
			n && t.body && a.nodeName === "BODY" ? (t.documentElement.replaceChild(a, t.body), i = a) : n && a.nodeName === "HTML" ? (t.replaceChild(a, t.documentElement), i = a) : i.appendChild(a), Tr(i);
		} else {
			if (!Jt && !W && !K && e.indexOf("<") === -1) return yt(e);
			if (i = Qn(e), !i) return Jt ? null : Xt ? P : "";
		}
		i && qt && Q(i.firstChild);
		let f = c ? e : i, p = null;
		try {
			c && (p = Vn(l), Tr(e));
			let t = $n(f);
			for (; o = t.nextNode();) Cr(o, f);
			c && Kn(e, l);
		} catch (t) {
			throw c && Gn(e, l), t;
		} finally {
			p && Hn(p), q = u, J = d;
		}
		if (c) {
			if (Wn(e, l)) throw E("a node selected for removal could not be safely returned; refusing to sanitize in place");
			return W && tr(e), e;
		}
		if (Jt) {
			if (W && tr(i), Yt) for (s = wt.call(i.ownerDocument); i.firstChild;) s.appendChild(i.firstChild);
			else s = i;
			return (V.shadowroot || V.shadowrootmode) && (s = Et.call(r, s, !0)), s;
		}
		W && ir(i);
		let m = K ? i.outerHTML : i.innerHTML;
		return K && B["!doctype"] && i.ownerDocument && i.ownerDocument.doctype && i.ownerDocument.doctype.name && T(Qe, i.ownerDocument.doctype.name) && (m = "<!DOCTYPE " + i.ownerDocument.doctype.name + ">\n" + m), yt(m);
	};
	return t.sanitize = function(e) {
		let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, r = wn, i = B, a = V, o = t.removed;
		wn = null;
		try {
			return Er(e, n);
		} finally {
			wn = r, r && (Wt || Dn(r), B = i, V = a, t.removed = o);
		}
	}, t.setConfig = function() {
		let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
		Dn(e), Wt = !0, Gt = B, Kt = V;
	}, t.clearConfig = function() {
		Cn = null, Wt = !1, Gt = null, Kt = null, N = _t, P = "";
	}, t.isValidAttribute = function(e, t, n) {
		Cn || Dn({});
		let r = Z(e), i = Z(t);
		return typeof n == "string" && (xr(t, n) || !Ut && T(it, n)) ? !1 : gr(r, i, n);
	}, t.addHook = function(e, t) {
		typeof t == "function" && C(z, e) && ae(z[e], t);
	}, t.removeHook = function(e, t) {
		if (C(z, e)) {
			if (t !== void 0) {
				let n = re(z[e], t);
				return n === -1 ? void 0 : se(z[e], n, 1)[0];
			}
			return ie(z[e]);
		}
	}, t.removeHooks = function(e) {
		C(z, e) && (z[e] = []);
	}, t.removeAllHooks = function() {
		z = ft();
	}, t;
}
var ht = mt(), gt = {
	en: {
		heading: "Scan to sign",
		hint: "Point your phone camera at the code.",
		link: "Open signing link",
		code: "Code"
	},
	it: {
		heading: "Scansiona per firmare",
		hint: "Inquadra il codice con la fotocamera del telefono.",
		link: "Apri il link per firmare",
		code: "Codice"
	},
	pt: {
		heading: "Aponte para assinar",
		hint: "Aponte a câmera do celular para o código.",
		link: "Abrir link de assinatura",
		code: "Código"
	}
};
function N(e, t, n) {
	return new Promise((r, i) => {
		let a = new Image();
		a.onload = () => {
			try {
				let e = document.createElement("canvas");
				e.width = t, e.height = n;
				let o = e.getContext("2d");
				if (!o) {
					i(/* @__PURE__ */ Error("Signdo: canvas 2d context unavailable"));
					return;
				}
				o.drawImage(a, 0, 0, t, n), r(e.toDataURL("image/png"));
			} catch (e) {
				i(e);
			} finally {
				URL.revokeObjectURL(a.src);
			}
		}, a.onerror = () => i(/* @__PURE__ */ Error("Signdo: failed to load SVG for PNG conversion"));
		let o = new Blob([e], { type: "image/svg+xml;charset=utf-8" });
		a.src = URL.createObjectURL(o);
	});
}
async function P(t) {
	let { container: n, width: r, height: i } = t, a = ht.sanitize(t.svg, {
		USE_PROFILES: {
			svg: !0,
			svgFilters: !1
		},
		FORBID_TAGS: [
			"script",
			"foreignObject",
			"image",
			"use",
			"style",
			"a"
		],
		FORBID_ATTR: [
			"href",
			"xlink:href",
			"style",
			"onload",
			"onerror"
		]
	});
	n.classList.add("signdo-signature-field"), n.style.width = `${r}px`, n.style.height = `${i}px`, n.style.position = "relative", n.style.overflow = "hidden", n.replaceChildren();
	let o = e(t.fitPolicy, t.align), s = document.createElement("img"), c = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(a)}`, l, u;
	return t.format === "png" ? (l = await N(c, r, i), u = "png") : (l = c, u = "svg"), s.src = l, s.alt = "Handwritten signature", s.decoding = "async", s.style.display = "block", s.style.width = o.width, s.style.height = o.height, s.style.maxWidth = "100%", s.style.maxHeight = "100%", s.style.objectFit = o.objectFit, s.style.objectPosition = o.objectPosition, s.style.margin = "auto", s.style.position = "absolute", s.style.inset = "0", n.appendChild(s), {
		image: s,
		dataUrl: l,
		format: u
	};
}
function _t(e, t) {
	let n = gt[t.lang ?? "en"];
	e.classList.add("signdo-signature-field"), e.style.width = `${t.width}px`, e.style.height = `${t.height}px`, e.replaceChildren();
	let r = document.createElement("div");
	r.setAttribute("role", "group"), r.setAttribute("aria-label", n.heading), Object.assign(r.style, {
		display: "flex",
		alignItems: "center",
		gap: "12px",
		width: "100%",
		height: "100%",
		boxSizing: "border-box",
		padding: "8px",
		border: "1px dashed var(--signdo-border, #c7c7c7)",
		borderRadius: "8px",
		font: "13px/1.4 system-ui, sans-serif",
		color: "var(--signdo-text, #333)"
	});
	let i = document.createElement("div");
	i.innerHTML = ht.sanitize(t.qrSvg, { USE_PROFILES: { svg: !0 } });
	let a = i.querySelector("svg");
	a && (a.style.width = `${Math.min(t.height - 16, 120)}px`, a.style.height = "auto", a.style.display = "block");
	let o = document.createElement("div"), s = document.createElement("strong");
	s.textContent = n.heading;
	let c = document.createElement("div");
	c.textContent = n.hint, c.style.color = "var(--signdo-muted, #666)";
	let l = document.createElement("a");
	l.href = t.qrUrl, l.textContent = n.link, l.rel = "noopener", l.target = "_blank", l.style.color = "var(--signdo-link, #0b57d0)";
	let u = document.createElement("div");
	u.textContent = `${n.code}: ${t.pairingCode}`, u.style.cssText = "font-family:ui-monospace,monospace;letter-spacing:.05em;color:var(--signdo-muted, #666)", o.append(s, c, l, u), r.append(i, o), e.appendChild(r);
}
// src/index.ts
var vt = [
	"en",
	"it",
	"pt"
];
function F(e, t) {
	if (t) return t;
	if (e) return e;
	let n = [
		document.documentElement.lang,
		...navigator.languages ?? [],
		navigator.language
	];
	for (let e of n) {
		let t = e?.toLowerCase().split("-")[0];
		if (t && vt.includes(t)) return t;
	}
	return "en";
}
var I = "signdo:tx:", L = "https://signdo-api.swappscloud.com";
function yt(e) {
	let t = typeof e == "string" ? document.querySelector(e) : e;
	if (!t) throw Error(`Signdo: element not found: ${String(e)}`);
	return t;
}
function bt() {
	let e = "signdo:session", t = sessionStorage.getItem(e);
	return t || (t = Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(24))).map((e) => e.toString(16).padStart(2, "0")).join(""), sessionStorage.setItem(e, t)), t;
}
var xt = class {
	config;
	options;
	transport = null;
	listeners = /* @__PURE__ */ new Map();
	element;
	transactionId = null;
	channelToken = null;
	applied = /* @__PURE__ */ new Set();
	destroyed = !1;
	currentImage = null;
	currentWidth;
	currentHeight;
	constructor(e, t) {
		this.config = e, this.options = t, this.element = yt(t.element), this.currentWidth = t.width, this.currentHeight = t.height;
	}
	on(e, t) {
		let n = this.listeners.get(e);
		return n || (n = /* @__PURE__ */ new Set(), this.listeners.set(e, n)), n.add(t), this;
	}
	off(e, t) {
		return this.listeners.get(e)?.delete(t), this;
	}
	emit(e, t) {
		for (let n of this.listeners.get(e) ?? []) try {
			n(t);
		} catch (e) {
			console.error("[signdo] listener threw", e);
		}
	}
	api(e) {
		return `${this.config.apiBase.replace(/\/$/, "")}${e}`;
	}
	async open() {
		try {
			await this.openTransaction();
		} catch (e) {
			let t = e instanceof Error ? e : /* @__PURE__ */ Error("Signdo: could not start signing");
			throw this.destroyed || this.emit("error", t), t;
		}
	}
	async openTransaction() {
		if (this.destroyed) throw Error("Signdo: field has been destroyed");
		if (await this.tryRecover()) return;
		let e = F(this.config.lang, this.options.lang), t = await fetch(this.api("/v1/signature-transactions"), {
			method: "POST",
			headers: {
				"content-type": "application/json",
				authorization: `Bearer ${this.config.publicKey}`,
				"idempotency-key": `${bt()}:${this.options.fieldId ?? this.options.element}`
			},
			body: JSON.stringify({
				applicationId: this.config.applicationId,
				field: {
					fieldId: this.options.fieldId,
					width: this.options.width,
					height: this.options.height,
					fitPolicy: this.options.fitPolicy ?? "contain",
					align: this.options.align ?? "center",
					format: this.options.format ?? "svg"
				},
				browserSessionId: bt(),
				documentLabel: this.options.documentLabel,
				lang: e
			})
		});
		if (!t.ok) throw Error(`Signdo: could not start signing (${t.status})`);
		let n = await t.json();
		if (!n.qrUrl || !n.pairingCode) {
			sessionStorage.removeItem(`${I}${this.recoveryKey()}`);
			let t = await fetch(this.api("/v1/signature-transactions"), {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${this.config.publicKey}`,
					"idempotency-key": crypto.randomUUID()
				},
				body: JSON.stringify({
					applicationId: this.config.applicationId,
					field: {
						fieldId: this.options.fieldId,
						width: this.options.width,
						height: this.options.height,
						fitPolicy: this.options.fitPolicy ?? "contain",
						align: this.options.align ?? "center",
						format: this.options.format ?? "svg"
					},
					browserSessionId: bt(),
					documentLabel: this.options.documentLabel,
					lang: e
				})
			});
			if (!t.ok) throw Error(`Signdo: could not restart signing (${t.status})`);
			Object.assign(n, await t.json());
		}
		this.transactionId = n.id, this.channelToken = n.channelToken, sessionStorage.setItem(`${I}${this.recoveryKey()}`, JSON.stringify({
			id: n.id,
			channelToken: n.channelToken
		})), _t(this.element, {
			qrSvg: n.qrSvg,
			qrUrl: n.qrUrl,
			pairingCode: n.pairingCode,
			width: this.options.width,
			height: this.options.height,
			lang: e
		}), this.emit("ready", {
			transactionId: n.id,
			qrUrl: n.qrUrl,
			pairingCode: n.pairingCode
		}), this.listen();
	}
	recoveryKey() {
		return `${this.options.fieldId ?? String(this.options.element)}`;
	}
	async tryRecover() {
		let e = sessionStorage.getItem(`${I}${this.recoveryKey()}`);
		if (!e) return !1;
		try {
			let { id: t, channelToken: n } = JSON.parse(e), r = await fetch(this.api(`/v1/signature-transactions/${t}?channelToken=${encodeURIComponent(n)}`));
			if (!r.ok) throw Error("not recoverable");
			let i = await r.json();
			if ([
				"EXPIRED",
				"CANCELLED",
				"FAILED"
			].includes(i.status)) throw Error("terminal");
			return this.transactionId = t, this.channelToken = n, i.signature ? await this.applySignature(i) : _t(this.element, {
				qrSvg: "",
				qrUrl: "",
				pairingCode: "",
				width: this.options.width,
				height: this.options.height,
				lang: F(this.config.lang, this.options.lang)
			}), this.listen(), !0;
		} catch {
			return sessionStorage.removeItem(`${I}${this.recoveryKey()}`), !1;
		}
	}
	listen() {
		this.transactionId && this.channelToken && (this.transport = new n({
			apiBase: this.config.apiBase,
			transactionId: this.transactionId,
			channelToken: this.channelToken,
			onEvent: (e) => void this.onEvent(e),
			onError: (e) => this.emit("error", e)
		}), this.transport.start());
	}
	async onEvent(e) {
		switch (e.status) {
			case "SCANNED":
				this.emit("scanned", e);
				break;
			case "SIGNING":
				this.emit("signing", e);
				break;
			case "SIGNED":
			case "DELIVERING":
			case "DELIVERED":
			case "CONFIRMED":
				await this.fetchAndApply();
				break;
			case "EXPIRED":
				this.emit("expired", e), this.transport?.close();
				break;
			case "CANCELLED": this.emit("cancelled", e), this.transport?.close();
		}
	}
	async fetchAndApply() {
		if (!this.transactionId || !this.channelToken) return;
		let e = await fetch(this.api(`/v1/signature-transactions/${this.transactionId}?channelToken=${encodeURIComponent(this.channelToken)}`));
		e.ok && await this.applySignature(await e.json());
	}
	async applySignature(e) {
		let t = e.signature;
		if (!t || e.id !== this.transactionId) return;
		if (e.field?.width !== this.options.width || e.field?.height !== this.options.height) {
			this.emit("error", /* @__PURE__ */ Error("Signdo: field geometry does not match this transaction"));
			return;
		}
		if (this.applied.has(t.signatureId)) return;
		this.applied.add(t.signatureId);
		let n = await P({
			container: this.element,
			svg: t.content,
			width: this.options.width,
			height: this.options.height,
			fitPolicy: this.options.fitPolicy,
			align: this.options.align,
			format: this.options.format
		});
		this.currentImage = n.image;
		let r = {
			transactionId: e.id,
			status: e.status,
			signatureHash: t.contentHash,
			format: n.format,
			width: t.intrinsicWidth,
			height: t.intrinsicHeight,
			boundingBox: t.boundingBox
		};
		this.emit("completed", r), sessionStorage.removeItem(`${I}${this.recoveryKey()}`), e.status !== "CONFIRMED" && await fetch(this.api(`/v1/signature-transactions/${e.id}/confirm`), {
			method: "POST",
			headers: {
				"content-type": "application/json",
				"x-signdo-channel-token": this.channelToken
			},
			body: JSON.stringify({
				deliveryId: t.signatureId,
				signatureHash: t.contentHash
			})
		}).catch(() => {});
	}
	resize(e) {
		if (this.destroyed) throw Error("Signdo: field has been destroyed");
		let t = this.options.width, n = this.options.height, r = t / n, i, a;
		if (e.width != null && e.height != null) {
			let r = e.width / t, o = e.height / n, s = Math.min(r, o);
			i = t * s, a = n * s;
		} else if (e.width != null) i = e.width, a = e.width / r;
		else if (e.height != null) a = e.height, i = e.height * r;
		else return this;
		if (!Number.isFinite(i) || i <= 0 || !Number.isFinite(a) || a <= 0) throw Error("Signdo: resize dimensions must be positive finite numbers");
		return this.currentWidth = i, this.currentHeight = a, this.element.style.width = `${i}px`, this.element.style.height = `${a}px`, this;
	}
	scale(e) {
		if (this.destroyed) throw Error("Signdo: field has been destroyed");
		if (!Number.isFinite(e) || e <= 0) throw Error("Signdo: scale factor must be a positive finite number");
		return this.resize({
			width: this.options.width * e,
			height: this.options.height * e
		});
	}
	async cancel() {
		this.transactionId && this.channelToken && (await fetch(this.api(`/v1/signature-transactions/${this.transactionId}/cancel`), {
			method: "POST",
			headers: { "x-signdo-channel-token": this.channelToken }
		}).catch(() => {}), this.emit("cancelled", { transactionId: this.transactionId }), this.destroy());
	}
	destroy() {
		this.destroyed = !0, this.transport?.close(), this.transport = null, this.listeners.clear();
	}
}, R = new class {
	config = null;
	init(e) {
		if (e.publicKey.startsWith("sk_")) throw Error("Signdo: never use a secret key (sk_) in browser code. Use your pk_ key.");
		let t = e.apiBase ?? L;
		if (!t) throw Error("Signdo: apiBase is required when the bundle has no baked API origin");
		this.config = {
			...e,
			apiBase: t
		};
	}
	requireConfig() {
		if (!this.config) throw Error("Signdo: call Signdo.init({ publicKey, applicationId }) first");
		return this.config;
	}
	createSignatureField(e) {
		let t = new xt(this.requireConfig(), e);
		return e.autoOpen !== !1 && t.open().catch(() => {}), t;
	}
	createSignature(e) {
		let t = new xt(this.requireConfig(), {
			...e,
			element: e.container ?? e.element
		}), n = new Promise((e, n) => {
			t.on("completed", e), t.on("error", n), t.on("expired", () => n(/* @__PURE__ */ Error("Signdo: signing session expired"))), t.on("cancelled", () => n(/* @__PURE__ */ Error("Signdo: signing session cancelled")));
		});
		return t.open().catch(() => {}), Object.assign(n, { field: t });
	}
	createField = (e) => this.createSignatureField(e);
}();
export { xt as SignatureField, R as Signdo, R as default };
typeof globalThis < "u" && (globalThis.Signdo = globalThis.Signdo.Signdo || globalThis.Signdo);

//# sourceMappingURL=signdo.esm.js.map