/*!
 * MoonPOMDP — Compiled Browser ES Module Bundle (docs/moonpomdp.mjs)
 * Copyright 2026 MoonPOMDP Authors — Licensed under the Apache License, Version 2.0.
 * Full notices: ./NOTICE and ./THIRD_PARTY_NOTICES.txt
 *
 * Includes runtime code & numeric tables from moonbitlang/core (Apache-2.0,
 * International Digital Economy Academy, https://github.com/moonbitlang/core),
 * including the Go-derived Eisel-Lemire float parser & pow10 tables
 * (internal/strconv/strconv_eisel_lemire.mbt & strconv_eisel_lemire_table.mbt,
 * adapted from Go 1.26.2 internal/strconv/atofeisel.go & pow10tab.go).
 *
 * Go BSD-3-Clause License (applies to Go-derived strconv parser & tables):
 * Copyright (c) 2009 The Go Authors. All rights reserved.
 * Copyright 2025 The Go Authors. All rights reserved.
 * Copyright 2009 The Go Authors.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are
 * met:
 *
 *    * Redistributions of source code must retain the above copyright
 * notice, this list of conditions and the following disclaimer.
 *    * Redistributions in binary form must reproduce the above
 * copyright notice, this list of conditions and the following disclaimer
 * in the documentation and/or other materials provided with the
 * distribution.
 *    * Neither the name of Google LLC nor the names of its
 * contributors may be used to endorse or promote products derived from
 * this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
 * "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
 * LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
 * A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
 * OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
 * LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 * THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * ================================================================================
 * COMPLETE VERBATIM UPSTREAM moonbitlang/core NOTICE
 * Source: https://github.com/moonbitlang/core/blob/main/NOTICE
 * ================================================================================
 *
 * This product includes software developed at
 * International Digital Economy Academy (https://www.idea.edu.cn/).
 *
 * File double/exp.mbt, double/pow_nonjs.mbt is adapted from v8 (https://v8.dev), which is adapted from fdlibm (http://www.netlib.org/fdlibm).
 *
 * File `math/hypot.mbt` is adapted from fdlibm `e_hypot.c`.
 *
 * License from fdlibm:
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 * Developed at SunSoft, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 *
 * License from v8:
 * The original source code covered by the above license above has been
 * modified significantly by Google Inc.
 * Copyright 2016, the V8 project authors. All rights reserved.
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are
 * met:
 *
 *     * Redistributions of source code must retain the above copyright
 *       notice, this list of conditions and the following disclaimer.
 *     * Redistributions in binary form must reproduce the above
 *       copyright notice, this list of conditions and the following
 *       disclaimer in the documentation and/or other materials provided
 *       with the distribution.
 *     * Neither the name of Google Inc. nor the names of its
 *       contributors may be used to endorse or promote products derived
 *       from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
 * "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
 * LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
 * A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
 * OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
 * LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 * THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Files `random/random.mbt`, `random/pcg.mbt`, and `random/pcg_test.mbt` are
 * adapted from Golang's [`math/rand/v2`](https://pkg.go.dev/math/rand/v2) package
 * (including `src/math/rand/v2/pcg.go` and `src/math/rand/v2/pcg_test.go`,
 * Copyright 2023 The Go Authors. All rights reserved.).
 *
 * Files `internal/strconv/strconv_eisel_lemire.mbt` and
 * `internal/strconv/strconv_eisel_lemire_table.mbt` are adapted from Go 1.26.2's
 * `internal/strconv/atofeisel.go` and generated `internal/strconv/pow10tab.go`.
 *
 * Files `bigint/arith_wide.mbt` and `bigint/bigint_wide.mbt` are adapted from
 * Go's `math/big` package, specifically `src/math/big/arith.go`,
 * `src/math/big/nat.go`, `src/math/big/natmul.go`, and
 * `src/math/big/natdiv.go`.
 *
 * Files `hash/crc64/crc64.mbt` and `hash/crc64/crc64_test.mbt` are adapted from
 * Go's `hash/crc64` package (`src/hash/crc64/crc64.go` and
 * `src/hash/crc64/crc64_test.go`).
 *
 * Files `hash/fnv/fnv.mbt` and `hash/fnv/fnv_test.mbt` are adapted from
 * Go's `hash/fnv` package (`src/hash/fnv/fnv.go` and
 * `src/hash/fnv/fnv_test.go`, Copyright 2011 The Go Authors).
 *
 * Files `hash/maphash/maphash.mbt`, `hash/maphash/maphash_test.mbt`, and
 * `hash/maphash/maphash_wbtest.mbt` are adapted from Go's `hash/maphash` and
 * `runtime` packages (`src/hash/maphash/maphash.go`,
 * `src/hash/maphash/maphash_test.go`, Copyright 2019 The Go Authors;
 * `src/hash/maphash/maphash_purego.go`, Copyright 2023 The Go Authors;
 * `src/runtime/hash64.go`, Copyright 2014 The Go Authors).
 *
 * File `encoding/csv/csv_test.mbt` includes test vectors adapted from Go's
 * `encoding/csv` package (`src/encoding/csv/reader_test.go` and
 * `src/encoding/csv/writer_test.go`, Copyright 2011 The Go Authors).
 *
 * Files `encoding/html/entity_table_gen.mbt`, `encoding/html/html.mbt`,
 * `encoding/html/html_test.mbt`, and `encoding/html/html_bench_test.mbt` are
 * adapted from Go's `html` package (`src/html/entity.go`, `src/html/escape.go`,
 * Copyright 2010 The Go Authors; `src/html/escape_test.go`, Copyright 2013 The Go
 * Authors).
 *
 * Files `mime/mime_test.mbt` and `mime/mime_wbtest.mbt` include test vectors
 * adapted from Go's `mime` package (`src/mime/mediatype_test.go`, Copyright
 * 2010 The Go Authors), and the `mime` package follows the semantics of Go's
 * `mime` package (`src/mime/mediatype.go` and `src/mime/grammar.go`, Copyright
 * 2010 The Go Authors; `src/mime/encodedword.go`, Copyright 2015 The Go
 * Authors).
 *
 * Files `encoding/pem/pem.mbt`, `encoding/pem/pem_test.mbt`, and
 * `encoding/pem/pem_wbtest.mbt` are adapted from Go's `encoding/pem` package
 * (`src/encoding/pem/pem.go` and `src/encoding/pem/pem_test.go`, Copyright 2009
 * The Go Authors).
 *
 * Files `math/complex/complex.mbt`, `math/complex/elem.mbt`,
 * `math/complex/trig.mbt`, `math/complex/invtrig.mbt`, and
 * `math/complex/complex_test.mbt` include algorithms and test vectors adapted from
 * Go's `math/cmplx` and `runtime` packages (`src/math/cmplx/*.go` and
 * `src/runtime/complex.go`, Copyright 2010 The Go Authors; with complex
 * elementary function formulas originally from the Cephes Math Library Release
 * 2.8, Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier, freely
 * redistributable without warranty).
 *
 * File `net/url/url_test.mbt` includes test vectors adapted from Go's `net/url`
 * package (`src/net/url/url_test.go`, Copyright 2009 The Go Authors).
 *
 * License from Golang:
 * Copyright 2009 The Go Authors.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are
 * met:
 *
 *    * Redistributions of source code must retain the above copyright
 * notice, this list of conditions and the following disclaimer.
 *    * Redistributions in binary form must reproduce the above
 * copyright notice, this list of conditions and the following disclaimer
 * in the documentation and/or other materials provided with the
 * distribution.
 *    * Neither the name of Google LLC nor the names of its
 * contributors may be used to endorse or promote products derived from
 * this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
 * "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
 * LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
 * A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
 * OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 * SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
 * LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 * DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 * THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 * OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * File `float/exp.mbt`, `float/log.mbt`, `double/mod_nonjs.mbt` and `double/scalbn.mbt` is adapted from
 * [musl](https://www.musl-libc.org/). Specifically:
 *
 * - `float/log.mbt` is adapted from `src/math/logf.c`, `src/math/logf_data.h`,
 *   and `src/math/logf_data.c`.
 * - `float/exp.mbt` is adapted from `src/math/expf.c`, `src/math/exp2f_data.h`,
 *   and `src/math/exp2f_data.c`.
 * - `double/mod_nonjs.mbt` is adapted from `src/math/fmod.c`.
 * - `double/scalbn.mbt` is adapted from `src/math/scalbn.c`.
 * - `math/hyperbolic.mbt` is adapted from `src/math/sinh.c`, `src/math/cosh.c`,
 * `src/math/tanh.c`, `src/math/asinh.c`, `src/math/acosh.c`, and `src/math/atanh.c`.
 * - The scaling in `math/hypot.mbt` is adapted from `src/math/hypot.c`.
 * - `builtin/double_fma_soft.mbt` is adapted from `src/math/fma.c`.
 *
 * `float/log.mbt` and `float/exp.mbt` files are Copyright (c) 2017-2018 Arm Limited and licensed under the MIT
 * license.
 *
 * `math/hypot.mbt` and `builtin/double_fma_soft.mbt` include code Copyright (c)
 * 2005-2020 Rich Felker, et al., licensed under the MIT license.
 *
 * Here is a copy of MIT license:
 *
 * Copyright (c) 2017-2018 Arm Limited.
 * Copyright (c) 2005-2020 Rich Felker, et al.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy of
 * this software and associated documentation files (the “Software”), to deal in
 * the Software without restriction, including without limitation the rights to
 * use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
 * the Software, and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
 * FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
 * COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
 * IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 *
 * `double/mod_nonjs.mbt`, `double/scalbn.mbt`, `math/algebraic.mbt`,
 * `math/log.mbt` and `math/pow.mbt` are licensed under the following license:
 *
 * Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
 *
 * Developed at SunPro, a Sun Microsystems, Inc. business.
 * Permission to use, copy, modify, and distribute this
 * software is freely granted, provided that this notice
 * is preserved.
 *
 * Copyright (c) 1992-2026 The FreeBSD Project.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 *
 * THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS ``AS IS'' AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
 * FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
 * DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
 * OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
 * HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
 * LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
 * OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
 * SUCH DAMAGE.
 *
 * The Shift-DFA in `async/websocket/utf8_dfa.mbt` is adapted from Orson Peters's
 * “A Better UTF-8 Automaton” (https://orlp.net/blog/utf8-dfa/). The MoonBit
 * adaptation integrates the DFA with the WebSocket streaming validator.
 *
 * Zlib license (https://orlp.net/):
 * Copyright (c) 2024 Orson Peters
 *
 * This software is provided 'as-is', without any express or implied warranty. In
 * no event will the authors be held liable for any damages arising from the use of
 * this software.
 *
 * Permission is granted to anyone to use this software for any purpose, including
 * commercial applications, and to alter it and redistribute it freely, subject to
 * the following restrictions:
 *
 *  1. The origin of this software must not be misrepresented; you must not claim
 *     that you wrote the original software. If you use this software in a product,
 *     an acknowledgment in the product documentation would be appreciated but is
 *     not required.
 *
 *  2. Altered source versions must be plainly marked as such, and must not be
 *     misrepresented as being the original software.
 *
 *  3. This notice may not be removed or altered from any source distribution.
 */
var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP414muziyongshixin9moonpomdp3src6format4Span(param0, param1) {
  this.line = param0;
  this.col = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.valid = param0;
  this.upper_superharmonic_violation = param1;
  this.lower_subharmonic_violation = param2;
  this.max_order_violation = param3;
  this.start_lower = param4;
  this.start_upper = param5;
  this.start_gap = param6;
  this.probes_checked = param7;
  this.reason = param8;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5model6BeliefE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 23;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 22;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 21;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 20;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 19;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 18;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 17;
function _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedChar.prototype.$tag = 16;
function _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken.prototype.$tag = 15;
function _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedEof(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedEof.prototype.$tag = 14;
function _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eInvalidNumber.prototype.$tag = 13;
function _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnknownSymbol(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnknownSymbol.prototype.$tag = 12;
function _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eMissingSection(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eMissingSection.prototype.$tag = 11;
function _M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eValidationFailed(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eValidationFailed.prototype.$tag = 10;
function _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyStates() {}
_M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyStates.prototype.$tag = 9;
var _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyStates__ = new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyStates();
function _M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyActions() {}
_M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyActions.prototype.$tag = 8;
var _M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyActions__ = new _M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyActions();
function _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyObservations() {}
_M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyObservations.prototype.$tag = 7;
var _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyObservations__ = new _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyObservations();
function _M0DTPC15error5Error76muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eInvalidDiscount(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error76muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eInvalidDiscount.prototype.$tag = 6;
function _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDimensionMismatch(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDimensionMismatch.prototype.$tag = 5;
function _M0DTPC15error5Error80muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNegativeProbability(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error80muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNegativeProbability.prototype.$tag = 4;
function _M0DTPC15error5Error86muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDistributionNotNormalized(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error86muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDistributionNotNormalized.prototype.$tag = 3;
function _M0DTPC15error5Error75muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNonFiniteValue(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error75muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNonFiniteValue.prototype.$tag = 2;
function _M0DTPC15error5Error74muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDuplicateName(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error74muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDuplicateName.prototype.$tag = 1;
function _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eOutOfRange(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eOutOfRange.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok.prototype.$tag = 1;
function _M0TP414muziyongshixin9moonpomdp3src5model6Belief(param0) {
  this.probs = param0;
}
function _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.name = param0;
  this.states = param1;
  this.actions = param2;
  this.observations = param3;
  this.discount = param4;
  this.start = param5;
  this.transitions = param6;
  this.observations_prob = param7;
  this.rewards = param8;
}
function _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok.prototype.$tag = 1;
function _M0TP414muziyongshixin9moonpomdp3src5model3Mdp(param0, param1, param2, param3, param4, param5) {
  this.name = param0;
  this.states = param1;
  this.actions = param2;
  this.discount = param3;
  this.transitions = param4;
  this.rewards = param5;
}
function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src5alpha11AlphaVector(param0, param1) {
  this.action = param0;
  this.values = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src5alpha7Witness(param0, param1) {
  this.margin = param0;
  this.belief = param1;
}
function _M0TPB5ArrayGUiRP414muziyongshixin9moonpomdp3src5alpha7WitnessEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src5alpha8AlphaSet(param0) {
  this.vectors = param0;
}
function _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGdEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGdEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src3mdp11MdpSolution(param0, param1, param2, param3, param4, param5) {
  this.values = param0;
  this.q_values = param1;
  this.policy = param2;
  this.iterations = param3;
  this.bellman_residual = param4;
  this.converged = param5;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution(param0, param1, param2, param3, param4, param5, param6) {
  this.algorithm = param0;
  this.alpha_set = param1;
  this.iterations = param2;
  this.start_value = param3;
  this.start_action = param4;
  this.converged = param5;
  this.num_beliefs = param6;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver3Rng(param0) {
  this.state = param0;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpNode(param0, param1, param2) {
  this.visits = param0;
  this.value_est = param1;
  this.action_children = param2;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpTree(param0, param1, param2, param3) {
  this.belief_nodes = param0;
  this.action_nodes = param1;
  this.num_actions = param2;
  this.num_obs = param3;
}
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6solver9PomcpNodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6solver10ActionNodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver10ActionNode(param0, param1, param2, param3, param4) {
  this.visits = param0;
  this.reward_sum = param1;
  this.q_est = param2;
  this.obs_children = param3;
  this.obs_visits = param4;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpPlan(param0, param1, param2, param3, param4, param5) {
  this.best_action = param0;
  this.estimated_value = param1;
  this.action_values = param2;
  this.action_visits = param3;
  this.total_simulations = param4;
  this.tree_nodes = param5;
}
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6solver7FscNodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver7FscNode(param0, param1, param2, param3, param4, param5) {
  this.id = param0;
  this.action = param1;
  this.action_name = param2;
  this.next_node = param3;
  this.witness_belief = param4;
  this.expected_value = param5;
}
function _M0TP414muziyongshixin9moonpomdp3src6solver21FiniteStateController(param0, param1) {
  this.start_node = param0;
  this.nodes = param1;
}
function _M0TPB5ArrayGRPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src7certify9TraceStepE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src7certify9TraceStep(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.step = param0;
  this.true_state = param1;
  this.action = param2;
  this.observation = param3;
  this.reward = param4;
  this.belief_before = param5;
  this.belief_after = param6;
  this.entropy_before = param7;
  this.entropy_after = param8;
}
function _M0TP414muziyongshixin9moonpomdp3src7certify9EvalStats(param0, param1, param2, param3, param4, param5, param6) {
  this.episodes = param0;
  this.horizon = param1;
  this.mean_return = param2;
  this.std_dev = param3;
  this.ci95_half_width = param4;
  this.min_return = param5;
  this.max_return = param6;
}
function _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP414muziyongshixin9moonpomdp3src6format5Token(param0, param1) {
  this.kind = param0;
  this.span = param1;
}
function _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind5Colon() {}
_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind5Colon.prototype.$tag = 0;
var _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind5Colon__ = new _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind5Colon();
function _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Star() {}
_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Star.prototype.$tag = 1;
var _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Star__ = new _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Star();
function _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Word(param0) {
  this._0 = param0;
}
_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Word.prototype.$tag = 2;
function _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind6Number.prototype.$tag = 3;
function _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind3Eof() {}
_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind3Eof.prototype.$tag = 4;
var _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind3Eof__ = new _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind3Eof();
function _M0DTPC16result6ResultGRPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TP414muziyongshixin9moonpomdp3src6format6Parser(param0, param1) {
  this.tokens = param0;
  this.pos = param1;
}
function _M0TPB8MutLocalGORPB5ArrayGsEE(param0) {
  this.val = param0;
}
function _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec5Unset() {}
_M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec5Unset.prototype.$tag = 0;
var _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec5Unset__ = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec5Unset();
function _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Uniform() {}
_M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Uniform.prototype.$tag = 1;
var _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Uniform__ = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Uniform();
function _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec8Explicit(param0) {
  this._0 = param0;
}
_M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec8Explicit.prototype.$tag = 2;
function _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Include(param0) {
  this._0 = param0;
}
_M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Include.prototype.$tag = 3;
function _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Exclude(param0) {
  this._0 = param0;
}
_M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Exclude.prototype.$tag = 4;
function _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec6Single(param0) {
  this._0 = param0;
}
_M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec6Single.prototype.$tag = 5;
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGdEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGRPB5ArrayGsEE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB8MutLocalGdE(param0) {
  this.val = param0;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS604GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS605GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS614GUsRPC14json4JsonEE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1198 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1199 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1200 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1201 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1202 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1203 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1204 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1205 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1206 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1207 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1208 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1209 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1210 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1211 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1212 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1213 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1214 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1215 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1216 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1217 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1218 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1219 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1220 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1221 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1222 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1223 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1224 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1225 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1226 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1227 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1228 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1229 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1230 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1231 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1232 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1233 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1234 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1235 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1236 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1237 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1238 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1239 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1240 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1241 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1242 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1243 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1244 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1245 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1246 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1247 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1248 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1249 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1250 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1251 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1252 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1253 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1254 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1255 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1256 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1257 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1258 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS1198, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1199, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1200, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1201, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1202, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1203, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1204, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1205, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1206, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1207, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1208, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1209, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1210, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1211, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1212, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1213, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1214, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1215, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1216, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1217, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1218, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1219, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1220, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1221, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1222, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1223, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1224, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1225, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1226, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1227, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1228, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1229, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1230, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1231, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1232, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1233, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1234, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1235, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1236, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1237, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1238, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1239, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1240, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1241, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1242, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1243, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1244, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1245, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1246, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1247, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1248, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1249, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1250, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1251, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1252, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1253, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1254, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1255, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1256, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1257, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS1258];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS1424 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+12, 1e+13, 1e+14, 1e+15, 1e+16, 1e+17, 1e+18, 1e+19, 1e+20, 1e+21, 1e+22, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS1705 = 0n;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2506 = { _0: 0, _1: 0 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2507 = { _0: 1, _1: 0 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2508 = { _0: 2, _1: 0 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2509 = { _0: 3, _1: 0 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2510 = { _0: 0, _1: 1 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2511 = { _0: 2, _1: 1 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2512 = { _0: 3, _1: 1 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2513 = { _0: 0, _1: 2 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2514 = { _0: 1, _1: 2 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2515 = { _0: 2, _1: 2 };
var _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2516 = { _0: 3, _1: 2 };
var _M0FPC28internal7strconv17parse__scientificN8exp__numS1296 = 0n;
var _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3893 = new _M0TP414muziyongshixin9moonpomdp3src6format4Span(1, 1);
var _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3894 = new _M0TP414muziyongshixin9moonpomdp3src6format4Span(1, 1);
var _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3895 = new _M0TP414muziyongshixin9moonpomdp3src6format4Span(1, 1);
var _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3896 = new _M0TP414muziyongshixin9moonpomdp3src6format4Span(1, 1);
var _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3611 = new _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(false, 1e+300, 1e+300, 1e+300, 0, 0, 0, 0, "invalid POMDP model or empty alpha set");
var _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3612 = new _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(false, 1e+300, 1e+300, 1e+300, 0, 0, 0, 0, "tolerance must be finite and non-negative");
var _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3613 = new _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(false, 1e+300, 1e+300, 1e+300, 0, 0, 0, 0, "discount factor must satisfy 0 <= gamma < 1");
var _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3614 = new _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(false, 1e+300, 1e+300, 1e+300, 0, 0, 0, 0, "invalid alpha set dimensions, action index, or non-finite values");
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP414muziyongshixin9moonpomdp3src6solver9PomcpNodeEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP414muziyongshixin9moonpomdp3src6solver9PomcpNodeEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE(self, obj) {
  _M0IP414muziyongshixin9moonpomdp3src5model15ValidationErrorPB4Show6output(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS566(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS566((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS566((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show10to__stringGRP414muziyongshixin9moonpomdp3src6format10ParseErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IP414muziyongshixin9moonpomdp3src6format10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS605GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS604GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS614GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP414muziyongshixin9moonpomdp3src5model6BeliefE(len) {
  return new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5model6BeliefE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
  return new _M0TPB5ArrayGbE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array5Array12unsafe__blitGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP414muziyongshixin9moonpomdp3src6solver9PomcpNodeEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGRP414muziyongshixin9moonpomdp3src5model6BeliefE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP414muziyongshixin9moonpomdp3src5model6BeliefE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGdE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGbE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP414muziyongshixin9moonpomdp3src5model6BeliefE(len);
  _M0MPC15array5Array12unsafe__blitGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4copyGdE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  _M0MPC15array5Array12unsafe__blitGdE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array5clearGiE(self) {
  if (0 <= self.len) {
    self.len = 0;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS1296, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_305 = 0;
  const _input_end_307 = rest$2.end - rest$2.start | 0;
  let _accept_state_308 = -1;
  let _match_end_309 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_305 + 2 | 0) < _input_end_307) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_330 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_330 < 79) {
              if (_next_char_330 < 74) {
                if (_next_char_330 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_330 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_330 > 104) {
                if (_next_char_330 < 110) {
                  if (_next_char_330 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_330 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_328 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_328 < 66) {
              if (_next_char_328 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_328 > 96) {
                if (_next_char_328 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_326 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_326 < 79) {
              if (_next_char_326 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_326 > 109) {
                if (_next_char_326 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_305 < _input_end_307) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_308 = 0;
            _match_end_309 = _cursor_305;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_324 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_324 < 79) {
            if (_next_char_324 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_324 > 109) {
              if (_next_char_324 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
          _cursor_305 = _cursor_305 + 1 | 0;
          if (_next_char_322 < 71) {
            if (_next_char_322 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_322 > 101) {
              if (_next_char_322 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_305 < _input_end_307) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
            _cursor_305 = _cursor_305 + 1 | 0;
            if (_next_char_320 < 74) {
              if (_next_char_320 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_320 > 104) {
                if (_next_char_320 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_305 + 3 | 0) < _input_end_307) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_318 < 79) {
                if (_next_char_318 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_318 > 109) {
                  if (_next_char_318 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_316 < 74) {
                if (_next_char_316 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_316 > 104) {
                  if (_next_char_316 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_314 < 85) {
                if (_next_char_314 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_314 > 115) {
                  if (_next_char_314 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_305 | 0);
              _cursor_305 = _cursor_305 + 1 | 0;
              if (_next_char_312 < 90) {
                if (_next_char_312 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_312 > 120) {
                  if (_next_char_312 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_305 < _input_end_307) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_308 = 1;
    _match_end_309 = _cursor_305;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_308;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS1424;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_224 = 0;
      const _input_end_226 = rest.end - rest.start | 0;
      let _accept_state_227 = -1;
      let _match_end_228 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_224 + 1 | 0) < _input_end_226) {
          if (rest.str.charCodeAt(rest.start + _cursor_224 | 0) === 48) {
            _cursor_224 = _cursor_224 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_230 = rest.str.charCodeAt(rest.start + _cursor_224 | 0);
                  _cursor_224 = _cursor_224 + 1 | 0;
                  if (_next_char_230 < 89) {
                    if (_next_char_230 < 79) {
                      if (_next_char_230 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_230 > 79) {
                        if (_next_char_230 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_230 > 97) {
                      if (_next_char_230 < 112) {
                        if (_next_char_230 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_230 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_230 > 119) {
                          if (_next_char_230 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_227 = 2;
                _match_end_228 = _cursor_224;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_227 = 1;
              _match_end_228 = _cursor_224;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_227 = 0;
            _match_end_228 = _cursor_224;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_227;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_228, _input_end_226);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_228, _input_end_226);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_228, _input_end_226);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  const a_lo = BigInt.asUintN(64, a & 4294967295n);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, a) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, b & 4294967295n);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, b) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & 4294967295n));
  const hi = BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), hi);
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$3 = self.digits;
        const _tmp$4 = write_index;
        if (_tmp$4 >>> 0 < _tmp$3.length) {
          _tmp$3[_tmp$4] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, acc) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS1705;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, BigInt.asUintN(64, 9007199254740991n - digit)) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$3;
      if (negative) {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$3 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$3;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_462 = ctx.input;
          const _scanner_data_start_463 = _scanner_data_462.start;
          const _scan_cursor_468 = ctx.offset;
          if (_scan_cursor_468 >>> 0 > (_scanner_data_462.end - _scanner_data_462.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_459 = _scanner_data_start_463 + _scan_cursor_468 | 0;
          const _input_end_461 = _scanner_data_start_463 + (_scanner_data_462.end - _scanner_data_462.start | 0) | 0;
          const _start_460 = _cursor_459;
          let _accept_state_464 = -1;
          let _match_end_465 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_459 < _input_end_461) {
              const _next_char_467 = _scanner_data_462.str.charCodeAt(_cursor_459);
              _cursor_459 = _cursor_459 + 1 | 0;
              if (_next_char_467 < 93) {
                if (_next_char_467 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_459 < _input_end_461) {
                    if (_scanner_data_462.str.charCodeAt(_cursor_459) === 117) {
                      _cursor_459 = _cursor_459 + 1 | 0;
                      _accept_state_464 = 1;
                      _match_end_465 = _cursor_459;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_467 > 56319) {
                  if (_next_char_467 < 57344) {
                    _accept_state_464 = 0;
                    _match_end_465 = _cursor_459;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_464;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_465 - _scanner_data_start_463 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_460 - _scanner_data_start_463 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_281 = ctx.input;
  const _scanner_data_start_282 = _scanner_data_281.start;
  const _scan_cursor_316 = ctx.offset;
  if (_scan_cursor_316 >>> 0 > (_scanner_data_281.end - _scanner_data_281.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_278 = _scanner_data_start_282 + _scan_cursor_316 | 0;
  const _input_end_280 = _scanner_data_start_282 + (_scanner_data_281.end - _scanner_data_281.start | 0) | 0;
  const _start_279 = _cursor_278;
  let _accept_state_283 = -1;
  let _match_end_284 = -1;
  let _match_tag_saver_0_285 = -1;
  let _tag_0_298 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_298 = _cursor_278;
                          if (_cursor_278 < _input_end_280) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_302 = _scanner_data_281.str.charCodeAt(_cursor_278);
                              _cursor_278 = _cursor_278 + 1 | 0;
                              if (_next_char_302 < 58) {
                                if (_next_char_302 < 33) {
                                  if (_next_char_302 < 13) {
                                    if (_next_char_302 >= 9 && _next_char_302 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_302 > 13) {
                                      if (_next_char_302 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_302 > 33) {
                                    if (_next_char_302 < 46) {
                                      if (_next_char_302 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_302 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_302 > 47) {
                                        if (_next_char_302 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_302 > 90) {
                                  if (_next_char_302 < 116) {
                                    if (_next_char_302 < 103) {
                                      if (_next_char_302 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_302 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_302 > 109) {
                                        if (_next_char_302 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_302 > 116) {
                                      if (_next_char_302 < 124) {
                                        if (_next_char_302 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_302 > 56319) {
                                          if (_next_char_302 < 57344) {
                                            _accept_state_283 = 0;
                                            _match_end_284 = _cursor_278;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_298 = _cursor_278;
                              if (_cursor_278 < _input_end_280) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_300 = _scanner_data_281.str.charCodeAt(_cursor_278);
                                  _cursor_278 = _cursor_278 + 1 | 0;
                                  if (_next_char_300 < 49) {
                                    if (_next_char_300 < 33) {
                                      if (_next_char_300 < 13) {
                                        if (_next_char_300 >= 9 && _next_char_300 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_300 > 13) {
                                          if (_next_char_300 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_300 > 33) {
                                        if (_next_char_300 < 45) {
                                          if (_next_char_300 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_300 > 45) {
                                            if (_next_char_300 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_300 > 57) {
                                      if (_next_char_300 < 110) {
                                        if (_next_char_300 < 92) {
                                          if (_next_char_300 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_300 > 101) {
                                            if (_next_char_300 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_300 > 110) {
                                          if (_next_char_300 < 117) {
                                            if (_next_char_300 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_300 > 122) {
                                              if (_next_char_300 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_283 = 1;
                        _match_end_284 = _cursor_278;
                        if (_cursor_278 < _input_end_280) {
                          const _next_char_304 = _scanner_data_281.str.charCodeAt(_cursor_278);
                          _cursor_278 = _cursor_278 + 1 | 0;
                          if (_next_char_304 < 49) {
                            if (_next_char_304 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_304 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_285 = _tag_0_298;
                        _accept_state_283 = 2;
                        _match_end_284 = _cursor_278;
                        if (_cursor_278 < _input_end_280) {
                          const _next_char_306 = _scanner_data_281.str.charCodeAt(_cursor_278);
                          _cursor_278 = _cursor_278 + 1 | 0;
                          if (_next_char_306 < 58) {
                            if (_next_char_306 < 47) {
                              if (_next_char_306 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_306 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_306 > 68) {
                              if (_next_char_306 < 101) {
                                if (_next_char_306 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_306 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_283 = 3;
                    _match_end_284 = _cursor_278;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_285 = _tag_0_298;
                  _accept_state_283 = 2;
                  _match_end_284 = _cursor_278;
                  if (_cursor_278 < _input_end_280) {
                    const _next_char_307 = _scanner_data_281.str.charCodeAt(_cursor_278);
                    _cursor_278 = _cursor_278 + 1 | 0;
                    if (_next_char_307 < 69) {
                      if (_next_char_307 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_307 > 69) {
                        if (_next_char_307 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_283 = 4;
                _match_end_284 = _cursor_278;
                if (_cursor_278 < _input_end_280) {
                  const _next_char_310 = _scanner_data_281.str.charCodeAt(_cursor_278);
                  _cursor_278 = _cursor_278 + 1 | 0;
                  if (_next_char_310 >= 48 && _next_char_310 <= 57) {
                    while (true) {
                      _match_tag_saver_0_285 = _tag_0_298;
                      _accept_state_283 = 2;
                      _match_end_284 = _cursor_278;
                      if (_cursor_278 < _input_end_280) {
                        const _next_char_309 = _scanner_data_281.str.charCodeAt(_cursor_278);
                        _cursor_278 = _cursor_278 + 1 | 0;
                        if (_next_char_309 < 69) {
                          if (_next_char_309 >= 48 && _next_char_309 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_309 > 69) {
                            if (_next_char_309 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_283 = 5;
              _match_end_284 = _cursor_278;
              if (_cursor_278 < _input_end_280) {
                if (_scanner_data_281.str.charCodeAt(_cursor_278) === 114) {
                  _cursor_278 = _cursor_278 + 1 | 0;
                  _accept_state_283 = 5;
                  _match_end_284 = _cursor_278;
                  if (_cursor_278 < _input_end_280) {
                    if (_scanner_data_281.str.charCodeAt(_cursor_278) === 117) {
                      _cursor_278 = _cursor_278 + 1 | 0;
                      _accept_state_283 = 5;
                      _match_end_284 = _cursor_278;
                      if (_cursor_278 < _input_end_280) {
                        if (_scanner_data_281.str.charCodeAt(_cursor_278) === 101) {
                          _cursor_278 = _cursor_278 + 1 | 0;
                          _accept_state_283 = 6;
                          _match_end_284 = _cursor_278;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_283 = 7;
            _match_end_284 = _cursor_278;
            if (_cursor_278 < _input_end_280) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_312 = _scanner_data_281.str.charCodeAt(_cursor_278);
                _cursor_278 = _cursor_278 + 1 | 0;
                if (_next_char_312 < 45) {
                  if (_next_char_312 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_312 > 45) {
                    if (_next_char_312 >= 48 && _next_char_312 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_283 = 7;
              _match_end_284 = _cursor_278;
              if (_cursor_278 < _input_end_280) {
                const _next_char_311 = _scanner_data_281.str.charCodeAt(_cursor_278);
                _cursor_278 = _cursor_278 + 1 | 0;
                if (_next_char_311 >= 48 && _next_char_311 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_285 = _tag_0_298;
            _accept_state_283 = 2;
            _match_end_284 = _cursor_278;
            if (_cursor_278 < _input_end_280) {
              const _next_char_315 = _scanner_data_281.str.charCodeAt(_cursor_278);
              _cursor_278 = _cursor_278 + 1 | 0;
              if (_next_char_315 >= 48 && _next_char_315 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_283 = 5;
        _match_end_284 = _cursor_278;
        if (_cursor_278 < _input_end_280) {
          if (_scanner_data_281.str.charCodeAt(_cursor_278) === 117) {
            _cursor_278 = _cursor_278 + 1 | 0;
            _accept_state_283 = 5;
            _match_end_284 = _cursor_278;
            if (_cursor_278 < _input_end_280) {
              if (_scanner_data_281.str.charCodeAt(_cursor_278) === 108) {
                _cursor_278 = _cursor_278 + 1 | 0;
                _accept_state_283 = 5;
                _match_end_284 = _cursor_278;
                if (_cursor_278 < _input_end_280) {
                  if (_scanner_data_281.str.charCodeAt(_cursor_278) === 108) {
                    _cursor_278 = _cursor_278 + 1 | 0;
                    _accept_state_283 = 8;
                    _match_end_284 = _cursor_278;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_283 = 9;
      _match_end_284 = _cursor_278;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_283 = 5;
    _match_end_284 = _cursor_278;
    if (_cursor_278 < _input_end_280) {
      if (_scanner_data_281.str.charCodeAt(_cursor_278) === 97) {
        _cursor_278 = _cursor_278 + 1 | 0;
        _accept_state_283 = 5;
        _match_end_284 = _cursor_278;
        if (_cursor_278 < _input_end_280) {
          if (_scanner_data_281.str.charCodeAt(_cursor_278) === 108) {
            _cursor_278 = _cursor_278 + 1 | 0;
            _accept_state_283 = 5;
            _match_end_284 = _cursor_278;
            if (_cursor_278 < _input_end_280) {
              if (_scanner_data_281.str.charCodeAt(_cursor_278) === 115) {
                _cursor_278 = _cursor_278 + 1 | 0;
                _accept_state_283 = 5;
                _match_end_284 = _cursor_278;
                if (_cursor_278 < _input_end_280) {
                  if (_scanner_data_281.str.charCodeAt(_cursor_278) === 101) {
                    _cursor_278 = _cursor_278 + 1 | 0;
                    _accept_state_283 = 10;
                    _match_end_284 = _cursor_278;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_283;
  switch (_bind) {
    case 9: {
      const _p = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_285;
      const num_end = _match_end_284;
      const _p$4 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_284 - _scanner_data_start_282 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_279 - _scanner_data_start_282 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_641 = ctx.input;
  const _scanner_data_start_642 = _scanner_data_641.start;
  const _scan_cursor_652 = ctx.offset;
  if (_scan_cursor_652 >>> 0 > (_scanner_data_641.end - _scanner_data_641.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_638 = _scanner_data_start_642 + _scan_cursor_652 | 0;
  const _input_end_640 = _scanner_data_start_642 + (_scanner_data_641.end - _scanner_data_641.start | 0) | 0;
  const _start_639 = _cursor_638;
  let _accept_state_643 = -1;
  let _match_end_644 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_638 < _input_end_640) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_650 = _scanner_data_641.str.charCodeAt(_cursor_638);
          _cursor_638 = _cursor_638 + 1 | 0;
          if (_next_char_650 < 32) {
            if (_next_char_650 < 11) {
              if (_next_char_650 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_650 > 12) {
                if (_next_char_650 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_650 > 32) {
              if (_next_char_650 < 35) {
                if (_next_char_650 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_650 > 56319) {
                  if (_next_char_650 < 57344) {
                    _accept_state_643 = 0;
                    _match_end_644 = _cursor_638;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_638 < _input_end_640) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_648 = _scanner_data_641.str.charCodeAt(_cursor_638);
              _cursor_638 = _cursor_638 + 1 | 0;
              if (_next_char_648 < 14) {
                if (_next_char_648 < 11) {
                  if (_next_char_648 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_648 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_648 > 31) {
                  if (_next_char_648 < 34) {
                    if (_next_char_648 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_648 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_643 = 1;
    _match_end_644 = _cursor_638;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_643;
  switch (_bind) {
    case 1: {
      const _p = _match_end_644 - _scanner_data_start_642 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_639 - _scanner_data_start_642 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_675 = ctx.input;
  const _scanner_data_start_676 = _scanner_data_675.start;
  const _scan_cursor_686 = ctx.offset;
  if (_scan_cursor_686 >>> 0 > (_scanner_data_675.end - _scanner_data_675.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_672 = _scanner_data_start_676 + _scan_cursor_686 | 0;
  const _input_end_674 = _scanner_data_start_676 + (_scanner_data_675.end - _scanner_data_675.start | 0) | 0;
  const _start_673 = _cursor_672;
  let _accept_state_677 = -1;
  let _match_end_678 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_672 < _input_end_674) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_684 = _scanner_data_675.str.charCodeAt(_cursor_672);
          _cursor_672 = _cursor_672 + 1 | 0;
          if (_next_char_684 < 32) {
            if (_next_char_684 < 11) {
              if (_next_char_684 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_684 > 12) {
                if (_next_char_684 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_684 > 32) {
              if (_next_char_684 < 59) {
                if (_next_char_684 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_684 > 56319) {
                  if (_next_char_684 < 57344) {
                    _accept_state_677 = 0;
                    _match_end_678 = _cursor_672;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_672 < _input_end_674) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_682 = _scanner_data_675.str.charCodeAt(_cursor_672);
              _cursor_672 = _cursor_672 + 1 | 0;
              if (_next_char_682 < 14) {
                if (_next_char_682 < 11) {
                  if (_next_char_682 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_682 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_682 > 31) {
                  if (_next_char_682 < 58) {
                    if (_next_char_682 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_682 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_677 = 1;
    _match_end_678 = _cursor_672;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_677;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_678 - _scanner_data_start_676 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_673 - _scanner_data_start_676 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(_vec, value$2);
          const _scanner_data_525 = ctx.input;
          const _scanner_data_start_526 = _scanner_data_525.start;
          const _scan_cursor_537 = ctx.offset;
          if (_scan_cursor_537 >>> 0 > (_scanner_data_525.end - _scanner_data_525.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_522 = _scanner_data_start_526 + _scan_cursor_537 | 0;
          const _input_end_524 = _scanner_data_start_526 + (_scanner_data_525.end - _scanner_data_525.start | 0) | 0;
          const _start_523 = _cursor_522;
          let _accept_state_527 = -1;
          let _match_end_528 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_522 < _input_end_524) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_535 = _scanner_data_525.str.charCodeAt(_cursor_522);
                    _cursor_522 = _cursor_522 + 1 | 0;
                    if (_next_char_535 < 33) {
                      if (_next_char_535 < 13) {
                        if (_next_char_535 >= 9 && _next_char_535 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_535 > 13) {
                          if (_next_char_535 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_535 > 43) {
                        if (_next_char_535 < 94) {
                          if (_next_char_535 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_535 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_535 > 56319) {
                            if (_next_char_535 < 57344) {
                              _accept_state_527 = 0;
                              _match_end_528 = _cursor_522;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_522 < _input_end_524) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_533 = _scanner_data_525.str.charCodeAt(_cursor_522);
                        _cursor_522 = _cursor_522 + 1 | 0;
                        if (_next_char_533 < 32) {
                          if (_next_char_533 < 11) {
                            if (_next_char_533 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_533 > 12) {
                              if (_next_char_533 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_533 > 32) {
                            if (_next_char_533 < 45) {
                              if (_next_char_533 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_533 > 92) {
                                if (_next_char_533 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_527 = 1;
              _match_end_528 = _cursor_522;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_527 = 2;
            _match_end_528 = _cursor_522;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_527;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_528 - _scanner_data_start_526 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_528 - _scanner_data_start_526 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_523 - _scanner_data_start_526 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_563 = ctx.input;
          const _scanner_data_start_564 = _scanner_data_563.start;
          const _scan_cursor_575 = ctx.offset;
          if (_scan_cursor_575 >>> 0 > (_scanner_data_563.end - _scanner_data_563.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_560 = _scanner_data_start_564 + _scan_cursor_575 | 0;
          const _input_end_562 = _scanner_data_start_564 + (_scanner_data_563.end - _scanner_data_563.start | 0) | 0;
          const _start_561 = _cursor_560;
          let _accept_state_565 = -1;
          let _match_end_566 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_560 < _input_end_562) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_573 = _scanner_data_563.str.charCodeAt(_cursor_560);
                    _cursor_560 = _cursor_560 + 1 | 0;
                    if (_next_char_573 < 33) {
                      if (_next_char_573 < 13) {
                        if (_next_char_573 >= 9 && _next_char_573 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_573 > 13) {
                          if (_next_char_573 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_573 > 43) {
                        if (_next_char_573 < 126) {
                          if (_next_char_573 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_573 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_573 > 56319) {
                            if (_next_char_573 < 57344) {
                              _accept_state_565 = 0;
                              _match_end_566 = _cursor_560;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_560 < _input_end_562) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_571 = _scanner_data_563.str.charCodeAt(_cursor_560);
                        _cursor_560 = _cursor_560 + 1 | 0;
                        if (_next_char_571 < 32) {
                          if (_next_char_571 < 11) {
                            if (_next_char_571 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_571 > 12) {
                              if (_next_char_571 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_571 > 32) {
                            if (_next_char_571 < 45) {
                              if (_next_char_571 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_571 > 124) {
                                if (_next_char_571 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_565 = 1;
              _match_end_566 = _cursor_560;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_565 = 2;
            _match_end_566 = _cursor_560;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_565;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_566 - _scanner_data_start_564 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_566 - _scanner_data_start_564 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_561 - _scanner_data_start_564 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(vec, value);
    const _scanner_data_605 = ctx.input;
    const _scanner_data_start_606 = _scanner_data_605.start;
    const _scan_cursor_617 = ctx.offset;
    if (_scan_cursor_617 >>> 0 > (_scanner_data_605.end - _scanner_data_605.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_602 = _scanner_data_start_606 + _scan_cursor_617 | 0;
    const _input_end_604 = _scanner_data_start_606 + (_scanner_data_605.end - _scanner_data_605.start | 0) | 0;
    const _start_603 = _cursor_602;
    let _accept_state_607 = -1;
    let _match_end_608 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_602 < _input_end_604) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_615 = _scanner_data_605.str.charCodeAt(_cursor_602);
              _cursor_602 = _cursor_602 + 1 | 0;
              if (_next_char_615 < 33) {
                if (_next_char_615 < 13) {
                  if (_next_char_615 >= 9 && _next_char_615 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_615 > 13) {
                    if (_next_char_615 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_615 > 43) {
                  if (_next_char_615 < 94) {
                    if (_next_char_615 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_615 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_615 > 56319) {
                      if (_next_char_615 < 57344) {
                        _accept_state_607 = 0;
                        _match_end_608 = _cursor_602;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_602 < _input_end_604) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_613 = _scanner_data_605.str.charCodeAt(_cursor_602);
                  _cursor_602 = _cursor_602 + 1 | 0;
                  if (_next_char_613 < 32) {
                    if (_next_char_613 < 11) {
                      if (_next_char_613 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_613 > 12) {
                        if (_next_char_613 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_613 > 32) {
                      if (_next_char_613 < 45) {
                        if (_next_char_613 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_613 > 92) {
                          if (_next_char_613 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_607 = 1;
        _match_end_608 = _cursor_602;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_607 = 2;
      _match_end_608 = _cursor_602;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_607;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_608 - _scanner_data_start_606 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_608 - _scanner_data_start_606 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_603 - _scanner_data_start_606 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_714 = ctx.input;
    const _scanner_data_start_715 = _scanner_data_714.start;
    const _scan_cursor_726 = ctx.offset;
    if (_scan_cursor_726 >>> 0 > (_scanner_data_714.end - _scanner_data_714.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_711 = _scanner_data_start_715 + _scan_cursor_726 | 0;
    const _input_end_713 = _scanner_data_start_715 + (_scanner_data_714.end - _scanner_data_714.start | 0) | 0;
    const _start_712 = _cursor_711;
    let _accept_state_716 = -1;
    let _match_end_717 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_711 < _input_end_713) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_724 = _scanner_data_714.str.charCodeAt(_cursor_711);
              _cursor_711 = _cursor_711 + 1 | 0;
              if (_next_char_724 < 33) {
                if (_next_char_724 < 13) {
                  if (_next_char_724 >= 9 && _next_char_724 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_724 > 13) {
                    if (_next_char_724 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_724 > 43) {
                  if (_next_char_724 < 126) {
                    if (_next_char_724 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_724 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_724 > 56319) {
                      if (_next_char_724 < 57344) {
                        _accept_state_716 = 0;
                        _match_end_717 = _cursor_711;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_711 < _input_end_713) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_722 = _scanner_data_714.str.charCodeAt(_cursor_711);
                  _cursor_711 = _cursor_711 + 1 | 0;
                  if (_next_char_722 < 32) {
                    if (_next_char_722 < 11) {
                      if (_next_char_722 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_722 > 12) {
                        if (_next_char_722 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_722 > 32) {
                      if (_next_char_722 < 45) {
                        if (_next_char_722 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_722 > 124) {
                          if (_next_char_722 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_716 = 1;
        _match_end_717 = _cursor_711;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_716 = 2;
      _match_end_717 = _cursor_711;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_716;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_717 - _scanner_data_start_715 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_717 - _scanner_data_start_715 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_712 - _scanner_data_start_715 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math2ln(_tmp) {
  return Math.log(_tmp);
}
function _M0FPC14math4log2(_tmp) {
  return Math.log2(_tmp);
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(self, a, s_next, obs) {
  const n = self.states.len;
  const k = self.observations.len;
  const _bind = self.observations_prob;
  const _bind$2 = ((Math.imul(Math.imul(a, n) | 0, k) | 0) + (Math.imul(s_next, k) | 0) | 0) + obs | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(self, s, a, s_next) {
  const n = self.states.len;
  const _bind = self.transitions;
  const _bind$2 = ((Math.imul(Math.imul(a, n) | 0, n) | 0) + (Math.imul(s, n) | 0) | 0) + s_next | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0IP414muziyongshixin9moonpomdp3src5model15ValidationErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 9: {
      logger.method_table.method_0(logger.self, "model must contain at least one state");
      return;
    }
    case 8: {
      logger.method_table.method_0(logger.self, "model must contain at least one action");
      return;
    }
    case 7: {
      logger.method_table.method_0(logger.self, "model must contain at least one observation");
      return;
    }
    case 6: {
      const _InvalidDiscount = self;
      const _g = _InvalidDiscount._0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "discount factor must lie in [0, 1], got ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, _g);
      logger.method_table.method_0(logger.self, _string_builder.val);
      return;
    }
    case 5: {
      const _DimensionMismatch = self;
      const _msg = _DimensionMismatch._0;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$2 = "dimension mismatch: ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _msg);
      logger.method_table.method_0(logger.self, _string_builder$2.val);
      return;
    }
    case 4: {
      const _NegativeProbability = self;
      const _ctx = _NegativeProbability._0;
      const _p$3 = _NegativeProbability._1;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$4 = "negative probability ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, _p$3);
      const _p$5 = " at ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _ctx);
      logger.method_table.method_0(logger.self, _string_builder$3.val);
      return;
    }
    case 3: {
      const _DistributionNotNormalized = self;
      const _ctx$2 = _DistributionNotNormalized._0;
      const _sum = _DistributionNotNormalized._1;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$6 = "distribution at ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _ctx$2);
      const _p$7 = " sums to ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, _sum);
      const _p$8 = ", expected 1.0";
      _string_builder$4.val = `${_string_builder$4.val}${_p$8}`;
      logger.method_table.method_0(logger.self, _string_builder$4.val);
      return;
    }
    case 2: {
      const _NonFiniteValue = self;
      const _ctx$3 = _NonFiniteValue._0;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$9 = "non-finite floating-point value at ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _ctx$3);
      logger.method_table.method_0(logger.self, _string_builder$5.val);
      return;
    }
    case 1: {
      const _DuplicateName = self;
      const _kind = _DuplicateName._0;
      const _name = _DuplicateName._1;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$10 = "duplicate ";
      _string_builder$6.val = `${_string_builder$6.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _kind);
      const _p$11 = " name '";
      _string_builder$6.val = `${_string_builder$6.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _name);
      const _p$12 = "'";
      _string_builder$6.val = `${_string_builder$6.val}${_p$12}`;
      logger.method_table.method_0(logger.self, _string_builder$6.val);
      return;
    }
    default: {
      const _OutOfRange = self;
      const _kind$2 = _OutOfRange._0;
      const _idx = _OutOfRange._1;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _kind$2);
      const _p$13 = " index ";
      _string_builder$7.val = `${_string_builder$7.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$7, _idx);
      const _p$14 = " out of range";
      _string_builder$7.val = `${_string_builder$7.val}${_p$14}`;
      logger.method_table.method_0(logger.self, _string_builder$7.val);
      return;
    }
  }
}
function _M0FP414muziyongshixin9moonpomdp3src5model10is__finite(x) {
  return !(x !== x || (x > _M0FPB18double__max__value || x < _M0FPB18double__min__value));
}
function _M0FP414muziyongshixin9moonpomdp3src5model20check__unique__names(kind, names) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < names.len) {
      let _tmp$2 = i + 1 | 0;
      while (true) {
        const j = _tmp$2;
        if (j < names.len) {
          if (i < 0 || i >= names.len) {
            $panic();
          }
          const _tmp$3 = names.buf[i];
          if (j < 0 || j >= names.len) {
            $panic();
          }
          if (_tmp$3 === names.buf[j]) {
            if (i < 0 || i >= names.len) {
              $panic();
            }
            return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error74muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDuplicateName(kind, names.buf[i]));
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(undefined);
}
function _M0MP414muziyongshixin9moonpomdp3src5model6Belief11from__probs(probs) {
  if (probs.len === 0) {
    return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(_M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyStates__);
  }
  const copied = _M0MPC15array5Array4makeGdE(probs.len, 0);
  let sum = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < probs.len) {
      if (i < 0 || i >= probs.len) {
        $panic();
      }
      const v = probs.buf[i];
      if (!_M0FP414muziyongshixin9moonpomdp3src5model10is__finite(v)) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "belief[";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
        const _p$2 = "]";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error75muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNonFiniteValue(_string_builder.val));
      }
      if (v < -1e-12) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "belief[";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
        const _p$2 = "]";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error80muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNegativeProbability(_string_builder.val, v));
      }
      const clean = v < 0 ? 0 : v;
      if (i < 0 || i >= copied.len) {
        $panic();
      }
      copied.buf[i] = clean;
      sum = sum + clean;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p = sum - 1;
  if ((_p < 0 ? -_p : _p) > 1e-05) {
    return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error86muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDistributionNotNormalized("belief", sum));
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < copied.len) {
      if (i < 0 || i >= copied.len) {
        $panic();
      }
      const _bind = copied.buf[i] / sum;
      if (i < 0 || i >= copied.len) {
        $panic();
      }
      copied.buf[i] = _bind;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model6BeliefRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(new _M0TP414muziyongshixin9moonpomdp3src5model6Belief(copied));
}
function _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(probs) {
  return new _M0TP414muziyongshixin9moonpomdp3src5model6Belief(probs);
}
function _M0MP414muziyongshixin9moonpomdp3src5model6Belief3get(self, state) {
  const _bind = self.probs;
  if (state < 0 || state >= _bind.len) {
    $panic();
  }
  return _bind.buf[state];
}
function _M0MP414muziyongshixin9moonpomdp3src5model6Belief3dot(self, vec) {
  let acc = 0;
  const n = self.probs.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = acc;
      const _bind = self.probs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$3 = _bind.buf[i];
      if (i < 0 || i >= vec.len) {
        $panic();
      }
      acc = _tmp$2 + _tmp$3 * vec.buf[i];
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(self) {
  let h = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.probs.len) {
      const _bind = self.probs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const p = _bind.buf[i];
      if (p > 1e-15) {
        h = h - p * _M0FPC14math4log2(p);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return h < 0 ? 0 : h;
}
function _M0MP414muziyongshixin9moonpomdp3src5model6Belief12l1__distance(self, other) {
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.probs.len) {
      const _tmp$2 = acc;
      const _bind = self.probs;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _tmp$3 = _bind.buf[i];
      const _bind$2 = other.probs;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const _p = _tmp$3 - _bind$2.buf[i];
      acc = _tmp$2 + (_p < 0 ? -_p : _p);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(self, s, a) {
  const n = self.states.len;
  const _bind = self.rewards;
  const _bind$2 = (Math.imul(a, n) | 0) + s | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(self, s, a, s_next) {
  const n = self.states.len;
  const _bind = self.transitions;
  const _bind$2 = ((Math.imul(Math.imul(a, n) | 0, n) | 0) + (Math.imul(s, n) | 0) | 0) + s_next | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(self, s, a) {
  const n = self.states.len;
  const _bind = self.rewards;
  const _bind$2 = (Math.imul(a, n) | 0) + s | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp8validate(self) {
  const n = self.states.len;
  const m = self.actions.len;
  const k = self.observations.len;
  if (n === 0) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(_M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyStates__);
  }
  if (m === 0) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(_M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyActions__);
  }
  if (k === 0) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(_M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eEmptyObservations__);
  }
  const _bind = _M0FP414muziyongshixin9moonpomdp3src5model20check__unique__names("state", self.states);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP414muziyongshixin9moonpomdp3src5model20check__unique__names("action", self.actions);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FP414muziyongshixin9moonpomdp3src5model20check__unique__names("observation", self.observations);
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _ok._0;
  } else {
    return _bind$3;
  }
  if (!_M0FP414muziyongshixin9moonpomdp3src5model10is__finite(self.discount) || (self.discount < 0 || self.discount > 1)) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error76muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eInvalidDiscount(self.discount));
  }
  if (self.start.len !== n) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "start belief length ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.start.len);
    const _p$2 = " != S (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, n);
    const _p$3 = ")";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDimensionMismatch(_string_builder.val));
  }
  const _bind$4 = _M0MP414muziyongshixin9moonpomdp3src5model6Belief11from__probs(self.start);
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _ok._0;
  } else {
    return _bind$4;
  }
  if (self.transitions.len !== (Math.imul(Math.imul(m, n) | 0, n) | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "transitions length ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.transitions.len);
    const _p$2 = " != A*S*S (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, Math.imul(Math.imul(m, n) | 0, n) | 0);
    const _p$3 = ")";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDimensionMismatch(_string_builder.val));
  }
  if (self.observations_prob.len !== (Math.imul(Math.imul(m, n) | 0, k) | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "observations_prob length ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.observations_prob.len);
    const _p$2 = " != A*S*O (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, Math.imul(Math.imul(m, n) | 0, k) | 0);
    const _p$3 = ")";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDimensionMismatch(_string_builder.val));
  }
  if (self.rewards.len !== (Math.imul(m, n) | 0)) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "rewards length ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.rewards.len);
    const _p$2 = " != A*S (";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, Math.imul(m, n) | 0);
    const _p$3 = ")";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error78muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDimensionMismatch(_string_builder.val));
  }
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < n) {
          const r = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(self, s, a);
          if (!_M0FP414muziyongshixin9moonpomdp3src5model10is__finite(r)) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "R(";
            _string_builder.val = `${_string_builder.val}${_p}`;
            const _bind$5 = self.states;
            if (s < 0 || s >= _bind$5.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[s]);
            const _p$2 = ", ";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            const _bind$6 = self.actions;
            if (a < 0 || a >= _bind$6.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[a]);
            const _p$3 = ")";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error75muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNonFiniteValue(_string_builder.val));
          }
          let t_sum = 0;
          let _tmp$3 = 0;
          while (true) {
            const sp = _tmp$3;
            if (sp < n) {
              const p = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(self, s, a, sp);
              if (!_M0FP414muziyongshixin9moonpomdp3src5model10is__finite(p)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "T(";
                _string_builder.val = `${_string_builder.val}${_p}`;
                const _bind$5 = self.states;
                if (s < 0 || s >= _bind$5.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[s]);
                const _p$2 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                const _bind$6 = self.actions;
                if (a < 0 || a >= _bind$6.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[a]);
                const _p$3 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                const _bind$7 = self.states;
                if (sp < 0 || sp >= _bind$7.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$7.buf[sp]);
                const _p$4 = ")";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error75muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNonFiniteValue(_string_builder.val));
              }
              if (p < -1e-12) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "T(";
                _string_builder.val = `${_string_builder.val}${_p}`;
                const _bind$5 = self.states;
                if (s < 0 || s >= _bind$5.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[s]);
                const _p$2 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                const _bind$6 = self.actions;
                if (a < 0 || a >= _bind$6.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[a]);
                const _p$3 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                const _bind$7 = self.states;
                if (sp < 0 || sp >= _bind$7.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$7.buf[sp]);
                const _p$4 = ")";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error80muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNegativeProbability(_string_builder.val, p));
              }
              t_sum = t_sum + p;
              _tmp$3 = sp + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p = t_sum - 1;
          if ((_p < 0 ? -_p : _p) > 1e-05) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$2 = "T(";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            const _bind$5 = self.states;
            if (s < 0 || s >= _bind$5.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[s]);
            const _p$3 = ", ";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            const _bind$6 = self.actions;
            if (a < 0 || a >= _bind$6.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[a]);
            const _p$4 = ", *)";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error86muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDistributionNotNormalized(_string_builder.val, t_sum));
          }
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const sp = _tmp$3;
        if (sp < n) {
          let o_sum = 0;
          let _tmp$4 = 0;
          while (true) {
            const o = _tmp$4;
            if (o < k) {
              const p = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(self, a, sp, o);
              if (!_M0FP414muziyongshixin9moonpomdp3src5model10is__finite(p)) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "O(";
                _string_builder.val = `${_string_builder.val}${_p}`;
                const _bind$5 = self.actions;
                if (a < 0 || a >= _bind$5.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[a]);
                const _p$2 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                const _bind$6 = self.states;
                if (sp < 0 || sp >= _bind$6.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[sp]);
                const _p$3 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                const _bind$7 = self.observations;
                if (o < 0 || o >= _bind$7.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$7.buf[o]);
                const _p$4 = ")";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error75muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNonFiniteValue(_string_builder.val));
              }
              if (p < -1e-12) {
                const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                const _p = "O(";
                _string_builder.val = `${_string_builder.val}${_p}`;
                const _bind$5 = self.actions;
                if (a < 0 || a >= _bind$5.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[a]);
                const _p$2 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$2}`;
                const _bind$6 = self.states;
                if (sp < 0 || sp >= _bind$6.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[sp]);
                const _p$3 = ", ";
                _string_builder.val = `${_string_builder.val}${_p$3}`;
                const _bind$7 = self.observations;
                if (o < 0 || o >= _bind$7.len) {
                  $panic();
                }
                _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$7.buf[o]);
                const _p$4 = ")";
                _string_builder.val = `${_string_builder.val}${_p$4}`;
                return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error80muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eNegativeProbability(_string_builder.val, p));
              }
              o_sum = o_sum + p;
              _tmp$4 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p = o_sum - 1;
          if ((_p < 0 ? -_p : _p) > 1e-05) {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$2 = "O(";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            const _bind$5 = self.actions;
            if (a < 0 || a >= _bind$5.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$5.buf[a]);
            const _p$3 = ", ";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            const _bind$6 = self.states;
            if (sp < 0 || sp >= _bind$6.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$6.buf[sp]);
            const _p$4 = ", *)";
            _string_builder.val = `${_string_builder.val}${_p$4}`;
            return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE3Err(new _M0DTPC15error5Error86muziyongshixin_2fmoonpomdp_2fsrc_2fmodel_2eValidationError_2eDistributionNotNormalized(_string_builder.val, o_sum));
          }
          _tmp$3 = sp + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(undefined);
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp3new(name, states, actions, observations, discount, start, transitions, observations_prob, rewards) {
  const pomdp = new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp(name, states, actions, observations, discount, start, transitions, observations_prob, rewards);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp8validate(pomdp);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE2Ok(pomdp);
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(self) {
  return new _M0TP414muziyongshixin9moonpomdp3src5model6Belief(_M0MPC15array5Array4copyGdE(self.start));
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp11min__reward(self) {
  const _bind = self.rewards;
  if (0 >= _bind.len) {
    $panic();
  }
  let best = _bind.buf[0];
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < self.rewards.len) {
      const _bind$2 = self.rewards;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      if (_bind$2.buf[i] < best) {
        const _bind$3 = self.rewards;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        best = _bind$3.buf[i];
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp11max__reward(self) {
  const _bind = self.rewards;
  if (0 >= _bind.len) {
    $panic();
  }
  let best = _bind.buf[0];
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < self.rewards.len) {
      const _bind$2 = self.rewards;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      if (_bind$2.buf[i] > best) {
        const _bind$3 = self.rewards;
        if (i < 0 || i >= _bind$3.len) {
          $panic();
        }
        best = _bind$3.buf[i];
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp7to__mdp(self) {
  return new _M0TP414muziyongshixin9moonpomdp3src5model3Mdp(self.name, _M0MPC15array5Array4copyGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(self.states), _M0MPC15array5Array4copyGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(self.actions), self.discount, _M0MPC15array5Array4copyGdE(self.transitions), _M0MPC15array5Array4copyGdE(self.rewards));
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp16expected__reward(self, belief, action) {
  const n = self.states.len;
  let acc = 0;
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      const _tmp$2 = acc;
      const _bind = belief.probs;
      if (s < 0 || s >= _bind.len) {
        $panic();
      }
      acc = _tmp$2 + _bind.buf[s] * _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(self, s, action);
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc;
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp14update__belief(self, belief, action, obs) {
  const n = self.states.len;
  const unnorm = _M0MPC15array5Array4makeGdE(n, 0);
  let z = 0;
  let _tmp = 0;
  while (true) {
    const sp = _tmp;
    if (sp < n) {
      _L: {
        const o_prob = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(self, action, sp, obs);
        if (o_prob === 0) {
          break _L;
        }
        let predicted = 0;
        let _tmp$2 = 0;
        while (true) {
          const s = _tmp$2;
          if (s < n) {
            const _bind = belief.probs;
            if (s < 0 || s >= _bind.len) {
              $panic();
            }
            const bs = _bind.buf[s];
            if (bs !== 0) {
              predicted = predicted + bs * _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(self, s, action, sp);
            }
            _tmp$2 = s + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const val = o_prob * predicted;
        if (sp < 0 || sp >= unnorm.len) {
          $panic();
        }
        unnorm.buf[sp] = val;
        z = z + val;
        break _L;
      }
      _tmp = sp + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (z <= 1e-15) {
    return undefined;
  } else {
    let _tmp$2 = 0;
    while (true) {
      const sp = _tmp$2;
      if (sp < n) {
        if (sp < 0 || sp >= unnorm.len) {
          $panic();
        }
        const _bind = unnorm.buf[sp] / z;
        if (sp < 0 || sp >= unnorm.len) {
          $panic();
        }
        unnorm.buf[sp] = _bind;
        _tmp$2 = sp + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return { _0: new _M0TP414muziyongshixin9moonpomdp3src5model6Belief(unnorm), _1: z };
  }
}
function _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp9obs__prob(self, belief, action, obs) {
  const n = self.states.len;
  let z = 0;
  let _tmp = 0;
  while (true) {
    const sp = _tmp;
    if (sp < n) {
      _L: {
        const o_prob = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(self, action, sp, obs);
        if (o_prob === 0) {
          break _L;
        }
        let predicted = 0;
        let _tmp$2 = 0;
        while (true) {
          const s = _tmp$2;
          if (s < n) {
            const _tmp$3 = predicted;
            const _bind = belief.probs;
            if (s < 0 || s >= _bind.len) {
              $panic();
            }
            predicted = _tmp$3 + _bind.buf[s] * _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(self, s, action, sp);
            _tmp$2 = s + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        z = z + o_prob * predicted;
        break _L;
      }
      _tmp = sp + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return z;
}
function _M0FP414muziyongshixin9moonpomdp3src5model13tiger_2einner(discount, accuracy) {
  const err = 1 - accuracy;
  const states = new _M0TPB5ArrayGsE(["tiger-left", "tiger-right"], 2);
  const actions = new _M0TPB5ArrayGsE(["listen", "open-left", "open-right"], 3);
  const observations = new _M0TPB5ArrayGsE(["tiger-left", "tiger-right"], 2);
  const start = new _M0TPB5ArrayGdE([0.5, 0.5], 2);
  const transitions = new _M0TPB5ArrayGdE([1, 0, 0, 1, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], 12);
  const observations_prob = new _M0TPB5ArrayGdE([accuracy, err, err, accuracy, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5], 12);
  const rewards = new _M0TPB5ArrayGdE([-1, -1, -100, 10, 10, -100], 6);
  return new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp("tiger", states, actions, observations, discount, start, transitions, observations_prob, rewards);
}
function _M0FP414muziyongshixin9moonpomdp3src5model28machine__maintenance_2einner(discount) {
  const states = new _M0TPB5ArrayGsE(["healthy", "degraded", "failing"], 3);
  const actions = new _M0TPB5ArrayGsE(["operate", "inspect", "overhaul"], 3);
  const observations = new _M0TPB5ArrayGsE(["normal", "vibration"], 2);
  const start = new _M0TPB5ArrayGdE([0.7, 0.25, 0.05], 3);
  const transitions = new _M0TPB5ArrayGdE([0.8, 0.18, 0.02, 0, 0.7, 0.3, 0, 0, 1, 0.95, 0.05, 0, 0, 0.9, 0.1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 0, 0], 27);
  const observations_prob = new _M0TPB5ArrayGdE([0.85, 0.15, 0.55, 0.45, 0.2, 0.8, 0.96, 0.04, 0.25, 0.75, 0.04, 0.96, 0.95, 0.05, 0.95, 0.05, 0.95, 0.05], 18);
  const rewards = new _M0TPB5ArrayGdE([12, 5, -35, -2, -2, -4, -12, -12, -12], 9);
  return new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp("machine-maintenance", states, actions, observations, discount, start, transitions, observations_prob, rewards);
}
function _M0FP414muziyongshixin9moonpomdp3src5model30corridor__localization_2einner(discount) {
  const states = new _M0TPB5ArrayGsE(["c0", "c1", "c2", "c3"], 4);
  const actions = new _M0TPB5ArrayGsE(["move-left", "move-right", "claim"], 3);
  const observations = new _M0TPB5ArrayGsE(["wall-left", "interior", "wall-right"], 3);
  const start = new _M0TPB5ArrayGdE([0.25, 0.25, 0.25, 0.25], 4);
  const transitions = new _M0TPB5ArrayGdE([1, 0, 0, 0, 0.85, 0.15, 0, 0, 0, 0.85, 0.15, 0, 0, 0, 0.85, 0.15, 0.15, 0.85, 0, 0, 0, 0.15, 0.85, 0, 0, 0, 0.15, 0.85, 0, 0, 0, 1, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25], 48);
  let obs_row_buf = [0.9, 0.08, 0.02, 0.05, 0.9, 0.05, 0.05, 0.9, 0.05, 0.02, 0.08, 0.9];
  let obs_row_len = 12;
  let obs_reset_buf = [0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33];
  let obs_reset_len = 12;
  const observations_prob = new _M0TPB5ArrayGdE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < obs_row_len) {
      if (i < 0 || i >= obs_row_len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(observations_prob, obs_row_buf[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < obs_row_len) {
      if (i < 0 || i >= obs_row_len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(observations_prob, obs_row_buf[i]);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < obs_reset_len) {
      if (i < 0 || i >= obs_reset_len) {
        $panic();
      }
      _M0MPC15array5Array4pushGdE(observations_prob, obs_reset_buf[i]);
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rewards = new _M0TPB5ArrayGdE([-1, -1, -1, -1, -1, -1, -1, -1, -20, -20, 25, -20], 12);
  return new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp("corridor-localization", states, actions, observations, discount, start, transitions, observations_prob, rewards);
}
function _M0FP414muziyongshixin9moonpomdp3src5model24sensor__tracking_2einner(discount) {
  const states = new _M0TPB5ArrayGsE(["nw", "ne", "sw", "se"], 4);
  const actions = new _M0TPB5ArrayGsE(["scan-north", "scan-south", "capture-north", "capture-south"], 4);
  const observations = new _M0TPB5ArrayGsE(["none", "weak", "strong"], 3);
  const start = new _M0TPB5ArrayGdE([0.25, 0.25, 0.25, 0.25], 4);
  let scan_t_buf = [0.8, 0.15, 0.05, 0, 0.15, 0.8, 0, 0.05, 0.05, 0, 0.8, 0.15, 0, 0.05, 0.15, 0.8];
  let scan_t_len = 16;
  const reset_t = _M0MPC15array5Array4makeGdE(16, 0.25);
  const transitions = new _M0TPB5ArrayGdE([], 0);
  let _tmp = 0;
  while (true) {
    const _k = _tmp;
    if (_k < 2) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < scan_t_len) {
          if (i < 0 || i >= scan_t_len) {
            $panic();
          }
          _M0MPC15array5Array4pushGdE(transitions, scan_t_buf[i]);
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const _k = _tmp$2;
    if (_k < 2) {
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < reset_t.len) {
          if (i < 0 || i >= reset_t.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGdE(transitions, reset_t.buf[i]);
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const observations_prob = new _M0TPB5ArrayGdE([0.05, 0.15, 0.8, 0.05, 0.15, 0.8, 0.7, 0.25, 0.05, 0.7, 0.25, 0.05, 0.7, 0.25, 0.05, 0.7, 0.25, 0.05, 0.05, 0.15, 0.8, 0.05, 0.15, 0.8, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33, 0.34, 0.33, 0.33], 48);
  const rewards = new _M0TPB5ArrayGdE([-1.5, -1.5, -1.5, -1.5, -1.5, -1.5, -1.5, -1.5, 20, 20, -25, -25, -25, -25, 20, 20], 16);
  return new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp("sensor-tracking", states, actions, observations, discount, start, transitions, observations_prob, rewards);
}
function _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, a, s, sp, p) {
  const _bind = ((Math.imul(Math.imul(a, 8) | 0, 8) | 0) + (Math.imul(s, 8) | 0) | 0) + sp | 0;
  const _bind$2 = ((Math.imul(Math.imul(a, 8) | 0, 8) | 0) + (Math.imul(s, 8) | 0) | 0) + sp | 0;
  if (_bind$2 < 0 || _bind$2 >= transitions.len) {
    $panic();
  }
  const _bind$3 = transitions.buf[_bind$2] + p;
  if (_bind < 0 || _bind >= transitions.len) {
    $panic();
  }
  transitions.buf[_bind] = _bind$3;
}
function _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, sp, o, p) {
  const _bind = ((Math.imul(Math.imul(a, 8) | 0, 5) | 0) + (Math.imul(sp, 5) | 0) | 0) + o | 0;
  if (_bind < 0 || _bind >= observations_prob.len) {
    $panic();
  }
  observations_prob.buf[_bind] = p;
}
function _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einner(discount) {
  const states = new _M0TPB5ArrayGsE(["docked-lrv", "docked-mrv", "space-lrv", "space-mrv", "at-lrv-in", "at-lrv-out", "at-mrv-in", "at-mrv-out"], 8);
  const actions = new _M0TPB5ArrayGsE(["turn-around", "go-forward", "backup"], 3);
  const observations = new _M0TPB5ArrayGsE(["see-lrv", "see-mrv", "see-nothing", "docked-lrv", "docked-mrv"], 5);
  const start = new _M0TPB5ArrayGdE([0, 0, 0.5, 0.5, 0, 0, 0, 0], 8);
  const transitions = _M0MPC15array5Array4makeGdE(192, 0);
  const observations_prob = _M0MPC15array5Array4makeGdE(120, 0);
  const rewards = _M0MPC15array5Array4makeGdE(24, -0.1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 0, 5, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 1, 7, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 2, 3, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 3, 2, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 4, 5, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 5, 4, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 6, 7, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 0, 7, 6, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 0, 0, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 1, 1, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 2, 4, 0.85);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 2, 2, 0.15);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 3, 6, 0.85);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 3, 3, 0.15);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 4, 4, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 5, 3, 0.9);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 5, 5, 0.1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 6, 6, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 7, 2, 0.9);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 1, 7, 7, 0.1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 0, 0, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 1, 1, 1);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 2, 3, 0.4);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 2, 2, 0.6);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 3, 2, 0.4);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 3, 3, 0.6);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 4, 2, 0.7);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 4, 4, 0.3);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 5, 0, 0.85);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 5, 5, 0.15);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 6, 3, 0.7);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 6, 6, 0.3);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 7, 1, 0.85);
  _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__tS2479(transitions, 2, 7, 7, 0.15);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < 3) {
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 0, 3, 0.95);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 0, 2, 0.05);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 1, 4, 0.95);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 1, 2, 0.05);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 2, 0, 0.75);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 2, 2, 0.25);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 3, 1, 0.75);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 3, 2, 0.25);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 4, 0, 0.9);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 4, 2, 0.1);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 5, 2, 0.9);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 5, 1, 0.1);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 6, 1, 0.9);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 6, 2, 0.1);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 7, 2, 0.9);
      _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einnerN6set__oS2480(observations_prob, a, 7, 0, 0.1);
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (12 >= rewards.len) {
    $panic();
  }
  rewards.buf[12] = -3;
  if (14 >= rewards.len) {
    $panic();
  }
  rewards.buf[14] = -3;
  if (21 >= rewards.len) {
    $panic();
  }
  rewards.buf[21] = 4;
  if (23 >= rewards.len) {
    $panic();
  }
  rewards.buf[23] = 10;
  return new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp("shuttle", states, actions, observations, discount, start, transitions, observations_prob, rewards);
}
function _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN10move__fromS2505(coords, s, dir) {
  if (s < 0 || s >= coords.len) {
    $panic();
  }
  const _bind = coords.buf[s];
  const _x = _bind._0;
  const _y = _bind._1;
  let nx;
  let ny;
  _L: {
    switch (dir) {
      case 0: {
        nx = _x;
        ny = _y + 1 | 0;
        break _L;
      }
      case 1: {
        nx = _x + 1 | 0;
        ny = _y;
        break _L;
      }
      case 2: {
        nx = _x;
        ny = _y - 1 | 0;
        break _L;
      }
      default: {
        nx = _x - 1 | 0;
        ny = _y;
        break _L;
      }
    }
  }
  let idx;
  let _return_value;
  _L$2: {
    _L$3: {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < coords.len) {
          if (i < 0 || i >= coords.len) {
            $panic();
          }
          const _bind$2 = coords.buf[i];
          const _cx = _bind$2._0;
          const _cy = _bind$2._1;
          if (_cx === nx && _cy === ny) {
            _return_value = i;
            break _L$3;
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      idx = -1;
      break _L$2;
    }
    idx = _return_value;
  }
  return idx >= 0 ? idx : s;
}
function _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einner(discount, step_cost) {
  const coords = new _M0TPB5ArrayGUiiEE([_M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2506, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2507, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2508, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2509, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2510, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2511, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2512, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2513, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2514, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2515, _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN5tupleS2516], 11);
  const states = new _M0TPB5ArrayGsE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < coords.len) {
      if (i < 0 || i >= coords.len) {
        $panic();
      }
      const _bind = coords.buf[i];
      const _x = _bind._0;
      const _y = _bind._1;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "c";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _x);
      const _p$2 = "_";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _y);
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(states, _string_builder.val);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const actions = new _M0TPB5ArrayGsE(["north", "east", "south", "west"], 4);
  const observations = new _M0TPB5ArrayGsE(["wall-sw", "wall-ns", "wall-ew", "wall-nw", "wall-n", "beacon"], 6);
  const start = _M0MPC15array5Array4makeGdE(11, 0);
  let _tmp$2 = 0;
  while (true) {
    const s = _tmp$2;
    if (s < 11) {
      if (s !== 10 && s !== 6) {
        if (s < 0 || s >= start.len) {
          $panic();
        }
        start.buf[s] = 0.111111111111111105;
      }
      _tmp$2 = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const transitions = _M0MPC15array5Array4makeGdE(484, 0);
  const observations_prob = _M0MPC15array5Array4makeGdE(264, 0);
  const rewards = _M0MPC15array5Array4makeGdE(44, step_cost);
  let _tmp$3 = 0;
  while (true) {
    const a = _tmp$3;
    if (a < 4) {
      let _tmp$4 = 0;
      while (true) {
        const s = _tmp$4;
        if (s < 11) {
          const base = (Math.imul(Math.imul(a, 11) | 0, 11) | 0) + (Math.imul(s, 11) | 0) | 0;
          if (s === 10 || s === 6) {
            const _bind = (Math.imul(a, 11) | 0) + s | 0;
            const _bind$2 = s === 10 ? 1 : -1;
            if (_bind < 0 || _bind >= rewards.len) {
              $panic();
            }
            rewards.buf[_bind] = _bind$2;
            let _tmp$5 = 0;
            while (true) {
              const sp = _tmp$5;
              if (sp < 11) {
                if (sp !== 10 && sp !== 6) {
                  const _bind$3 = base + sp | 0;
                  if (_bind$3 < 0 || _bind$3 >= transitions.len) {
                    $panic();
                  }
                  transitions.buf[_bind$3] = 0.111111111111111105;
                }
                _tmp$5 = sp + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            const _bind = (Math.imul(a, 11) | 0) + s | 0;
            if (_bind < 0 || _bind >= rewards.len) {
              $panic();
            }
            rewards.buf[_bind] = step_cost;
            const left_dir = (a + 3 | 0) % 4 | 0;
            const right_dir = (a + 1 | 0) % 4 | 0;
            const s_fwd = _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN10move__fromS2505(coords, s, a);
            const s_left = _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN10move__fromS2505(coords, s, left_dir);
            const s_right = _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einnerN10move__fromS2505(coords, s, right_dir);
            const _bind$2 = base + s_fwd | 0;
            const _bind$3 = base + s_fwd | 0;
            if (_bind$3 < 0 || _bind$3 >= transitions.len) {
              $panic();
            }
            const _bind$4 = transitions.buf[_bind$3] + 0.8;
            if (_bind$2 < 0 || _bind$2 >= transitions.len) {
              $panic();
            }
            transitions.buf[_bind$2] = _bind$4;
            const _bind$5 = base + s_left | 0;
            const _bind$6 = base + s_left | 0;
            if (_bind$6 < 0 || _bind$6 >= transitions.len) {
              $panic();
            }
            const _bind$7 = transitions.buf[_bind$6] + 0.1;
            if (_bind$5 < 0 || _bind$5 >= transitions.len) {
              $panic();
            }
            transitions.buf[_bind$5] = _bind$7;
            const _bind$8 = base + s_right | 0;
            const _bind$9 = base + s_right | 0;
            if (_bind$9 < 0 || _bind$9 >= transitions.len) {
              $panic();
            }
            const _bind$10 = transitions.buf[_bind$9] + 0.1;
            if (_bind$8 < 0 || _bind$8 >= transitions.len) {
              $panic();
            }
            transitions.buf[_bind$8] = _bind$10;
          }
          _tmp$4 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$3 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let primary_obs_buf = [0, 1, 1, 0, 2, 2, 5, 3, 4, 4, 5];
  let primary_obs_len = 11;
  let _tmp$4 = 0;
  while (true) {
    const a = _tmp$4;
    if (a < 4) {
      let _tmp$5 = 0;
      while (true) {
        const sp = _tmp$5;
        if (sp < 11) {
          if (sp < 0 || sp >= primary_obs_len) {
            $panic();
          }
          const po = primary_obs_buf[sp];
          let _tmp$6 = 0;
          while (true) {
            const o = _tmp$6;
            if (o < 6) {
              const _bind = ((Math.imul(Math.imul(a, 11) | 0, 6) | 0) + (Math.imul(sp, 6) | 0) | 0) + o | 0;
              const _bind$2 = o === po ? 0.85 : 0.03;
              if (_bind < 0 || _bind >= observations_prob.len) {
                $panic();
              }
              observations_prob.buf[_bind] = _bind$2;
              _tmp$6 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$5 = sp + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$4 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP414muziyongshixin9moonpomdp3src5model5Pomdp("maze-4x3", states, actions, observations, discount, start, transitions, observations_prob, rewards);
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha19point__backup__fast(pomdp, belief, projs) {
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  let best_action = 0;
  let best_vec = _M0MPC15array5Array4makeGdE(n, 0);
  let best_val = -1e+300;
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      const acc = _M0MPC15array5Array4makeGdE(n, 0);
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < n) {
          const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, s, a);
          if (s < 0 || s >= acc.len) {
            $panic();
          }
          acc.buf[s] = _bind;
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const o = _tmp$3;
        if (o < k) {
          if (a < 0 || a >= projs.len) {
            $panic();
          }
          const _bind = projs.buf[a];
          if (o < 0 || o >= _bind.len) {
            $panic();
          }
          const candidates = _bind.buf[o];
          let best_idx = 0;
          if (0 >= candidates.len) {
            $panic();
          }
          let best_score = _M0MP414muziyongshixin9moonpomdp3src5model6Belief3dot(belief, candidates.buf[0]);
          let _tmp$4 = 1;
          while (true) {
            const i = _tmp$4;
            if (i < candidates.len) {
              if (i < 0 || i >= candidates.len) {
                $panic();
              }
              const sc = _M0MP414muziyongshixin9moonpomdp3src5model6Belief3dot(belief, candidates.buf[i]);
              if (sc > best_score) {
                best_score = sc;
                best_idx = i;
              }
              _tmp$4 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$2 = best_idx;
          if (_bind$2 < 0 || _bind$2 >= candidates.len) {
            $panic();
          }
          const chosen = candidates.buf[_bind$2];
          let _tmp$5 = 0;
          while (true) {
            const s = _tmp$5;
            if (s < n) {
              if (s < 0 || s >= acc.len) {
                $panic();
              }
              const _tmp$6 = acc.buf[s];
              if (s < 0 || s >= chosen.len) {
                $panic();
              }
              const _bind$3 = _tmp$6 + chosen.buf[s];
              if (s < 0 || s >= acc.len) {
                $panic();
              }
              acc.buf[s] = _bind$3;
              _tmp$5 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$3 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const val = _M0MP414muziyongshixin9moonpomdp3src5model6Belief3dot(belief, acc);
      if (val > best_val) {
        best_val = val;
        best_action = a;
        best_vec = acc;
      }
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP414muziyongshixin9moonpomdp3src5alpha11AlphaVector(best_action, best_vec);
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector28dominates__pointwise_2einner(self, other, tol) {
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < self.values.len) {
      const _bind = self.values;
      if (s < 0 || s >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[s] + tol;
      const _bind$2 = other.values;
      if (s < 0 || s >= _bind$2.len) {
        $panic();
      }
      if (_tmp$2 < _bind$2.buf[s]) {
        return false;
      }
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(self, belief) {
  return _M0MP414muziyongshixin9moonpomdp3src5model6Belief3dot(belief, self.values);
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha21find__witness_2einner(candidate, against, tol) {
  const n = candidate.values.len;
  const m = against.len;
  if (m === 0) {
    const p = 1 / (n + 0);
    return new _M0TP414muziyongshixin9moonpomdp3src5alpha7Witness(1, _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(_M0MPC15array5Array4makeGdE(n, p)));
  }
  if (n === 1) {
    let min_margin = 1e+300;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < m) {
        const _bind = candidate.values;
        if (0 >= _bind.len) {
          $panic();
        }
        const _tmp$2 = _bind.buf[0];
        if (i < 0 || i >= against.len) {
          $panic();
        }
        const _bind$2 = against.buf[i].values;
        if (0 >= _bind$2.len) {
          $panic();
        }
        const diff = _tmp$2 - _bind$2.buf[0];
        if (diff < min_margin) {
          min_margin = diff;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (min_margin > tol) {
      return new _M0TP414muziyongshixin9moonpomdp3src5alpha7Witness(min_margin, _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(new _M0TPB5ArrayGdE([1], 1)));
    } else {
      return undefined;
    }
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < m) {
      if (i < 0 || i >= against.len) {
        $panic();
      }
      if (_M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector28dominates__pointwise_2einner(against.buf[i], candidate, tol)) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let max_diff = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < m) {
      let _tmp$3 = 0;
      while (true) {
        const s = _tmp$3;
        if (s < n) {
          if (i < 0 || i >= against.len) {
            $panic();
          }
          const _bind = against.buf[i].values;
          if (s < 0 || s >= _bind.len) {
            $panic();
          }
          const _tmp$4 = _bind.buf[s];
          const _bind$2 = candidate.values;
          if (s < 0 || s >= _bind$2.len) {
            $panic();
          }
          const _p = _tmp$4 - _bind$2.buf[s];
          const d = _p < 0 ? -_p : _p;
          if (d > max_diff) {
            max_diff = d;
          }
          _tmp$3 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const shift = 1 + max_diff;
  const d = n - 1 | 0;
  const num_rows = m + 1 | 0;
  const num_vars = (d + 1 | 0) + num_rows | 0;
  const cols = num_vars + 1 | 0;
  const tab = _M0MPC15array5Array4makeGdE(Math.imul(num_rows + 1 | 0, cols) | 0, 0);
  const basis = _M0MPC15array5Array4makeGiE(num_rows, 0);
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < m) {
      if (i < 0 || i >= against.len) {
        $panic();
      }
      const u = against.buf[i].values;
      if (0 >= u.len) {
        $panic();
      }
      const _tmp$4 = u.buf[0];
      const _bind = candidate.values;
      if (0 >= _bind.len) {
        $panic();
      }
      const diff0 = _tmp$4 - _bind.buf[0];
      const row_off = Math.imul(i, cols) | 0;
      let _tmp$5 = 0;
      while (true) {
        const j = _tmp$5;
        if (j < d) {
          const _bind$2 = j + 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= u.len) {
            $panic();
          }
          const _tmp$6 = u.buf[_bind$2];
          const _bind$3 = candidate.values;
          const _bind$4 = j + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
            $panic();
          }
          const diff_j = _tmp$6 - _bind$3.buf[_bind$4];
          const _bind$5 = row_off + j | 0;
          const _bind$6 = diff_j - diff0;
          if (_bind$5 < 0 || _bind$5 >= tab.len) {
            $panic();
          }
          tab.buf[_bind$5] = _bind$6;
          _tmp$5 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$2 = row_off + d | 0;
      if (_bind$2 < 0 || _bind$2 >= tab.len) {
        $panic();
      }
      tab.buf[_bind$2] = 1;
      const _bind$3 = row_off + ((d + 1 | 0) + i | 0) | 0;
      if (_bind$3 < 0 || _bind$3 >= tab.len) {
        $panic();
      }
      tab.buf[_bind$3] = 1;
      const _bind$4 = row_off + num_vars | 0;
      const _bind$5 = shift - diff0;
      if (_bind$4 < 0 || _bind$4 >= tab.len) {
        $panic();
      }
      tab.buf[_bind$4] = _bind$5;
      const _bind$6 = (d + 1 | 0) + i | 0;
      if (i < 0 || i >= basis.len) {
        $panic();
      }
      basis.buf[i] = _bind$6;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const simplex_off = Math.imul(m, cols) | 0;
  let _tmp$4 = 0;
  while (true) {
    const j = _tmp$4;
    if (j < d) {
      const _bind = simplex_off + j | 0;
      if (_bind < 0 || _bind >= tab.len) {
        $panic();
      }
      tab.buf[_bind] = 1;
      _tmp$4 = j + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = simplex_off + ((d + 1 | 0) + m | 0) | 0;
  if (_bind < 0 || _bind >= tab.len) {
    $panic();
  }
  tab.buf[_bind] = 1;
  const _bind$2 = simplex_off + num_vars | 0;
  if (_bind$2 < 0 || _bind$2 >= tab.len) {
    $panic();
  }
  tab.buf[_bind$2] = 1;
  const _bind$3 = (d + 1 | 0) + m | 0;
  if (m < 0 || m >= basis.len) {
    $panic();
  }
  basis.buf[m] = _bind$3;
  const obj_off = Math.imul(num_rows, cols) | 0;
  const _bind$4 = obj_off + d | 0;
  if (_bind$4 < 0 || _bind$4 >= tab.len) {
    $panic();
  }
  tab.buf[_bind$4] = -1;
  const max_pivots = Math.imul((num_rows + num_vars | 0) + 4 | 0, 20) | 0;
  let _tmp$5 = 0;
  while (true) {
    const _iter = _tmp$5;
    if (_iter < max_pivots) {
      let enter = -1;
      let _tmp$6 = 0;
      while (true) {
        const c = _tmp$6;
        if (c < num_vars) {
          const _bind$5 = obj_off + c | 0;
          if (_bind$5 < 0 || _bind$5 >= tab.len) {
            $panic();
          }
          if (tab.buf[_bind$5] < -1e-11) {
            enter = c;
            break;
          }
          _tmp$6 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (enter < 0) {
        break;
      }
      let leave = -1;
      let best_ratio = 1e+300;
      let _tmp$7 = 0;
      while (true) {
        const r = _tmp$7;
        if (r < num_rows) {
          const _bind$5 = (Math.imul(r, cols) | 0) + enter | 0;
          if (_bind$5 < 0 || _bind$5 >= tab.len) {
            $panic();
          }
          const a_re = tab.buf[_bind$5];
          if (a_re > 1e-11) {
            const _bind$6 = (Math.imul(r, cols) | 0) + num_vars | 0;
            if (_bind$6 < 0 || _bind$6 >= tab.len) {
              $panic();
            }
            const rhs = tab.buf[_bind$6];
            const ratio = rhs <= 0 ? 0 : rhs / a_re;
            let _tmp$8;
            if (leave < 0) {
              _tmp$8 = true;
            } else {
              let _tmp$9;
              if (ratio < best_ratio - 1e-12) {
                _tmp$9 = true;
              } else {
                let _tmp$10;
                const _p = ratio - best_ratio;
                if ((_p < 0 ? -_p : _p) <= 1e-12) {
                  if (r < 0 || r >= basis.len) {
                    $panic();
                  }
                  const _tmp$11 = basis.buf[r];
                  const _bind$7 = leave;
                  if (_bind$7 < 0 || _bind$7 >= basis.len) {
                    $panic();
                  }
                  _tmp$10 = _tmp$11 < basis.buf[_bind$7];
                } else {
                  _tmp$10 = false;
                }
                _tmp$9 = _tmp$10;
              }
              _tmp$8 = _tmp$9;
            }
            if (_tmp$8) {
              best_ratio = ratio;
              leave = r;
            }
          }
          _tmp$7 = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (leave < 0) {
        break;
      }
      const leave_off = Math.imul(leave, cols) | 0;
      const _bind$5 = leave_off + enter | 0;
      if (_bind$5 < 0 || _bind$5 >= tab.len) {
        $panic();
      }
      const piv = tab.buf[_bind$5];
      let _tmp$8 = 0;
      while (true) {
        const c = _tmp$8;
        if (c < cols) {
          const _bind$6 = leave_off + c | 0;
          const _bind$7 = leave_off + c | 0;
          if (_bind$7 < 0 || _bind$7 >= tab.len) {
            $panic();
          }
          const _bind$8 = tab.buf[_bind$7] / piv;
          if (_bind$6 < 0 || _bind$6 >= tab.len) {
            $panic();
          }
          tab.buf[_bind$6] = _bind$8;
          _tmp$8 = c + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$9 = 0;
      while (true) {
        const r = _tmp$9;
        if (r <= num_rows) {
          _L: {
            if (r === leave) {
              break _L;
            }
            const r_off = Math.imul(r, cols) | 0;
            const _bind$6 = r_off + enter | 0;
            if (_bind$6 < 0 || _bind$6 >= tab.len) {
              $panic();
            }
            const factor = tab.buf[_bind$6];
            if ((factor < 0 ? -factor : factor) > 1e-15) {
              let _tmp$10 = 0;
              while (true) {
                const c = _tmp$10;
                if (c < cols) {
                  const _bind$7 = r_off + c | 0;
                  const _bind$8 = r_off + c | 0;
                  if (_bind$8 < 0 || _bind$8 >= tab.len) {
                    $panic();
                  }
                  const _tmp$11 = tab.buf[_bind$8];
                  const _bind$9 = leave_off + c | 0;
                  if (_bind$9 < 0 || _bind$9 >= tab.len) {
                    $panic();
                  }
                  const _bind$10 = _tmp$11 - factor * tab.buf[_bind$9];
                  if (_bind$7 < 0 || _bind$7 >= tab.len) {
                    $panic();
                  }
                  tab.buf[_bind$7] = _bind$10;
                  _tmp$10 = c + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const _bind$7 = r_off + enter | 0;
              if (_bind$7 < 0 || _bind$7 >= tab.len) {
                $panic();
              }
              tab.buf[_bind$7] = 0;
            }
            break _L;
          }
          _tmp$9 = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind$6 = leave;
      const _bind$7 = enter;
      if (_bind$6 < 0 || _bind$6 >= basis.len) {
        $panic();
      }
      basis.buf[_bind$6] = _bind$7;
      _tmp$5 = _iter + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const probs = _M0MPC15array5Array4makeGdE(n, 0);
  let sum_tail = 0;
  let _tmp$6 = 0;
  while (true) {
    const r = _tmp$6;
    if (r < num_rows) {
      if (r < 0 || r >= basis.len) {
        $panic();
      }
      const v_idx = basis.buf[r];
      if (v_idx < d) {
        const _bind$5 = (Math.imul(r, cols) | 0) + num_vars | 0;
        if (_bind$5 < 0 || _bind$5 >= tab.len) {
          $panic();
        }
        const val = tab.buf[_bind$5];
        const clean = val < 0 ? 0 : val;
        const _bind$6 = v_idx + 1 | 0;
        if (_bind$6 < 0 || _bind$6 >= probs.len) {
          $panic();
        }
        probs.buf[_bind$6] = clean;
        sum_tail = sum_tail + clean;
      }
      _tmp$6 = r + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = 1 - sum_tail < 0 ? 0 : 1 - sum_tail;
  if (0 >= probs.len) {
    $panic();
  }
  probs.buf[0] = _bind$5;
  let norm = 0;
  let _tmp$7 = 0;
  while (true) {
    const s = _tmp$7;
    if (s < n) {
      const _tmp$8 = norm;
      if (s < 0 || s >= probs.len) {
        $panic();
      }
      norm = _tmp$8 + probs.buf[s];
      _tmp$7 = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (norm > 0) {
    let _tmp$8 = 0;
    while (true) {
      const s = _tmp$8;
      if (s < n) {
        if (s < 0 || s >= probs.len) {
          $panic();
        }
        const _bind$6 = probs.buf[s] / norm;
        if (s < 0 || s >= probs.len) {
          $panic();
        }
        probs.buf[s] = _bind$6;
        _tmp$8 = s + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  } else {
    if (0 >= probs.len) {
      $panic();
    }
    probs.buf[0] = 1;
  }
  const belief = _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(probs);
  const cand_val = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(candidate, belief);
  let verified_margin = 1e+300;
  let _tmp$8 = 0;
  while (true) {
    const i = _tmp$8;
    if (i < m) {
      if (i < 0 || i >= against.len) {
        $panic();
      }
      const margin = cand_val - _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(against.buf[i], belief);
      if (margin < verified_margin) {
        verified_margin = margin;
      }
      _tmp$8 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return verified_margin > tol ? new _M0TP414muziyongshixin9moonpomdp3src5alpha7Witness(verified_margin, belief) : undefined;
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha12lex__greater(a, b) {
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < a.values.len) {
      const _bind = a.values;
      if (s < 0 || s >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[s];
      const _bind$2 = b.values;
      if (s < 0 || s >= _bind$2.len) {
        $panic();
      }
      if (_tmp$2 > _bind$2.buf[s] + 1e-12) {
        return true;
      }
      const _bind$3 = b.values;
      if (s < 0 || s >= _bind$3.len) {
        $panic();
      }
      const _tmp$3 = _bind$3.buf[s];
      const _bind$4 = a.values;
      if (s < 0 || s >= _bind$4.len) {
        $panic();
      }
      if (_tmp$3 > _bind$4.buf[s] + 1e-12) {
        return false;
      }
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return a.action < b.action;
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha24prune__pointwise_2einner(vectors, tol) {
  const k = vectors.len;
  const kept = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  const removed = _M0MPC15array5Array4makeGbE(k, false);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < k) {
      _L: {
        if (i < 0 || i >= removed.len) {
          $panic();
        }
        if (removed.buf[i]) {
          break _L;
        }
        let _tmp$2 = i + 1 | 0;
        while (true) {
          const j = _tmp$2;
          if (j < k) {
            _L$2: {
              if (j < 0 || j >= removed.len) {
                $panic();
              }
              if (removed.buf[j]) {
                break _L$2;
              }
              if (i < 0 || i >= vectors.len) {
                $panic();
              }
              const _tmp$3 = vectors.buf[i];
              if (j < 0 || j >= vectors.len) {
                $panic();
              }
              if (_M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector28dominates__pointwise_2einner(_tmp$3, vectors.buf[j], tol)) {
                if (j < 0 || j >= removed.len) {
                  $panic();
                }
                removed.buf[j] = true;
              } else {
                if (j < 0 || j >= vectors.len) {
                  $panic();
                }
                const _tmp$4 = vectors.buf[j];
                if (i < 0 || i >= vectors.len) {
                  $panic();
                }
                if (_M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector28dominates__pointwise_2einner(_tmp$4, vectors.buf[i], tol)) {
                  if (i < 0 || i >= removed.len) {
                    $panic();
                  }
                  removed.buf[i] = true;
                  break;
                }
              }
              break _L$2;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (i < 0 || i >= removed.len) {
          $panic();
        }
        if (!removed.buf[i]) {
          if (i < 0 || i >= vectors.len) {
            $panic();
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(kept, vectors.buf[i]);
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return kept;
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(vectors, tol) {
  const work = _M0FP414muziyongshixin9moonpomdp3src5alpha24prune__pointwise_2einner(vectors, tol * 0.1);
  if (work.len <= 1) {
    return work;
  }
  if (0 >= work.len) {
    $panic();
  }
  const n = work.buf[0].values.len;
  const parsimonious = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  const active = _M0MPC15array5Array4makeGbE(work.len, true);
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      let best_idx = -1;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < work.len) {
          _L: {
            if (i < 0 || i >= active.len) {
              $panic();
            }
            if (!active.buf[i]) {
              break _L;
            }
            let _tmp$3;
            if (best_idx < 0) {
              _tmp$3 = true;
            } else {
              let _tmp$4;
              if (i < 0 || i >= work.len) {
                $panic();
              }
              const _bind = work.buf[i].values;
              if (s < 0 || s >= _bind.len) {
                $panic();
              }
              const _tmp$5 = _bind.buf[s];
              const _bind$2 = best_idx;
              if (_bind$2 < 0 || _bind$2 >= work.len) {
                $panic();
              }
              const _bind$3 = work.buf[_bind$2].values;
              if (s < 0 || s >= _bind$3.len) {
                $panic();
              }
              if (_tmp$5 > _bind$3.buf[s] + 1e-12) {
                _tmp$4 = true;
              } else {
                let _tmp$6;
                if (i < 0 || i >= work.len) {
                  $panic();
                }
                const _bind$4 = work.buf[i].values;
                if (s < 0 || s >= _bind$4.len) {
                  $panic();
                }
                const _tmp$7 = _bind$4.buf[s];
                const _bind$5 = best_idx;
                if (_bind$5 < 0 || _bind$5 >= work.len) {
                  $panic();
                }
                const _bind$6 = work.buf[_bind$5].values;
                if (s < 0 || s >= _bind$6.len) {
                  $panic();
                }
                const _p = _tmp$7 - _bind$6.buf[s];
                if ((_p < 0 ? -_p : _p) <= 1e-12) {
                  if (i < 0 || i >= work.len) {
                    $panic();
                  }
                  const _tmp$8 = work.buf[i];
                  const _bind$7 = best_idx;
                  if (_bind$7 < 0 || _bind$7 >= work.len) {
                    $panic();
                  }
                  _tmp$6 = _M0FP414muziyongshixin9moonpomdp3src5alpha12lex__greater(_tmp$8, work.buf[_bind$7]);
                } else {
                  _tmp$6 = false;
                }
                _tmp$4 = _tmp$6;
              }
              _tmp$3 = _tmp$4;
            }
            if (_tmp$3) {
              best_idx = i;
            }
            break _L;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (best_idx >= 0) {
        const _bind = best_idx;
        if (_bind < 0 || _bind >= active.len) {
          $panic();
        }
        active.buf[_bind] = false;
        const _bind$2 = best_idx;
        if (_bind$2 < 0 || _bind$2 >= work.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(parsimonious, work.buf[_bind$2]);
      }
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let idx = 0;
  while (true) {
    if (idx < work.len) {
      const _bind = idx;
      if (_bind < 0 || _bind >= active.len) {
        $panic();
      }
      if (!active.buf[_bind]) {
        idx = idx + 1 | 0;
        continue;
      }
      const _bind$2 = idx;
      if (_bind$2 < 0 || _bind$2 >= work.len) {
        $panic();
      }
      const _bind$3 = _M0FP414muziyongshixin9moonpomdp3src5alpha21find__witness_2einner(work.buf[_bind$2], parsimonious, tol);
      if (_bind$3 === undefined) {
        const _bind$4 = idx;
        if (_bind$4 < 0 || _bind$4 >= active.len) {
          $panic();
        }
        active.buf[_bind$4] = false;
        idx = idx + 1 | 0;
      } else {
        const _Some = _bind$3;
        const _w = _Some;
        let best_i = idx;
        const _bind$4 = idx;
        if (_bind$4 < 0 || _bind$4 >= work.len) {
          $panic();
        }
        let best_v = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(work.buf[_bind$4], _w.belief);
        let _tmp$2 = 0;
        while (true) {
          const j = _tmp$2;
          if (j < work.len) {
            _L: {
              if (j < 0 || j >= active.len) {
                $panic();
              }
              if (!active.buf[j]) {
                break _L;
              }
              if (j < 0 || j >= work.len) {
                $panic();
              }
              const v = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(work.buf[j], _w.belief);
              let _tmp$3;
              if (v > best_v + 1e-12) {
                _tmp$3 = true;
              } else {
                let _tmp$4;
                const _p = v - best_v;
                if ((_p < 0 ? -_p : _p) <= 1e-12) {
                  if (j < 0 || j >= work.len) {
                    $panic();
                  }
                  const _tmp$5 = work.buf[j];
                  const _bind$5 = best_i;
                  if (_bind$5 < 0 || _bind$5 >= work.len) {
                    $panic();
                  }
                  _tmp$4 = _M0FP414muziyongshixin9moonpomdp3src5alpha12lex__greater(_tmp$5, work.buf[_bind$5]);
                } else {
                  _tmp$4 = false;
                }
                _tmp$3 = _tmp$4;
              }
              if (_tmp$3) {
                best_v = v;
                best_i = j;
              }
              break _L;
            }
            _tmp$2 = j + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind$5 = best_i;
        if (_bind$5 < 0 || _bind$5 >= active.len) {
          $panic();
        }
        active.buf[_bind$5] = false;
        const _bind$6 = best_i;
        if (_bind$6 < 0 || _bind$6 >= work.len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(parsimonious, work.buf[_bind$6]);
        if (best_i === idx) {
          idx = idx + 1 | 0;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return parsimonious;
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha26extract__witnesses_2einner(set, tol) {
  const result = new _M0TPB5ArrayGUiRP414muziyongshixin9moonpomdp3src5alpha7WitnessEE([], 0);
  const k = set.vectors.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < k) {
      const others = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < k) {
          if (j !== i) {
            const _bind = set.vectors;
            if (j < 0 || j >= _bind.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(others, _bind.buf[j]);
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = set.vectors;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const _bind$2 = _M0FP414muziyongshixin9moonpomdp3src5alpha21find__witness_2einner(_bind.buf[i], others, tol);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _w = _Some;
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(result, { _0: i, _1: _w });
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(action, values) {
  return new _M0TP414muziyongshixin9moonpomdp3src5alpha11AlphaVector(action, values);
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector10linf__diff(self, other) {
  let best = 0;
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < self.values.len) {
      const _bind = self.values;
      if (s < 0 || s >= _bind.len) {
        $panic();
      }
      const _tmp$2 = _bind.buf[s];
      const _bind$2 = other.values;
      if (s < 0 || s >= _bind$2.len) {
        $panic();
      }
      const _p = _tmp$2 - _bind$2.buf[s];
      const d = _p < 0 ? -_p : _p;
      if (d > best) {
        best = d;
      }
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(vectors) {
  return new _M0TP414muziyongshixin9moonpomdp3src5alpha8AlphaSet(vectors);
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(self, belief) {
  let best_idx = 0;
  const _bind = self.vectors;
  if (0 >= _bind.len) {
    $panic();
  }
  let best_val = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(_bind.buf[0], belief);
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < self.vectors.len) {
      const _bind$2 = self.vectors;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const v = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(_bind$2.buf[i], belief);
      if (v > best_val) {
        best_val = v;
        best_idx = i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _tmp$2 = best_val;
  const _bind$2 = self.vectors;
  const _bind$3 = best_idx;
  if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
    $panic();
  }
  return { _0: _tmp$2, _1: _bind$2.buf[_bind$3].action, _2: best_idx };
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(self, belief) {
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(self, belief);
  return _bind._0;
}
function _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet12best__action(self, belief) {
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(self, belief);
  return _bind._1;
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha13back__project(pomdp, action, obs, alpha) {
  const n = pomdp.states.len;
  const gamma = pomdp.discount;
  const out = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      let acc = 0;
      let _tmp$2 = 0;
      while (true) {
        const sp = _tmp$2;
        if (sp < n) {
          _L: {
            const tp = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(pomdp, s, action, sp);
            if (tp === 0) {
              break _L;
            }
            const op = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(pomdp, action, sp, obs);
            if (op !== 0) {
              const _tmp$3 = acc;
              const _tmp$4 = tp * op;
              const _bind = alpha.values;
              if (sp < 0 || sp >= _bind.len) {
                $panic();
              }
              acc = _tmp$3 + _tmp$4 * _bind.buf[sp];
            }
            break _L;
          }
          _tmp$2 = sp + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = gamma * acc;
      if (s < 0 || s >= out.len) {
        $panic();
      }
      out.buf[s] = _bind;
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP414muziyongshixin9moonpomdp3src5alpha23precompute__projections(pomdp, gamma_set) {
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  const nv = gamma_set.vectors.len;
  const projs = new _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE([], 0);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      const by_o = new _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGdEEE([], 0);
      let _tmp$2 = 0;
      while (true) {
        const o = _tmp$2;
        if (o < k) {
          const by_i = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
          let _tmp$3 = 0;
          while (true) {
            const i = _tmp$3;
            if (i < nv) {
              const _bind = gamma_set.vectors;
              if (i < 0 || i >= _bind.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(by_i, _M0FP414muziyongshixin9moonpomdp3src5alpha13back__project(pomdp, a, o, _bind.buf[i]));
              _tmp$3 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(by_o, by_i);
          _tmp$2 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(projs, by_o);
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return projs;
}
function _M0FP414muziyongshixin9moonpomdp3src3mdp18compute__q__values(mdp, values) {
  const n = mdp.states.len;
  const m = mdp.actions.len;
  const gamma = mdp.discount;
  const q = _M0MPC15array5Array4makeGdE(Math.imul(m, n) | 0, 0);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < n) {
          let fut = 0;
          let _tmp$3 = 0;
          while (true) {
            const sp = _tmp$3;
            if (sp < n) {
              const p = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(mdp, s, a, sp);
              if (p !== 0) {
                const _tmp$4 = fut;
                if (sp < 0 || sp >= values.len) {
                  $panic();
                }
                fut = _tmp$4 + p * values.buf[sp];
              }
              _tmp$3 = sp + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind = (Math.imul(a, n) | 0) + s | 0;
          const _bind$2 = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(mdp, s, a) + gamma * fut;
          if (_bind < 0 || _bind >= q.len) {
            $panic();
          }
          q.buf[_bind] = _bind$2;
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return q;
}
function _M0FP414muziyongshixin9moonpomdp3src3mdp17bellman__residual(mdp, values) {
  const n = mdp.states.len;
  const m = mdp.actions.len;
  if (n === 0 || m === 0) {
    return 0;
  }
  const gamma = mdp.discount;
  let max_err = 0;
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      let best = 0;
      let _tmp$2 = 0;
      while (true) {
        const a = _tmp$2;
        if (a < m) {
          let fut = 0;
          let _tmp$3 = 0;
          while (true) {
            const sp = _tmp$3;
            if (sp < n) {
              const p = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(mdp, s, a, sp);
              if (p !== 0) {
                const _tmp$4 = fut;
                if (sp < 0 || sp >= values.len) {
                  $panic();
                }
                fut = _tmp$4 + p * values.buf[sp];
              }
              _tmp$3 = sp + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const q = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(mdp, s, a) + gamma * fut;
          if (a === 0 || (q !== q || q > best)) {
            best = q;
          }
          _tmp$2 = a + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$3 = best;
      if (s < 0 || s >= values.len) {
        $panic();
      }
      const _p = _tmp$3 - values.buf[s];
      const err = _p < 0 ? -_p : _p;
      if (err !== err) {
        return err;
      }
      if (err > max_err) {
        max_err = err;
      }
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return max_err;
}
function _M0FP414muziyongshixin9moonpomdp3src3mdp21solve__linear__system(mat, rhs, n) {
  const a = _M0MPC15array5Array4copyGdE(mat);
  const b = _M0MPC15array5Array4copyGdE(rhs);
  let _tmp = 0;
  while (true) {
    const col = _tmp;
    if (col < n) {
      let pivot_row = col;
      const _bind = (Math.imul(col, n) | 0) + col | 0;
      if (_bind < 0 || _bind >= a.len) {
        $panic();
      }
      const _p = a.buf[_bind];
      let pivot_abs = _p < 0 ? -_p : _p;
      let _tmp$2 = col + 1 | 0;
      while (true) {
        const row = _tmp$2;
        if (row < n) {
          const _bind$2 = (Math.imul(row, n) | 0) + col | 0;
          if (_bind$2 < 0 || _bind$2 >= a.len) {
            $panic();
          }
          const _p$2 = a.buf[_bind$2];
          const v = _p$2 < 0 ? -_p$2 : _p$2;
          if (v > pivot_abs) {
            pivot_abs = v;
            pivot_row = row;
          }
          _tmp$2 = row + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (pivot_abs < 1e-14) {
        return undefined;
      }
      if (pivot_row !== col) {
        let _tmp$3 = col;
        while (true) {
          const k = _tmp$3;
          if (k < n) {
            const _bind$2 = (Math.imul(col, n) | 0) + k | 0;
            if (_bind$2 < 0 || _bind$2 >= a.len) {
              $panic();
            }
            const tmp = a.buf[_bind$2];
            const _bind$3 = (Math.imul(col, n) | 0) + k | 0;
            const _bind$4 = (Math.imul(pivot_row, n) | 0) + k | 0;
            if (_bind$4 < 0 || _bind$4 >= a.len) {
              $panic();
            }
            const _bind$5 = a.buf[_bind$4];
            if (_bind$3 < 0 || _bind$3 >= a.len) {
              $panic();
            }
            a.buf[_bind$3] = _bind$5;
            const _bind$6 = (Math.imul(pivot_row, n) | 0) + k | 0;
            if (_bind$6 < 0 || _bind$6 >= a.len) {
              $panic();
            }
            a.buf[_bind$6] = tmp;
            _tmp$3 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (col < 0 || col >= b.len) {
          $panic();
        }
        const tmp_b = b.buf[col];
        const _bind$2 = pivot_row;
        if (_bind$2 < 0 || _bind$2 >= b.len) {
          $panic();
        }
        const _bind$3 = b.buf[_bind$2];
        if (col < 0 || col >= b.len) {
          $panic();
        }
        b.buf[col] = _bind$3;
        const _bind$4 = pivot_row;
        if (_bind$4 < 0 || _bind$4 >= b.len) {
          $panic();
        }
        b.buf[_bind$4] = tmp_b;
      }
      const _bind$2 = (Math.imul(col, n) | 0) + col | 0;
      if (_bind$2 < 0 || _bind$2 >= a.len) {
        $panic();
      }
      const diag = a.buf[_bind$2];
      let _tmp$3 = col + 1 | 0;
      while (true) {
        const row = _tmp$3;
        if (row < n) {
          _L: {
            const _bind$3 = (Math.imul(row, n) | 0) + col | 0;
            if (_bind$3 < 0 || _bind$3 >= a.len) {
              $panic();
            }
            const factor = a.buf[_bind$3] / diag;
            if (factor === 0) {
              break _L;
            }
            const _bind$4 = (Math.imul(row, n) | 0) + col | 0;
            if (_bind$4 < 0 || _bind$4 >= a.len) {
              $panic();
            }
            a.buf[_bind$4] = 0;
            let _tmp$4 = col + 1 | 0;
            while (true) {
              const k = _tmp$4;
              if (k < n) {
                const _bind$5 = (Math.imul(row, n) | 0) + k | 0;
                const _bind$6 = (Math.imul(row, n) | 0) + k | 0;
                if (_bind$6 < 0 || _bind$6 >= a.len) {
                  $panic();
                }
                const _tmp$5 = a.buf[_bind$6];
                const _bind$7 = (Math.imul(col, n) | 0) + k | 0;
                if (_bind$7 < 0 || _bind$7 >= a.len) {
                  $panic();
                }
                const _bind$8 = _tmp$5 - factor * a.buf[_bind$7];
                if (_bind$5 < 0 || _bind$5 >= a.len) {
                  $panic();
                }
                a.buf[_bind$5] = _bind$8;
                _tmp$4 = k + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            if (row < 0 || row >= b.len) {
              $panic();
            }
            const _tmp$5 = b.buf[row];
            if (col < 0 || col >= b.len) {
              $panic();
            }
            const _bind$5 = _tmp$5 - factor * b.buf[col];
            if (row < 0 || row >= b.len) {
              $panic();
            }
            b.buf[row] = _bind$5;
            break _L;
          }
          _tmp$3 = row + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = col + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const x = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp$2 = n - 1 | 0;
  while (true) {
    const row = _tmp$2;
    if (row >= 0) {
      if (row < 0 || row >= b.len) {
        $panic();
      }
      let sum = b.buf[row];
      let _tmp$3 = row + 1 | 0;
      while (true) {
        const k = _tmp$3;
        if (k < n) {
          const _tmp$4 = sum;
          const _bind = (Math.imul(row, n) | 0) + k | 0;
          if (_bind < 0 || _bind >= a.len) {
            $panic();
          }
          const _tmp$5 = a.buf[_bind];
          if (k < 0 || k >= x.len) {
            $panic();
          }
          sum = _tmp$4 - _tmp$5 * x.buf[k];
          _tmp$3 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$4 = sum;
      const _bind = (Math.imul(row, n) | 0) + row | 0;
      if (_bind < 0 || _bind >= a.len) {
        $panic();
      }
      const _bind$2 = _tmp$4 / a.buf[_bind];
      if (row < 0 || row >= x.len) {
        $panic();
      }
      x.buf[row] = _bind$2;
      _tmp$2 = row - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return x;
}
function _M0FP414muziyongshixin9moonpomdp3src3mdp24evaluate__policy_2einner(mdp, policy, tol, max_iters) {
  const n = mdp.states.len;
  const gamma = mdp.discount;
  const mat = _M0MPC15array5Array4makeGdE(Math.imul(n, n) | 0, 0);
  const rhs = _M0MPC15array5Array4makeGdE(n, 0);
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      if (s < 0 || s >= policy.len) {
        $panic();
      }
      const a = policy.buf[s];
      const _bind = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(mdp, s, a);
      if (s < 0 || s >= rhs.len) {
        $panic();
      }
      rhs.buf[s] = _bind;
      let _tmp$2 = 0;
      while (true) {
        const sp = _tmp$2;
        if (sp < n) {
          const diag = s === sp ? 1 : 0;
          const _bind$2 = (Math.imul(s, n) | 0) + sp | 0;
          const _bind$3 = diag - gamma * _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(mdp, s, a, sp);
          if (_bind$2 < 0 || _bind$2 >= mat.len) {
            $panic();
          }
          mat.buf[_bind$2] = _bind$3;
          _tmp$2 = sp + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0FP414muziyongshixin9moonpomdp3src3mdp21solve__linear__system(mat, rhs, n);
  if (_bind === undefined) {
    const v = _M0MPC15array5Array4makeGdE(n, 0);
    let _tmp$2 = 0;
    while (true) {
      const _it = _tmp$2;
      if (_it < max_iters) {
        let diff = 0;
        let _tmp$3 = 0;
        while (true) {
          const s = _tmp$3;
          if (s < n) {
            if (s < 0 || s >= policy.len) {
              $panic();
            }
            const a = policy.buf[s];
            let fut = 0;
            let _tmp$4 = 0;
            while (true) {
              const sp = _tmp$4;
              if (sp < n) {
                const _tmp$5 = fut;
                const _tmp$6 = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(mdp, s, a, sp);
                if (sp < 0 || sp >= v.len) {
                  $panic();
                }
                fut = _tmp$5 + _tmp$6 * v.buf[sp];
                _tmp$4 = sp + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const nv = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(mdp, s, a) + gamma * fut;
            if (s < 0 || s >= v.len) {
              $panic();
            }
            const _p = nv - v.buf[s];
            const d = _p < 0 ? -_p : _p;
            if (d > diff) {
              diff = d;
            }
            if (s < 0 || s >= v.len) {
              $panic();
            }
            v.buf[s] = nv;
            _tmp$3 = s + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (diff <= tol) {
          break;
        }
        _tmp$2 = _it + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return v;
  } else {
    const _Some = _bind;
    return _Some;
  }
}
function _M0FP414muziyongshixin9moonpomdp3src3mdp25policy__iteration_2einner(mdp, max_iters) {
  const n = mdp.states.len;
  const m = mdp.actions.len;
  const gamma = mdp.discount;
  const policy = _M0MPC15array5Array4makeGiE(n, 0);
  let values = _M0MPC15array5Array4makeGdE(n, 0);
  let iters = 0;
  let converged = false;
  let _tmp = 1;
  while (true) {
    const it = _tmp;
    if (it <= max_iters) {
      iters = it;
      values = _M0FP414muziyongshixin9moonpomdp3src3mdp24evaluate__policy_2einner(mdp, policy, 1e-11, 10000);
      let changed = false;
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < n) {
          if (s < 0 || s >= policy.len) {
            $panic();
          }
          const cur_a = policy.buf[s];
          let cur_q = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(mdp, s, cur_a);
          let _tmp$3 = 0;
          while (true) {
            const sp = _tmp$3;
            if (sp < n) {
              const _tmp$4 = cur_q;
              const _tmp$5 = gamma * _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(mdp, s, cur_a, sp);
              const _bind = values;
              if (sp < 0 || sp >= _bind.len) {
                $panic();
              }
              cur_q = _tmp$4 + _tmp$5 * _bind.buf[sp];
              _tmp$3 = sp + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let best_a = cur_a;
          let best_q = cur_q;
          let _tmp$4 = 0;
          while (true) {
            const a = _tmp$4;
            if (a < m) {
              let q = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp6reward(mdp, s, a);
              let _tmp$5 = 0;
              while (true) {
                const sp = _tmp$5;
                if (sp < n) {
                  const p = _M0MP414muziyongshixin9moonpomdp3src5model3Mdp10transition(mdp, s, a, sp);
                  if (p !== 0) {
                    const _tmp$6 = q;
                    const _tmp$7 = gamma * p;
                    const _bind = values;
                    if (sp < 0 || sp >= _bind.len) {
                      $panic();
                    }
                    q = _tmp$6 + _tmp$7 * _bind.buf[sp];
                  }
                  _tmp$5 = sp + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (q > best_q + 1e-12) {
                best_q = q;
                best_a = a;
              }
              _tmp$4 = a + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (best_a !== cur_a) {
            const _bind = best_a;
            if (s < 0 || s >= policy.len) {
              $panic();
            }
            policy.buf[s] = _bind;
            changed = true;
          }
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!changed) {
        converged = true;
        break;
      }
      _tmp = it + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const res = _M0FP414muziyongshixin9moonpomdp3src3mdp17bellman__residual(mdp, values);
  const q_values = _M0FP414muziyongshixin9moonpomdp3src3mdp18compute__q__values(mdp, values);
  return new _M0TP414muziyongshixin9moonpomdp3src3mdp11MdpSolution(values, q_values, policy, iters, res, converged);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver21dedup__alphas_2einner(vectors, tol) {
  const out = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < vectors.len) {
      if (i < 0 || i >= vectors.len) {
        $panic();
      }
      const v = vectors.buf[i];
      let dup = false;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < out.len) {
          let _tmp$3;
          if (j < 0 || j >= out.len) {
            $panic();
          }
          if (out.buf[j].action === v.action) {
            if (j < 0 || j >= out.len) {
              $panic();
            }
            _tmp$3 = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector10linf__diff(out.buf[j], v) <= tol;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            dup = true;
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!dup) {
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(out, v);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver16min__l1__to__set(candidate, beliefs) {
  let best = 1e+300;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < beliefs.len) {
      if (i < 0 || i >= beliefs.len) {
        $panic();
      }
      const d = _M0MP414muziyongshixin9moonpomdp3src5model6Belief12l1__distance(candidate, beliefs.buf[i]);
      if (d < best) {
        best = d;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver12solve__blind(pomdp) {
  const mdp = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp7to__mdp(pomdp);
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  const vecs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      const const_pol = _M0MPC15array5Array4makeGiE(n, a);
      const vals = _M0FP414muziyongshixin9moonpomdp3src3mdp24evaluate__policy_2einner(mdp, const_pol, 1e-11, 10000);
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(vecs, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(a, vals));
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const pruned = _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(vecs, 1e-08);
  const alpha_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(pruned);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _v0 = _bind._0;
  const _a0 = _bind._1;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution("Blind", alpha_set, 1, _v0, _a0, true, 0);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver11solve__qmdp(pomdp) {
  const mdp = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp7to__mdp(pomdp);
  const sol = _M0FP414muziyongshixin9moonpomdp3src3mdp25policy__iteration_2einner(mdp, 500);
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  const vecs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      const vals = _M0MPC15array5Array4makeGdE(n, 0);
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < n) {
          const _bind = sol.q_values;
          const _bind$2 = (Math.imul(a, n) | 0) + s | 0;
          if (_bind$2 < 0 || _bind$2 >= _bind.len) {
            $panic();
          }
          const _bind$3 = _bind.buf[_bind$2];
          if (s < 0 || s >= vals.len) {
            $panic();
          }
          vals.buf[s] = _bind$3;
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(vecs, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(a, vals));
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const alpha_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(vecs);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _v0 = _bind._0;
  const _a0 = _bind._1;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution("QMDP", alpha_set, sol.iterations, _v0, _a0, sol.converged, 0);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver18solve__fib_2einner(pomdp, tol, max_iters) {
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  const gamma = pomdp.discount;
  const qmdp = _M0FP414muziyongshixin9moonpomdp3src6solver11solve__qmdp(pomdp);
  const alphas = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      const _bind = qmdp.alpha_set.vectors;
      if (a < 0 || a >= _bind.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(alphas, _M0MPC15array5Array4copyGdE(_bind.buf[a].values));
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const next_alphas = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const _a = _tmp$2;
    if (_a < m) {
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(next_alphas, _M0MPC15array5Array4makeGdE(n, 0));
      _tmp$2 = _a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let iters = 0;
  let converged = false;
  let _tmp$3 = 1;
  while (true) {
    const it = _tmp$3;
    if (it <= max_iters) {
      iters = it;
      let max_delta = 0;
      let _tmp$4 = 0;
      while (true) {
        const a = _tmp$4;
        if (a < m) {
          let _tmp$5 = 0;
          while (true) {
            const s = _tmp$5;
            if (s < n) {
              let obs_sum = 0;
              let _tmp$6 = 0;
              while (true) {
                const o = _tmp$6;
                if (o < k) {
                  let best_ap = -1e+300;
                  let _tmp$7 = 0;
                  while (true) {
                    const ap = _tmp$7;
                    if (ap < m) {
                      let val = 0;
                      let _tmp$8 = 0;
                      while (true) {
                        const sp = _tmp$8;
                        if (sp < n) {
                          _L: {
                            const tp = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(pomdp, s, a, sp);
                            if (tp === 0) {
                              break _L;
                            }
                            const op = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(pomdp, a, sp, o);
                            if (op !== 0) {
                              const _tmp$9 = val;
                              const _tmp$10 = tp * op;
                              if (ap < 0 || ap >= alphas.len) {
                                $panic();
                              }
                              const _bind = alphas.buf[ap];
                              if (sp < 0 || sp >= _bind.len) {
                                $panic();
                              }
                              val = _tmp$9 + _tmp$10 * _bind.buf[sp];
                            }
                            break _L;
                          }
                          _tmp$8 = sp + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      if (val > best_ap) {
                        best_ap = val;
                      }
                      _tmp$7 = ap + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  obs_sum = obs_sum + best_ap;
                  _tmp$6 = o + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              const updated = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, s, a) + gamma * obs_sum;
              if (a < 0 || a >= alphas.len) {
                $panic();
              }
              const _bind = alphas.buf[a];
              if (s < 0 || s >= _bind.len) {
                $panic();
              }
              const _p = updated - _bind.buf[s];
              const d = _p < 0 ? -_p : _p;
              if (d > max_delta) {
                max_delta = d;
              }
              if (a < 0 || a >= next_alphas.len) {
                $panic();
              }
              const _bind$2 = next_alphas.buf[a];
              if (s < 0 || s >= _bind$2.len) {
                $panic();
              }
              _bind$2.buf[s] = updated;
              _tmp$5 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$4 = a + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$5 = 0;
      while (true) {
        const a = _tmp$5;
        if (a < m) {
          let _tmp$6 = 0;
          while (true) {
            const s = _tmp$6;
            if (s < n) {
              if (a < 0 || a >= alphas.len) {
                $panic();
              }
              const _bind = alphas.buf[a];
              if (a < 0 || a >= next_alphas.len) {
                $panic();
              }
              const _bind$2 = next_alphas.buf[a];
              if (s < 0 || s >= _bind$2.len) {
                $panic();
              }
              const _bind$3 = _bind$2.buf[s];
              if (s < 0 || s >= _bind.len) {
                $panic();
              }
              _bind.buf[s] = _bind$3;
              _tmp$6 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$5 = a + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (max_delta <= tol) {
        converged = true;
        break;
      }
      _tmp$3 = it + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const vecs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  let _tmp$4 = 0;
  while (true) {
    const a = _tmp$4;
    if (a < m) {
      if (a < 0 || a >= alphas.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(vecs, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(a, alphas.buf[a]));
      _tmp$4 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const alpha_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(vecs);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _v0 = _bind._0;
  const _a0 = _bind._1;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution("FIB", alpha_set, iters, _v0, _a0, converged, 0);
}
function _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed) {
  return new _M0TP414muziyongshixin9moonpomdp3src6solver3Rng(seed);
}
function _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__u64(self) {
  self.state = BigInt.asUintN(64, self.state + 11400714819323198485n);
  let z = self.state;
  z = BigInt.asUintN(64, BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(30 & 63))) * 13787848793156543929n);
  z = BigInt.asUintN(64, BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(27 & 63))) * 10723151780598845931n);
  return BigInt.asUintN(64, z ^ BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(31 & 63)));
}
function _M0MP414muziyongshixin9moonpomdp3src6solver3Rng12next__double(self) {
  const bits = BigInt.asUintN(64, BigInt.asUintN(64, _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__u64(self)) >> BigInt(11 & 63));
  return $f64_convert_i64_u(BigInt.asUintN(64, bits)) / 9007199254740992;
}
function _M0MP414muziyongshixin9moonpomdp3src6solver9PomcpTree3new(num_actions, num_obs) {
  const root = new _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpNode(0, 0, _M0MPC15array5Array4makeGiE(num_actions, -1));
  return new _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpTree(new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6solver9PomcpNodeE([root], 1), new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6solver10ActionNodeE([], 0), num_actions, num_obs);
}
function _M0MP414muziyongshixin9moonpomdp3src6solver9PomcpTree23get__or__create__action(self, b_node, action) {
  const _bind = self.belief_nodes;
  if (b_node < 0 || b_node >= _bind.len) {
    $panic();
  }
  const _bind$2 = _bind.buf[b_node].action_children;
  if (action < 0 || action >= _bind$2.len) {
    $panic();
  }
  const existing = _bind$2.buf[action];
  if (existing >= 0) {
    return existing;
  }
  const idx = self.action_nodes.len;
  _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self.action_nodes, new _M0TP414muziyongshixin9moonpomdp3src6solver10ActionNode(0, 0, 0, _M0MPC15array5Array4makeGiE(self.num_obs, -1), _M0MPC15array5Array4makeGiE(self.num_obs, 0)));
  const _bind$3 = self.belief_nodes;
  if (b_node < 0 || b_node >= _bind$3.len) {
    $panic();
  }
  const _bind$4 = _bind$3.buf[b_node].action_children;
  if (action < 0 || action >= _bind$4.len) {
    $panic();
  }
  _bind$4.buf[action] = idx;
  return idx;
}
function _M0MP414muziyongshixin9moonpomdp3src6solver9PomcpTree20get__or__create__obs(self, a_node, obs) {
  const _bind = self.action_nodes;
  if (a_node < 0 || a_node >= _bind.len) {
    $panic();
  }
  const _bind$2 = _bind.buf[a_node].obs_children;
  if (obs < 0 || obs >= _bind$2.len) {
    $panic();
  }
  const existing = _bind$2.buf[obs];
  if (existing >= 0) {
    return existing;
  }
  const idx = self.belief_nodes.len;
  _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(self.belief_nodes, new _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpNode(0, 0, _M0MPC15array5Array4makeGiE(self.num_actions, -1)));
  const _bind$3 = self.action_nodes;
  if (a_node < 0 || a_node >= _bind$3.len) {
    $panic();
  }
  const _bind$4 = _bind$3.buf[a_node].obs_children;
  if (obs < 0 || obs >= _bind$4.len) {
    $panic();
  }
  _bind$4.buf[obs] = idx;
  return idx;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver12sample__step(pomdp, s, a, rng) {
  const n = pomdp.states.len;
  const k = pomdp.observations.len;
  const u1 = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng12next__double(rng);
  let acc = 0;
  let sp = n - 1 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      acc = acc + _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(pomdp, s, a, i);
      if (u1 < acc) {
        sp = i;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const u2 = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng12next__double(rng);
  let acc_o = 0;
  let obs = k - 1 | 0;
  let _tmp$2 = 0;
  while (true) {
    const o = _tmp$2;
    if (o < k) {
      acc_o = acc_o + _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(pomdp, a, sp, o);
      if (u2 < acc_o) {
        obs = o;
        break;
      }
      _tmp$2 = o + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: sp, _1: obs, _2: _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, s, a) };
}
function _M0FP414muziyongshixin9moonpomdp3src6solver7rollout(pomdp, start_state, depth, default_action, rng) {
  const gamma = pomdp.discount;
  let s = start_state;
  let total = 0;
  let disc = 1;
  let _tmp = 0;
  while (true) {
    const _d = _tmp;
    if (_d < depth) {
      const _bind = _M0FP414muziyongshixin9moonpomdp3src6solver12sample__step(pomdp, s, default_action, rng);
      const _sp = _bind._0;
      const _r = _bind._2;
      total = total + disc * _r;
      disc = disc * gamma;
      s = _sp;
      if (disc < 1e-05) {
        break;
      }
      _tmp = _d + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return total;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver15simulate__pomcp(pomdp, tree, node_idx, state, depth, exploration, default_action, rng) {
  if (depth <= 0) {
    return undefined;
  }
  const _bind = tree.belief_nodes;
  if (node_idx < 0 || node_idx >= _bind.len) {
    $panic();
  }
  const node = _bind.buf[node_idx];
  if (node.visits === 0) {
    node.visits = 1;
    node.value_est = _M0FP414muziyongshixin9moonpomdp3src6solver7rollout(pomdp, state, depth, default_action, rng);
    return undefined;
  }
  const m = pomdp.actions.len;
  let chosen_a = 0;
  let found_unvisited = false;
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      const _bind$2 = node.action_children;
      if (a < 0 || a >= _bind$2.len) {
        $panic();
      }
      const a_idx = _bind$2.buf[a];
      let _tmp$2;
      if (a_idx < 0) {
        _tmp$2 = true;
      } else {
        const _bind$3 = tree.action_nodes;
        if (a_idx < 0 || a_idx >= _bind$3.len) {
          $panic();
        }
        _tmp$2 = _bind$3.buf[a_idx].visits === 0;
      }
      if (_tmp$2) {
        chosen_a = a;
        found_unvisited = true;
        break;
      }
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!found_unvisited) {
    const log_n = _M0FPC14math2ln(node.visits + 0);
    let best_score = -1e+300;
    let _tmp$2 = 0;
    while (true) {
      const a = _tmp$2;
      if (a < m) {
        const _bind$2 = tree.action_nodes;
        const _bind$3 = node.action_children;
        if (a < 0 || a >= _bind$3.len) {
          $panic();
        }
        const _bind$4 = _bind$3.buf[a];
        if (_bind$4 < 0 || _bind$4 >= _bind$2.len) {
          $panic();
        }
        const an = _bind$2.buf[_bind$4];
        const bonus = exploration * Math.sqrt(log_n / (an.visits + 0));
        const score = an.q_est + bonus;
        if (score > best_score) {
          best_score = score;
          chosen_a = a;
        }
        _tmp$2 = a + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const a_node_idx = _M0MP414muziyongshixin9moonpomdp3src6solver9PomcpTree23get__or__create__action(tree, node_idx, chosen_a);
  const _bind$2 = _M0FP414muziyongshixin9moonpomdp3src6solver12sample__step(pomdp, state, chosen_a, rng);
  const _sp = _bind$2._0;
  const _obs = _bind$2._1;
  const _r = _bind$2._2;
  const child_idx = _M0MP414muziyongshixin9moonpomdp3src6solver9PomcpTree20get__or__create__obs(tree, a_node_idx, _obs);
  _M0FP414muziyongshixin9moonpomdp3src6solver15simulate__pomcp(pomdp, tree, child_idx, _sp, depth - 1 | 0, exploration, default_action, rng);
  const _bind$3 = tree.action_nodes;
  if (a_node_idx < 0 || a_node_idx >= _bind$3.len) {
    $panic();
  }
  const an = _bind$3.buf[a_node_idx];
  an.visits = an.visits + 1 | 0;
  an.reward_sum = an.reward_sum + _r;
  const _bind$4 = an.obs_visits;
  const _bind$5 = an.obs_visits;
  if (_obs < 0 || _obs >= _bind$5.len) {
    $panic();
  }
  const _bind$6 = _bind$5.buf[_obs] + 1 | 0;
  if (_obs < 0 || _obs >= _bind$4.len) {
    $panic();
  }
  _bind$4.buf[_obs] = _bind$6;
  const inv_n = 1 / (an.visits + 0);
  const mean_r = an.reward_sum * inv_n;
  let exp_future = 0;
  const k = pomdp.observations.len;
  let _tmp$2 = 0;
  while (true) {
    const o = _tmp$2;
    if (o < k) {
      const _bind$7 = an.obs_visits;
      if (o < 0 || o >= _bind$7.len) {
        $panic();
      }
      const ov = _bind$7.buf[o];
      if (ov > 0) {
        const _bind$8 = an.obs_children;
        if (o < 0 || o >= _bind$8.len) {
          $panic();
        }
        const c_idx = _bind$8.buf[o];
        const _tmp$3 = exp_future;
        const _tmp$4 = (ov + 0) * inv_n;
        const _bind$9 = tree.belief_nodes;
        if (c_idx < 0 || c_idx >= _bind$9.len) {
          $panic();
        }
        exp_future = _tmp$3 + _tmp$4 * _bind$9.buf[c_idx].value_est;
      }
      _tmp$2 = o + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  an.q_est = mean_r + pomdp.discount * exp_future;
  const _bind$7 = tree.belief_nodes;
  if (node_idx < 0 || node_idx >= _bind$7.len) {
    $panic();
  }
  const bn = _bind$7.buf[node_idx];
  bn.visits = bn.visits + 1 | 0;
  let best_q = -1e+300;
  let _tmp$3 = 0;
  while (true) {
    const a = _tmp$3;
    if (a < m) {
      const _bind$8 = bn.action_children;
      if (a < 0 || a >= _bind$8.len) {
        $panic();
      }
      const ai = _bind$8.buf[a];
      let _tmp$4;
      if (ai >= 0) {
        const _bind$9 = tree.action_nodes;
        if (ai < 0 || ai >= _bind$9.len) {
          $panic();
        }
        _tmp$4 = _bind$9.buf[ai].visits > 0;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        const _bind$9 = tree.action_nodes;
        if (ai < 0 || ai >= _bind$9.len) {
          $panic();
        }
        const q = _bind$9.buf[ai].q_est;
        if (q > best_q) {
          best_q = q;
        }
      }
      _tmp$3 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  bn.value_est = best_q;
}
function _M0MP414muziyongshixin9moonpomdp3src6solver3Rng19sample__categorical(self, probs) {
  const u = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng12next__double(self);
  let acc = 0;
  const n = probs.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const _tmp$2 = acc;
      if (i < 0 || i >= probs.len) {
        $panic();
      }
      acc = _tmp$2 + probs.buf[i];
      if (u < acc) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n - 1 | 0;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver19plan__pomcp_2einner(pomdp, belief, simulations, max_depth, exploration, seed) {
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  const rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed);
  const tree = _M0MP414muziyongshixin9moonpomdp3src6solver9PomcpTree3new(m, k);
  const default_action = _M0FP414muziyongshixin9moonpomdp3src6solver12solve__blind(pomdp).start_action;
  let c;
  if (exploration > 0) {
    c = exploration;
  } else {
    const span = (_M0MP414muziyongshixin9moonpomdp3src5model5Pomdp11max__reward(pomdp) - _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp11min__reward(pomdp)) * 0.5;
    c = span > 1 ? span : 5;
  }
  let _tmp = 0;
  while (true) {
    const _sim = _tmp;
    if (_sim < simulations) {
      const s = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng19sample__categorical(rng, belief.probs);
      _M0FP414muziyongshixin9moonpomdp3src6solver15simulate__pomcp(pomdp, tree, 0, s, max_depth, c, default_action, rng);
      _tmp = _sim + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const action_values = _M0MPC15array5Array4makeGdE(m, 0);
  const action_visits = _M0MPC15array5Array4makeGiE(m, 0);
  let best_a = 0;
  let best_q = -1e+300;
  let _tmp$2 = 0;
  while (true) {
    const a = _tmp$2;
    if (a < m) {
      const _bind = tree.belief_nodes;
      if (0 >= _bind.len) {
        $panic();
      }
      const _bind$2 = _bind.buf[0].action_children;
      if (a < 0 || a >= _bind$2.len) {
        $panic();
      }
      const a_idx = _bind$2.buf[a];
      if (a_idx >= 0) {
        const _bind$3 = tree.action_nodes;
        if (a_idx < 0 || a_idx >= _bind$3.len) {
          $panic();
        }
        const an = _bind$3.buf[a_idx];
        const _bind$4 = an.visits;
        if (a < 0 || a >= action_visits.len) {
          $panic();
        }
        action_visits.buf[a] = _bind$4;
        const q = an.visits > 0 ? an.q_est : -1e+300;
        if (a < 0 || a >= action_values.len) {
          $panic();
        }
        action_values.buf[a] = q;
        if (q > best_q) {
          best_q = q;
          best_a = a;
        }
      }
      _tmp$2 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP414muziyongshixin9moonpomdp3src6solver9PomcpPlan(best_a, best_q, action_values, action_visits, simulations, tree.belief_nodes.len);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver29expand__beliefs__ssra_2einner(pomdp, beliefs, max_beliefs, rng, min_dist) {
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  const current_len = beliefs.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < current_len) {
      if (beliefs.len >= max_beliefs) {
        return;
      }
      if (i < 0 || i >= beliefs.len) {
        $panic();
      }
      const b = beliefs.buf[i];
      let best_cand = undefined;
      let best_dist = min_dist;
      let _tmp$2 = 0;
      while (true) {
        const a = _tmp$2;
        if (a < m) {
          const obs_probs = _M0MPC15array5Array4makeGdE(k, 0);
          let _tmp$3 = 0;
          while (true) {
            const o = _tmp$3;
            if (o < k) {
              const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp9obs__prob(pomdp, b, a, o);
              if (o < 0 || o >= obs_probs.len) {
                $panic();
              }
              obs_probs.buf[o] = _bind;
              _tmp$3 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let _tmp$4 = 0;
          while (true) {
            const o = _tmp$4;
            if (o < k) {
              if (o < 0 || o >= obs_probs.len) {
                $panic();
              }
              if (obs_probs.buf[o] > 1e-06) {
                const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp14update__belief(pomdp, b, a, o);
                if (_bind === undefined) {
                } else {
                  const _Some = _bind;
                  const _x = _Some;
                  const _b_next = _x._0;
                  const dist = _M0FP414muziyongshixin9moonpomdp3src6solver16min__l1__to__set(_b_next, beliefs);
                  const score = dist + _M0MP414muziyongshixin9moonpomdp3src6solver3Rng12next__double(rng) * 1e-09;
                  if (score > best_dist) {
                    best_dist = score;
                    best_cand = _b_next;
                  }
                }
              }
              _tmp$4 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = a + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = best_cand;
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _nb = _Some;
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(beliefs, _nb);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__int(self, bound) {
  if (bound <= 1) {
    return 0;
  }
  const _tmp = BigInt.asUintN(64, BigInt(bound));
  if (_tmp === 0n) {
    $panic();
  }
  return Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__u64(self)) % BigInt.asUintN(64, _tmp)))) | 0;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver34sample__reachable__beliefs_2einner(pomdp, target_size, seed, min_dist) {
  const rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed);
  const beliefs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5model6BeliefE([_M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp)], 1);
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  _M0FP414muziyongshixin9moonpomdp3src6solver29expand__beliefs__ssra_2einner(pomdp, beliefs, target_size, rng, min_dist);
  const max_steps = Math.imul(target_size, 20) | 0;
  let b = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
  let _tmp = 0;
  while (true) {
    const step = _tmp;
    if (step < max_steps && beliefs.len < target_size) {
      if ((step % 25 | 0) === 0) {
        b = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
      }
      const a = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__int(rng, m);
      const obs_probs = _M0MPC15array5Array4makeGdE(k, 0);
      let _tmp$2 = 0;
      while (true) {
        const o = _tmp$2;
        if (o < k) {
          const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp9obs__prob(pomdp, b, a, o);
          if (o < 0 || o >= obs_probs.len) {
            $panic();
          }
          obs_probs.buf[o] = _bind;
          _tmp$2 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const o = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng19sample__categorical(rng, obs_probs);
      const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp14update__belief(pomdp, b, a, o);
      if (_bind === undefined) {
        b = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _b_next = _x._0;
        if (_M0FP414muziyongshixin9moonpomdp3src6solver16min__l1__to__set(_b_next, beliefs) > min_dist) {
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(beliefs, _b_next);
        }
        b = _b_next;
      }
      _tmp = step + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return beliefs;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver22solve__perseus_2einner(pomdp, num_beliefs, max_iters, tol, seed) {
  const beliefs = _M0FP414muziyongshixin9moonpomdp3src6solver34sample__reachable__beliefs_2einner(pomdp, num_beliefs, seed, 0.001);
  const nb = beliefs.len;
  const rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(BigInt.asUintN(64, seed ^ 11936128518282651045n));
  let gamma_set = _M0FP414muziyongshixin9moonpomdp3src6solver12solve__blind(pomdp).alpha_set;
  let iters = 0;
  let converged = false;
  let _tmp = 1;
  while (true) {
    const it = _tmp;
    if (it <= max_iters) {
      iters = it;
      const projs = _M0FP414muziyongshixin9moonpomdp3src5alpha23precompute__projections(pomdp, gamma_set);
      const old_vals = _M0MPC15array5Array4makeGdE(nb, 0);
      const old_best_idx = _M0MPC15array5Array4makeGiE(nb, 0);
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < nb) {
          const _tmp$3 = gamma_set;
          if (i < 0 || i >= beliefs.len) {
            $panic();
          }
          const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(_tmp$3, beliefs.buf[i]);
          const _v = _bind._0;
          const _widx = _bind._2;
          if (i < 0 || i >= old_vals.len) {
            $panic();
          }
          old_vals.buf[i] = _v;
          if (i < 0 || i >= old_best_idx.len) {
            $panic();
          }
          old_best_idx.buf[i] = _widx;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const unimproved = new _M0TPB5ArrayGiE([], 0);
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < nb) {
          _M0MPC15array5Array4pushGiE(unimproved, i);
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const next_vecs = _M0MPC15array5Array4copyGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(gamma_set.vectors);
      while (true) {
        if (unimproved.len > 0) {
          const pick_pos = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__int(rng, unimproved.len);
          if (pick_pos < 0 || pick_pos >= unimproved.len) {
            $panic();
          }
          const b_idx = unimproved.buf[pick_pos];
          if (b_idx < 0 || b_idx >= beliefs.len) {
            $panic();
          }
          const b = beliefs.buf[b_idx];
          const cand = _M0FP414muziyongshixin9moonpomdp3src5alpha19point__backup__fast(pomdp, b, projs);
          const cand_val = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(cand, b);
          let chosen;
          const _tmp$4 = cand_val + 1e-12;
          if (b_idx < 0 || b_idx >= old_vals.len) {
            $panic();
          }
          if (_tmp$4 >= old_vals.buf[b_idx]) {
            chosen = cand;
          } else {
            const _bind = gamma_set.vectors;
            if (b_idx < 0 || b_idx >= old_best_idx.len) {
              $panic();
            }
            const _bind$2 = old_best_idx.buf[b_idx];
            if (_bind$2 < 0 || _bind$2 >= _bind.len) {
              $panic();
            }
            chosen = _bind.buf[_bind$2];
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(next_vecs, chosen);
          const still = new _M0TPB5ArrayGiE([], 0);
          let _tmp$5 = 0;
          while (true) {
            const k = _tmp$5;
            if (k < unimproved.len) {
              _L: {
                if (k < 0 || k >= unimproved.len) {
                  $panic();
                }
                const idx = unimproved.buf[k];
                if (idx === b_idx) {
                  break _L;
                }
                if (idx < 0 || idx >= beliefs.len) {
                  $panic();
                }
                const _tmp$6 = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(chosen, beliefs.buf[idx]);
                if (idx < 0 || idx >= old_vals.len) {
                  $panic();
                }
                if (_tmp$6 <= old_vals.buf[idx] + 1e-09) {
                  _M0MPC15array5Array4pushGiE(still, idx);
                }
                break _L;
              }
              _tmp$5 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array5clearGiE(unimproved);
          let _tmp$6 = 0;
          while (true) {
            const k = _tmp$6;
            if (k < still.len) {
              if (k < 0 || k >= still.len) {
                $panic();
              }
              _M0MPC15array5Array4pushGiE(unimproved, still.buf[k]);
              _tmp$6 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          continue;
        } else {
          break;
        }
      }
      const deduped = _M0FP414muziyongshixin9moonpomdp3src6solver21dedup__alphas_2einner(next_vecs, 1e-08);
      const pruned = _M0FP414muziyongshixin9moonpomdp3src5alpha24prune__pointwise_2einner(deduped, 1e-10);
      const compact = pruned.len > (Math.imul(num_beliefs, 2) | 0) ? _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(pruned, 1e-07) : pruned;
      const next_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(compact);
      let max_delta = 0;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < nb) {
          if (i < 0 || i >= beliefs.len) {
            $panic();
          }
          const _tmp$5 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(next_set, beliefs.buf[i]);
          if (i < 0 || i >= old_vals.len) {
            $panic();
          }
          const _p = _tmp$5 - old_vals.buf[i];
          const d = _p < 0 ? -_p : _p;
          if (d > max_delta) {
            max_delta = d;
          }
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      gamma_set = next_set;
      if (max_delta <= tol) {
        converged = true;
        break;
      }
      _tmp = it + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const final_vecs = _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(gamma_set.vectors, 1e-07);
  const final_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(final_vecs);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(final_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _v0 = _bind._0;
  const _a0 = _bind._1;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution("Perseus", final_set, iters, _v0, _a0, converged, nb);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver19solve__pbvi_2einner(pomdp, max_beliefs, expansion_rounds, backups_per_round, tol, seed) {
  const rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed);
  const beliefs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5model6BeliefE([_M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp)], 1);
  _M0FP414muziyongshixin9moonpomdp3src6solver29expand__beliefs__ssra_2einner(pomdp, beliefs, max_beliefs, rng, 0.0001);
  let gamma_set = _M0FP414muziyongshixin9moonpomdp3src6solver12solve__blind(pomdp).alpha_set;
  let total_iters = 0;
  let converged = false;
  let _tmp = 0;
  while (true) {
    const round = _tmp;
    if (round < expansion_rounds) {
      if (round > 0 && beliefs.len < max_beliefs) {
        _M0FP414muziyongshixin9moonpomdp3src6solver29expand__beliefs__ssra_2einner(pomdp, beliefs, max_beliefs, rng, 0.0001);
      }
      let round_converged = false;
      let _tmp$2 = 0;
      while (true) {
        const _iter = _tmp$2;
        if (_iter < backups_per_round) {
          total_iters = total_iters + 1 | 0;
          const projs = _M0FP414muziyongshixin9moonpomdp3src5alpha23precompute__projections(pomdp, gamma_set);
          const next_raw = _M0MPC15array5Array4copyGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE(gamma_set.vectors);
          let max_delta = 0;
          let _tmp$3 = 0;
          while (true) {
            const bi = _tmp$3;
            if (bi < beliefs.len) {
              if (bi < 0 || bi >= beliefs.len) {
                $panic();
              }
              const b = beliefs.buf[bi];
              const old_v = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(gamma_set, b);
              const new_alpha = _M0FP414muziyongshixin9moonpomdp3src5alpha19point__backup__fast(pomdp, b, projs);
              const new_v = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(new_alpha, b);
              const _p = new_v - old_v;
              const delta = _p < 0 ? -_p : _p;
              if (delta > max_delta) {
                max_delta = delta;
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(next_raw, new_alpha);
              _tmp$3 = bi + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const deduped = _M0FP414muziyongshixin9moonpomdp3src6solver21dedup__alphas_2einner(next_raw, 1e-08);
          const pruned = _M0FP414muziyongshixin9moonpomdp3src5alpha24prune__pointwise_2einner(deduped, 1e-10);
          const compact = pruned.len > (Math.imul(max_beliefs, 2) | 0) ? _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(pruned, 1e-07) : pruned;
          gamma_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(compact);
          if (max_delta <= tol) {
            round_converged = true;
            break;
          }
          _tmp$2 = _iter + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      converged = round_converged;
      _tmp = round + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const final_vecs = _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(gamma_set.vectors, 1e-07);
  const final_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(final_vecs);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(final_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _v0 = _bind._0;
  const _a0 = _bind._1;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution("PBVI", final_set, total_iters, _v0, _a0, converged, beliefs.len);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver12extract__fsc(pomdp, alpha_set) {
  const k = pomdp.observations.len;
  const nv = alpha_set.vectors.len;
  const witnesses = _M0FP414muziyongshixin9moonpomdp3src5alpha26extract__witnesses_2einner(alpha_set, 1e-09);
  const node_beliefs = _M0MPC15array5Array4makeGRP414muziyongshixin9moonpomdp3src5model6BeliefE(nv, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < witnesses.len) {
      if (i < 0 || i >= witnesses.len) {
        $panic();
      }
      const _bind = witnesses.buf[i];
      const _vidx = _bind._0;
      const _w = _bind._1;
      const _bind$2 = _w.belief;
      if (_vidx < 0 || _vidx >= node_beliefs.len) {
        $panic();
      }
      node_beliefs.buf[_vidx] = _bind$2;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const nodes = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6solver7FscNodeE([], 0);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < nv) {
      const _bind = alpha_set.vectors;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const av = _bind.buf[i];
      if (i < 0 || i >= node_beliefs.len) {
        $panic();
      }
      const b = node_beliefs.buf[i];
      const next_node = _M0MPC15array5Array4makeGiE(k, i);
      let _tmp$3 = 0;
      while (true) {
        const o = _tmp$3;
        if (o < k) {
          const _bind$2 = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp14update__belief(pomdp, b, av.action, o);
          if (_bind$2 === undefined) {
            if (o < 0 || o >= next_node.len) {
              $panic();
            }
            next_node.buf[o] = i;
          } else {
            const _Some = _bind$2;
            const _x = _Some;
            const _b_next = _x._0;
            const _bind$3 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, _b_next);
            const _next_idx = _bind$3._2;
            if (o < 0 || o >= next_node.len) {
              $panic();
            }
            next_node.buf[o] = _next_idx;
          }
          _tmp$3 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _tmp$4 = av.action;
      const _bind$2 = pomdp.actions;
      const _bind$3 = av.action;
      if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(nodes, new _M0TP414muziyongshixin9moonpomdp3src6solver7FscNode(i, _tmp$4, _bind$2.buf[_bind$3], next_node, b, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(av, b)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _start_node = _bind._2;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver21FiniteStateController(_start_node, nodes);
}
function _M0MP414muziyongshixin9moonpomdp3src6solver21FiniteStateController11to__mermaid(self, pomdp) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "stateDiagram-v2\n";
  buf.val = `${buf.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "  [*] --> n";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.start_node);
  const _p$3 = "\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.nodes.len) {
      const _bind = self.nodes;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const node = _bind.buf[i];
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "  n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, node.id);
      const _p$6 = " : #";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, node.id);
      const _p$7 = " [";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, node.action_name);
      const _p$8 = "]\n";
      _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
      const _p$9 = _string_builder$2.val;
      buf.val = `${buf.val}${_p$9}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < self.nodes.len) {
      const _bind = self.nodes;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const node = _bind.buf[i];
      let _tmp$3 = 0;
      while (true) {
        const o = _tmp$3;
        if (o < node.next_node.len) {
          const _bind$2 = node.next_node;
          if (o < 0 || o >= _bind$2.len) {
            $panic();
          }
          const dst = _bind$2.buf[o];
          const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$5 = "  n";
          _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, node.id);
          const _p$6 = " --> n";
          _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, dst);
          const _p$7 = " : ";
          _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
          const _bind$3 = pomdp.observations;
          if (o < 0 || o >= _bind$3.len) {
            $panic();
          }
          _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _bind$3.buf[o]);
          const _p$8 = "\n";
          _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
          const _p$9 = _string_builder$2.val;
          buf.val = `${buf.val}${_p$9}`;
          _tmp$3 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MP414muziyongshixin9moonpomdp3src6solver21FiniteStateController7to__dot(self, pomdp) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "digraph FSC {\n";
  buf.val = `${buf.val}${_p}`;
  const _p$2 = "  rankdir=LR;\n";
  buf.val = `${buf.val}${_p$2}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < self.nodes.len) {
      const _bind = self.nodes;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const node = _bind.buf[i];
      const shape = node.id === self.start_node ? "doublecircle" : "circle";
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$3 = "  n";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, node.id);
      const _p$4 = " [shape=";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, shape);
      const _p$5 = ", label=\"#";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, node.id);
      const _p$6 = "\\n";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, node.action_name);
      const _p$7 = "\"];\n";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      const _p$8 = _string_builder.val;
      buf.val = `${buf.val}${_p$8}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < self.nodes.len) {
      const _bind = self.nodes;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const node = _bind.buf[i];
      let _tmp$3 = 0;
      while (true) {
        const o = _tmp$3;
        if (o < node.next_node.len) {
          const _bind$2 = node.next_node;
          if (o < 0 || o >= _bind$2.len) {
            $panic();
          }
          const dst = _bind$2.buf[o];
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p$3 = "  n";
          _string_builder.val = `${_string_builder.val}${_p$3}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, node.id);
          const _p$4 = " -> n";
          _string_builder.val = `${_string_builder.val}${_p$4}`;
          _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst);
          const _p$5 = " [label=\"";
          _string_builder.val = `${_string_builder.val}${_p$5}`;
          const _bind$3 = pomdp.observations;
          if (o < 0 || o >= _bind$3.len) {
            $panic();
          }
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$3.buf[o]);
          const _p$6 = "\"];\n";
          _string_builder.val = `${_string_builder.val}${_p$6}`;
          const _p$7 = _string_builder.val;
          buf.val = `${buf.val}${_p$7}`;
          _tmp$3 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$3 = "}\n";
  buf.val = `${buf.val}${_p$3}`;
  return buf.val;
}
function _M0FP414muziyongshixin9moonpomdp3src6solver18cross__sum__pruned(action, left, right, tol) {
  if (0 >= left.len) {
    $panic();
  }
  const n = left.buf[0].values.len;
  const combined = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < left.len) {
      if (i < 0 || i >= left.len) {
        $panic();
      }
      const lv = left.buf[i].values;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < right.len) {
          if (j < 0 || j >= right.len) {
            $panic();
          }
          const rv = right.buf[j].values;
          const sum = _M0MPC15array5Array4makeGdE(n, 0);
          let _tmp$3 = 0;
          while (true) {
            const s = _tmp$3;
            if (s < n) {
              if (s < 0 || s >= lv.len) {
                $panic();
              }
              const _tmp$4 = lv.buf[s];
              if (s < 0 || s >= rv.len) {
                $panic();
              }
              const _bind = _tmp$4 + rv.buf[s];
              if (s < 0 || s >= sum.len) {
                $panic();
              }
              sum.buf[s] = _bind;
              _tmp$3 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(combined, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(action, sum));
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(combined, tol);
}
function _M0FP414muziyongshixin9moonpomdp3src6solver24solve__exact__vi_2einner(pomdp, horizon, init_zero, tol, prune_tol, max_vectors) {
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  let gamma_set = init_zero ? _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([_M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(0, _M0MPC15array5Array4makeGdE(n, 0))], 1)) : _M0FP414muziyongshixin9moonpomdp3src6solver12solve__blind(pomdp).alpha_set;
  let iters = 0;
  let converged = false;
  let _tmp = 1;
  while (true) {
    const step = _tmp;
    if (step <= horizon) {
      iters = step;
      const all_action_vecs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
      let cap_exceeded = false;
      let _tmp$2 = 0;
      while (true) {
        const a = _tmp$2;
        if (a < m) {
          const obs_sets = new _M0TPB5ArrayGRPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorEE([], 0);
          let _tmp$3 = 0;
          while (true) {
            const o = _tmp$3;
            if (o < k) {
              const proj_vecs = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5alpha11AlphaVectorE([], 0);
              let _tmp$4 = 0;
              while (true) {
                const i = _tmp$4;
                const _p = gamma_set;
                if (i < _p.vectors.len) {
                  const _bind = gamma_set.vectors;
                  if (i < 0 || i >= _bind.len) {
                    $panic();
                  }
                  const pv = _M0FP414muziyongshixin9moonpomdp3src5alpha13back__project(pomdp, a, o, _bind.buf[i]);
                  _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(proj_vecs, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(a, pv));
                  _tmp$4 = i + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(obs_sets, _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(proj_vecs, prune_tol));
              _tmp$3 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (0 >= obs_sets.len) {
            $panic();
          }
          let acc = obs_sets.buf[0];
          let _tmp$4 = 1;
          while (true) {
            const o = _tmp$4;
            if (o < k) {
              const _tmp$5 = acc.len;
              if (o < 0 || o >= obs_sets.len) {
                $panic();
              }
              if ((Math.imul(_tmp$5, obs_sets.buf[o].len) | 0) > (Math.imul(max_vectors, max_vectors) | 0)) {
                cap_exceeded = true;
                break;
              }
              const _tmp$6 = acc;
              if (o < 0 || o >= obs_sets.len) {
                $panic();
              }
              acc = _M0FP414muziyongshixin9moonpomdp3src6solver18cross__sum__pruned(a, _tmp$6, obs_sets.buf[o], prune_tol);
              if (acc.len > max_vectors) {
                cap_exceeded = true;
                break;
              }
              _tmp$4 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (cap_exceeded) {
            break;
          }
          let _tmp$5 = 0;
          while (true) {
            const i = _tmp$5;
            if (i < acc.len) {
              const vals = _M0MPC15array5Array4makeGdE(n, 0);
              let _tmp$6 = 0;
              while (true) {
                const s = _tmp$6;
                if (s < n) {
                  const _tmp$7 = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, s, a);
                  const _bind = acc;
                  if (i < 0 || i >= _bind.len) {
                    $panic();
                  }
                  const _bind$2 = _bind.buf[i].values;
                  if (s < 0 || s >= _bind$2.len) {
                    $panic();
                  }
                  const _bind$3 = _tmp$7 + _bind$2.buf[s];
                  if (s < 0 || s >= vals.len) {
                    $panic();
                  }
                  vals.buf[s] = _bind$3;
                  _tmp$6 = s + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(all_action_vecs, _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector3new(a, vals));
              _tmp$5 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = a + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (cap_exceeded) {
        break;
      }
      const next_vecs = _M0FP414muziyongshixin9moonpomdp3src5alpha17prune__lp_2einner(all_action_vecs, prune_tol);
      const next_set = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet3new(next_vecs);
      const _p = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(next_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp)) - _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(gamma_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
      let max_diff = _p < 0 ? -_p : _p;
      let _tmp$3 = 0;
      while (true) {
        const s = _tmp$3;
        if (s < n) {
          const probs = _M0MPC15array5Array4makeGdE(n, 0);
          if (s < 0 || s >= probs.len) {
            $panic();
          }
          probs.buf[s] = 1;
          const corner = _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(probs);
          const _p$2 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(next_set, corner) - _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(gamma_set, corner);
          const d = _p$2 < 0 ? -_p$2 : _p$2;
          if (d > max_diff) {
            max_diff = d;
          }
          _tmp$3 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const witnesses = _M0FP414muziyongshixin9moonpomdp3src5alpha26extract__witnesses_2einner(next_set, prune_tol);
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < witnesses.len) {
          if (i < 0 || i >= witnesses.len) {
            $panic();
          }
          const _bind = witnesses.buf[i];
          const _w = _bind._1;
          const _p$2 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(next_set, _w.belief) - _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(gamma_set, _w.belief);
          const d = _p$2 < 0 ? -_p$2 : _p$2;
          if (d > max_diff) {
            max_diff = d;
          }
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      gamma_set = next_set;
      if (max_diff <= tol && step > 1) {
        converged = true;
        break;
      }
      _tmp = step + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(gamma_set, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp));
  const _v0 = _bind._0;
  const _a0 = _bind._1;
  return new _M0TP414muziyongshixin9moonpomdp3src6solver13AlphaSolution("Exact-VI", gamma_set, iters, _v0, _a0, converged, 0);
}
function _M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(x) {
  return !(x !== x || (x > _M0FPB18double__max__value || x < _M0FPB18double__min__value));
}
function _M0FP414muziyongshixin9moonpomdp3src7certify21is__valid__alpha__set(set, num_states, num_actions) {
  const nv = set.vectors.len;
  if (nv === 0) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < nv) {
      const _bind = set.vectors;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const av = _bind.buf[i];
      if (av.action < 0 || av.action >= num_actions) {
        return false;
      }
      if (av.values.len !== num_states) {
        return false;
      }
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < num_states) {
          const _bind$2 = av.values;
          if (s < 0 || s >= _bind$2.len) {
            $panic();
          }
          if (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(_bind$2.buf[s])) {
            return false;
          }
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP414muziyongshixin9moonpomdp3src7certify38upper__bound__superharmonic__violation(pomdp, upper) {
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  const k = pomdp.observations.len;
  const gamma = pomdp.discount;
  const nv = upper.vectors.len;
  if (n === 0 || (m === 0 || (nv === 0 || !_M0FP414muziyongshixin9moonpomdp3src7certify21is__valid__alpha__set(upper, n, m)))) {
    return 1e+300;
  }
  let max_viol = 0;
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < m) {
      let action_vec = undefined;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < nv) {
          const _bind = upper.vectors;
          if (i < 0 || i >= _bind.len) {
            $panic();
          }
          if (_bind.buf[i].action === a) {
            const _bind$2 = upper.vectors;
            if (i < 0 || i >= _bind$2.len) {
              $panic();
            }
            action_vec = _bind$2.buf[i];
            break;
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const _bind = action_vec;
      if (_bind === undefined) {
        return 1e+300;
      } else {
        const _Some = _bind;
        const _av = _Some;
        let _tmp$3 = 0;
        while (true) {
          const s = _tmp$3;
          if (s < n) {
            let obs_sum = 0;
            let _tmp$4 = 0;
            while (true) {
              const o = _tmp$4;
              if (o < k) {
                let best_j = 0;
                let _tmp$5 = 0;
                while (true) {
                  const j = _tmp$5;
                  if (j < nv) {
                    let val = 0;
                    let _tmp$6 = 0;
                    while (true) {
                      const sp = _tmp$6;
                      if (sp < n) {
                        _L: {
                          const tp = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(pomdp, s, a, sp);
                          if (tp === 0) {
                            break _L;
                          }
                          const op = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(pomdp, a, sp, o);
                          if (op !== 0) {
                            const _tmp$7 = val;
                            const _tmp$8 = tp * op;
                            const _bind$2 = upper.vectors;
                            if (j < 0 || j >= _bind$2.len) {
                              $panic();
                            }
                            const _bind$3 = _bind$2.buf[j].values;
                            if (sp < 0 || sp >= _bind$3.len) {
                              $panic();
                            }
                            val = _tmp$7 + _tmp$8 * _bind$3.buf[sp];
                          }
                          break _L;
                        }
                        _tmp$6 = sp + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    if (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(val)) {
                      return 1e+300;
                    }
                    if (j === 0 || val > best_j) {
                      best_j = val;
                    }
                    _tmp$5 = j + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                obs_sum = obs_sum + best_j;
                _tmp$4 = o + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const backed = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, s, a) + gamma * obs_sum;
            const _bind$2 = _av.values;
            if (s < 0 || s >= _bind$2.len) {
              $panic();
            }
            const viol = backed - _bind$2.buf[s];
            if (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(viol)) {
              return 1e+300;
            }
            if (viol > max_viol) {
              max_viol = viol;
            }
            _tmp$3 = s + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      }
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return max_viol;
}
function _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einner(pomdp, lower, upper, num_probes, tol, seed) {
  let valid_model;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp8validate(pomdp);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      valid_model = true;
      break _L;
    }
    valid_model = false;
  }
  if (!valid_model || (lower.vectors.len === 0 || upper.vectors.len === 0)) {
    return _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3611;
  }
  if (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(tol) || tol < 0) {
    return _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3612;
  }
  if (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(pomdp.discount) || (pomdp.discount < 0 || pomdp.discount >= 1)) {
    return _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3613;
  }
  const n = pomdp.states.len;
  const m = pomdp.actions.len;
  if (!_M0FP414muziyongshixin9moonpomdp3src7certify21is__valid__alpha__set(lower, n, m) || !_M0FP414muziyongshixin9moonpomdp3src7certify21is__valid__alpha__set(upper, n, m)) {
    return _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einnerN6recordS3614;
  }
  const upper_viol = _M0FP414muziyongshixin9moonpomdp3src7certify38upper__bound__superharmonic__violation(pomdp, upper);
  const probes = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src5model6BeliefE([_M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp)], 1);
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      const probs = _M0MPC15array5Array4makeGdE(n, 0);
      if (s < 0 || s >= probs.len) {
        $panic();
      }
      probs.buf[s] = 1;
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(probes, _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(probs));
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const witnesses = _M0FP414muziyongshixin9moonpomdp3src5alpha26extract__witnesses_2einner(lower, 1e-08);
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < witnesses.len) {
      if (i < 0 || i >= witnesses.len) {
        $panic();
      }
      const _bind = witnesses.buf[i];
      const _w = _bind._1;
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(probes, _w.belief);
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed);
  let _tmp$3 = 0;
  while (true) {
    const _p = _tmp$3;
    if (_p < num_probes) {
      const raw = _M0MPC15array5Array4makeGdE(n, 0);
      let sum = 0;
      let _tmp$4 = 0;
      while (true) {
        const s = _tmp$4;
        if (s < n) {
          const x = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng12next__double(rng) + 1e-06;
          if (s < 0 || s >= raw.len) {
            $panic();
          }
          raw.buf[s] = x;
          sum = sum + x;
          _tmp$4 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$5 = 0;
      while (true) {
        const s = _tmp$5;
        if (s < n) {
          if (s < 0 || s >= raw.len) {
            $panic();
          }
          const _bind = raw.buf[s] / sum;
          if (s < 0 || s >= raw.len) {
            $panic();
          }
          raw.buf[s] = _bind;
          _tmp$5 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(probes, _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(raw));
      _tmp$3 = _p + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const projs = _M0FP414muziyongshixin9moonpomdp3src5alpha23precompute__projections(pomdp, lower);
  let lower_viol = 0;
  let order_viol = 0;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < probes.len) {
      if (i < 0 || i >= probes.len) {
        $panic();
      }
      const b = probes.buf[i];
      const v_low = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(lower, b);
      const v_up = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(upper, b);
      const backed = _M0MP414muziyongshixin9moonpomdp3src5alpha11AlphaVector4eval(_M0FP414muziyongshixin9moonpomdp3src5alpha19point__backup__fast(pomdp, b, projs), b);
      if (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(v_low) || (!_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(v_up) || !_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(backed))) {
        return new _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(false, upper_viol, 1e+300, 1e+300, 0, 0, 0, i + 1 | 0, "non-finite value encountered during sandwich verification");
      }
      const lv = v_low - backed;
      if (lv > lower_viol) {
        lower_viol = lv;
      }
      const ov = v_low - v_up;
      if (ov > order_viol) {
        order_viol = ov;
      }
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const b0 = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
  const start_lower = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(lower, b0);
  const start_upper = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(upper, b0);
  const start_gap = start_upper - start_lower;
  const ok = _M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(upper_viol) && (_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(lower_viol) && (_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(order_viol) && (upper_viol <= tol && (lower_viol <= tol && order_viol <= tol))));
  const reason = ok ? "certified: global upper super-harmonicity, lower Bellman sub-harmonicity, and sandwich ordering hold" : !_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(upper_viol) || upper_viol > tol ? "upper bound failed global super-harmonicity check" : !_M0FP414muziyongshixin9moonpomdp3src7certify10is__finite(lower_viol) || lower_viol > tol ? "lower bound failed Bellman sub-harmonicity check (over-estimated value)" : "lower bound exceeded upper bound on probe belief";
  return new _M0TP414muziyongshixin9moonpomdp3src7certify16PomdpCertificate(ok, upper_viol, lower_viol, order_viol, start_lower, start_upper, start_gap, probes.len, reason);
}
function _M0FP414muziyongshixin9moonpomdp3src7certify13sample__index(probs, rng) {
  return _M0MP414muziyongshixin9moonpomdp3src6solver3Rng19sample__categorical(rng, probs);
}
function _M0FP414muziyongshixin9moonpomdp3src7certify25simulate__episode_2einner(pomdp, policy, horizon, seed) {
  const rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed);
  const n = pomdp.states.len;
  const k = pomdp.observations.len;
  const gamma = pomdp.discount;
  let belief = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
  let state = _M0FP414muziyongshixin9moonpomdp3src7certify13sample__index(belief.probs, rng);
  let total_return = 0;
  let disc = 1;
  const trace = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src7certify9TraceStepE([], 0);
  let _tmp = 0;
  while (true) {
    const step = _tmp;
    if (step < horizon) {
      const action = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet12best__action(policy, belief);
      const reward = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, state, action);
      total_return = total_return + disc * reward;
      disc = disc * gamma;
      const t_row = _M0MPC15array5Array4makeGdE(n, 0);
      let _tmp$2 = 0;
      while (true) {
        const sp = _tmp$2;
        if (sp < n) {
          const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(pomdp, state, action, sp);
          if (sp < 0 || sp >= t_row.len) {
            $panic();
          }
          t_row.buf[sp] = _bind;
          _tmp$2 = sp + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const next_state = _M0FP414muziyongshixin9moonpomdp3src7certify13sample__index(t_row, rng);
      const o_row = _M0MPC15array5Array4makeGdE(k, 0);
      let _tmp$3 = 0;
      while (true) {
        const o = _tmp$3;
        if (o < k) {
          const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(pomdp, action, next_state, o);
          if (o < 0 || o >= o_row.len) {
            $panic();
          }
          o_row.buf[o] = _bind;
          _tmp$3 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const obs = _M0FP414muziyongshixin9moonpomdp3src7certify13sample__index(o_row, rng);
      const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp14update__belief(pomdp, belief, action, obs);
      let next_belief;
      if (_bind === undefined) {
        next_belief = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
      } else {
        const _Some = _bind;
        const _x = _Some;
        next_belief = _x._0;
      }
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(trace, new _M0TP414muziyongshixin9moonpomdp3src7certify9TraceStep(step, state, action, obs, reward, belief, next_belief, _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(belief), _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(next_belief)));
      state = next_state;
      belief = next_belief;
      _tmp = step + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return { _0: total_return, _1: trace };
}
function _M0FP414muziyongshixin9moonpomdp3src7certify28evaluate__policy__mc_2einner(pomdp, policy, episodes, horizon, seed) {
  const returns = new _M0TPB5ArrayGdE([], 0);
  let sum = 0;
  let min_r = 1e+300;
  let max_r = -1e+300;
  const master_rng = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng3new(seed);
  let _tmp = 0;
  while (true) {
    const _ep = _tmp;
    if (_ep < episodes) {
      const ep_seed = _M0MP414muziyongshixin9moonpomdp3src6solver3Rng9next__u64(master_rng);
      const _bind = _M0FP414muziyongshixin9moonpomdp3src7certify25simulate__episode_2einner(pomdp, policy, horizon, ep_seed);
      const _ret = _bind._0;
      _M0MPC15array5Array4pushGdE(returns, _ret);
      sum = sum + _ret;
      if (_ret < min_r) {
        min_r = _ret;
      }
      if (_ret > max_r) {
        max_r = _ret;
      }
      _tmp = _ep + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const n_f = episodes + 0;
  const mean = sum / n_f;
  let sq = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < episodes) {
      if (i < 0 || i >= returns.len) {
        $panic();
      }
      const d = returns.buf[i] - mean;
      sq = sq + d * d;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const variance = episodes > 1 ? sq / ((episodes - 1 | 0) + 0) : 0;
  const std_dev = Math.sqrt(variance);
  const ci95 = 1.96 * std_dev / Math.sqrt(n_f);
  return new _M0TP414muziyongshixin9moonpomdp3src7certify9EvalStats(episodes, horizon, mean, std_dev, ci95, min_r, max_r);
}
function _M0FP414muziyongshixin9moonpomdp3src6format21to__cassandra__string(pomdp) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "# Generated by moonpomdp (canonical Cassandra .pomdp)\n";
  buf.val = `${buf.val}${_p}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$2 = "# Model: ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, pomdp.name);
  const _p$3 = "\n\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "discount: ";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, pomdp.discount);
  const _p$6 = "\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  const _p$7 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$7}`;
  const _p$8 = "values: reward\n";
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "states:";
  buf.val = `${buf.val}${_p$9}`;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < pomdp.states.len) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$10 = " ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
      const _bind = pomdp.states;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind.buf[i]);
      const _p$11 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$11}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  const _p$10 = "actions:";
  buf.val = `${buf.val}${_p$10}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < pomdp.actions.len) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$11 = " ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
      const _bind = pomdp.actions;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind.buf[i]);
      const _p$12 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$12}`;
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  const _p$11 = "observations:";
  buf.val = `${buf.val}${_p$11}`;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < pomdp.observations.len) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$12 = " ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
      const _bind = pomdp.observations;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind.buf[i]);
      const _p$13 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$13}`;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
  const _p$12 = "start:";
  buf.val = `${buf.val}${_p$12}`;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < pomdp.start.len) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = " ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$13}`;
      const _bind = pomdp.start;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, _bind.buf[i]);
      const _p$14 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$14}`;
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$13 = "\n\n";
  buf.val = `${buf.val}${_p$13}`;
  const ns = pomdp.states.len;
  const na = pomdp.actions.len;
  const no = pomdp.observations.len;
  let _tmp$5 = 0;
  while (true) {
    const a = _tmp$5;
    if (a < na) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "T: ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      const _bind = pomdp.actions;
      if (a < 0 || a >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind.buf[a]);
      const _p$15 = "\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      const _p$16 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$16}`;
      let _tmp$6 = 0;
      while (true) {
        const s = _tmp$6;
        if (s < ns) {
          let _tmp$7 = 0;
          while (true) {
            const sp = _tmp$7;
            if (sp < ns) {
              if (sp > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
              }
              const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp10transition(pomdp, s, a, sp));
              const _p$17 = _string_builder$4.val;
              buf.val = `${buf.val}${_p$17}`;
              _tmp$7 = sp + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
          _tmp$6 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp$5 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$6 = 0;
  while (true) {
    const a = _tmp$6;
    if (a < na) {
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "O: ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
      const _bind = pomdp.actions;
      if (a < 0 || a >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind.buf[a]);
      const _p$15 = "\n";
      _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
      const _p$16 = _string_builder$3.val;
      buf.val = `${buf.val}${_p$16}`;
      let _tmp$7 = 0;
      while (true) {
        const sp = _tmp$7;
        if (sp < ns) {
          let _tmp$8 = 0;
          while (true) {
            const o = _tmp$8;
            if (o < no) {
              if (o > 0) {
                _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
              }
              const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp23obs__prob__given__state(pomdp, a, sp, o));
              const _p$17 = _string_builder$4.val;
              buf.val = `${buf.val}${_p$17}`;
              _tmp$8 = o + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
          _tmp$7 = sp + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0IPB13StringBuilderPB6Logger11write__char(buf, 10);
      _tmp$6 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$7 = 0;
  while (true) {
    const a = _tmp$7;
    if (a < na) {
      let _tmp$8 = 0;
      while (true) {
        const s = _tmp$8;
        if (s < ns) {
          const r = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp6reward(pomdp, s, a);
          if (r !== 0) {
            const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$14 = "R: ";
            _string_builder$3.val = `${_string_builder$3.val}${_p$14}`;
            const _bind = pomdp.actions;
            if (a < 0 || a >= _bind.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind.buf[a]);
            const _p$15 = " : ";
            _string_builder$3.val = `${_string_builder$3.val}${_p$15}`;
            const _bind$2 = pomdp.states;
            if (s < 0 || s >= _bind$2.len) {
              $panic();
            }
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _bind$2.buf[s]);
            const _p$16 = " : * : * ";
            _string_builder$3.val = `${_string_builder$3.val}${_p$16}`;
            _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, r);
            const _p$17 = "\n";
            _string_builder$3.val = `${_string_builder$3.val}${_p$17}`;
            const _p$18 = _string_builder$3.val;
            buf.val = `${buf.val}${_p$18}`;
          }
          _tmp$8 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$7 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(self) {
  if (self.pos < self.tokens.len) {
    const _bind = self.tokens;
    const _bind$2 = self.pos;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  } else {
    const _bind = self.tokens;
    const _bind$2 = self.tokens.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  }
}
function _M0MP414muziyongshixin9moonpomdp3src6format6Parser8peek__at(self, offset) {
  const idx = self.pos + offset | 0;
  if (idx < self.tokens.len) {
    const _bind = self.tokens;
    if (idx < 0 || idx >= _bind.len) {
      $panic();
    }
    return _bind.buf[idx];
  } else {
    const _bind = self.tokens;
    const _bind$2 = self.tokens.len - 1 | 0;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2];
  }
}
function _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(self) {
  const tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(self);
  if ((self.pos + 1 | 0) < self.tokens.len) {
    self.pos = self.pos + 1 | 0;
  }
  return tok;
}
function _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(self, ctx) {
  const tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(self);
  const _bind = tok.kind;
  if (_bind.$tag === 0) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(undefined);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "expected ':' in ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, ctx);
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(tok.span, _string_builder.val));
  }
}
function _M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p) {
  const t0 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p);
  const _bind = t0.kind;
  switch (_bind.$tag) {
    case 4: {
      return true;
    }
    case 2: {
      const _Word = _bind;
      const _w = _Word._0;
      if (_w === "discount" || (_w === "values" || (_w === "states" || (_w === "actions" || (_w === "observations" || (_w === "T" || (_w === "O" || _w === "R"))))))) {
        const _bind$2 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser8peek__at(p, 1).kind;
        if (_bind$2.$tag === 0) {
          return true;
        } else {
          return false;
        }
      } else {
        if (_w === "start") {
          const _bind$2 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser8peek__at(p, 1).kind;
          switch (_bind$2.$tag) {
            case 0: {
              return true;
            }
            case 2: {
              const _Word$2 = _bind$2;
              const _sub = _Word$2._0;
              if (_sub === "include" || _sub === "exclude") {
                const _bind$3 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser8peek__at(p, 2).kind;
                let _tmp;
                if (_bind$3.$tag === 0) {
                  _tmp = true;
                } else {
                  _tmp = false;
                }
                return _tmp;
              } else {
                return false;
              }
            }
            default: {
              return false;
            }
          }
        } else {
          return false;
        }
      }
    }
    default: {
      return false;
    }
  }
}
function _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(self, ctx) {
  const tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(self);
  const _bind = tok.kind;
  if (_bind.$tag === 3) {
    const _Number = _bind;
    const _v = _Number._0;
    return new _M0DTPC16result6ResultGdRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(_v);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "expected number in ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, ctx);
    return new _M0DTPC16result6ResultGdRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(tok.span, _string_builder.val));
  }
}
function _M0FP414muziyongshixin9moonpomdp3src6format18parse__nonneg__int(tok) {
  const _bind = tok.kind;
  if (_bind.$tag === 3) {
    const _Number = _bind;
    const _v = _Number._0;
    const _raw = _Number._1;
    const chars = _M0MPC16string6String9to__array(_raw);
    if (chars.len === 0) {
      return undefined;
    }
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < chars.len) {
        let _tmp$2;
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        if (chars.buf[i] < 48) {
          _tmp$2 = true;
        } else {
          if (i < 0 || i >= chars.len) {
            $panic();
          }
          _tmp$2 = chars.buf[i] > 57;
        }
        if (_tmp$2) {
          return undefined;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const iv = _M0MPC16double6Double7to__int(_v);
    return iv >= 0 && iv + 0 === _v ? iv : undefined;
  } else {
    return undefined;
  }
}
function _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(tok, names, kind) {
  const _bind = tok.kind;
  switch (_bind.$tag) {
    case 1: {
      const all = new _M0TPB5ArrayGiE([], 0);
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < names.len) {
          _M0MPC15array5Array4pushGiE(all, i);
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(all);
    }
    case 2: {
      const _Word = _bind;
      const _w = _Word._0;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < names.len) {
          if (i < 0 || i >= names.len) {
            $panic();
          }
          if (names.buf[i] === _w) {
            return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(new _M0TPB5ArrayGiE([i], 1));
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnknownSymbol(tok.span, kind, _w));
    }
    case 3: {
      const _Number = _bind;
      const _raw = _Number._1;
      const _bind$2 = _M0FP414muziyongshixin9moonpomdp3src6format18parse__nonneg__int(tok);
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _idx = _Some;
        if (_idx >= 0 && _idx < names.len) {
          return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(new _M0TPB5ArrayGiE([_idx], 1));
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < names.len) {
          if (i < 0 || i >= names.len) {
            $panic();
          }
          if (names.buf[i] === _raw) {
            return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(new _M0TPB5ArrayGiE([i], 1));
          }
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnknownSymbol(tok.span, kind, _raw));
    }
    default: {
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "expected ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, kind);
      const _p$2 = " identifier or '*'";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return new _M0DTPC16result6ResultGRPB5ArrayGiERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(tok.span, _string_builder.val));
    }
  }
}
function _M0FP414muziyongshixin9moonpomdp3src6format17parse__name__list(p, prefix, kind) {
  const first = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p);
  if (!_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
    const _bind = _M0FP414muziyongshixin9moonpomdp3src6format18parse__nonneg__int(first);
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _count = _Some;
      if (_count > 0) {
        const saved = p.pos;
        _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
        if (_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
          const names = new _M0TPB5ArrayGsE([], 0);
          let _tmp = 0;
          while (true) {
            const i = _tmp;
            if (i < _count) {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              _M0MPB13StringBuilder13write__objectGsE(_string_builder, prefix);
              _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
              _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(names, _string_builder.val);
              _tmp = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return new _M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(names);
        } else {
          p.pos = saved;
        }
      }
    }
  }
  const names = new _M0TPB5ArrayGsE([], 0);
  while (true) {
    if (!_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
      const tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
      const _bind = tok.kind;
      switch (_bind.$tag) {
        case 2: {
          const _Word = _bind;
          const _w = _Word._0;
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(names, _w);
          break;
        }
        case 3: {
          const _Number = _bind;
          const _raw = _Number._1;
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(names, _raw);
          break;
        }
        default: {
          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          const _p = "expected ";
          _string_builder.val = `${_string_builder.val}${_p}`;
          _M0MPB13StringBuilder13write__objectGsE(_string_builder, kind);
          const _p$2 = " name";
          _string_builder.val = `${_string_builder.val}${_p$2}`;
          return new _M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(tok.span, _string_builder.val));
        }
      }
      continue;
    } else {
      break;
    }
  }
  if (names.len === 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "empty ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, kind);
    const _p$2 = " declaration";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    return new _M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(_M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).span, _string_builder.val));
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGsERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(names);
}
function _M0FP414muziyongshixin9moonpomdp3src6format15is__ident__char(ch) {
  return ch >= 97 && ch <= 122 || (ch >= 65 && ch <= 90 || (ch >= 48 && ch <= 57 || (ch === 95 || (ch === 45 || (ch === 46 || (ch === 43 || ch === 47))))));
}
function _M0FP414muziyongshixin9moonpomdp3src6format14is__whitespace(ch) {
  return ch === 32 || (ch === 9 || (ch === 13 || ch === 10));
}
function _M0FP414muziyongshixin9moonpomdp3src6format18try__parse__number(raw) {
  const chars = _M0MPC16string6String9to__array(raw);
  if (chars.len === 0) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  if (0 >= chars.len) {
    $panic();
  }
  const c0 = chars.buf[0];
  const valid_start = c0 >= 48 && c0 <= 57 || (c0 === 45 || (c0 === 43 || c0 === 46));
  if (!valid_start) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let has_digit = false;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const c = chars.buf[i];
      if (c >= 48 && c <= 57) {
        has_digit = true;
      } else {
        if (c !== 46 && (c !== 45 && (c !== 43 && (c !== 101 && c !== 69)))) {
          return _M0DTPC16option6OptionGdE4None__;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!has_digit) {
    return _M0DTPC16option6OptionGdE4None__;
  }
  let normalized;
  if (c0 === 43) {
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    let _tmp$2 = 1;
    while (true) {
      const i = _tmp$2;
      if (i < chars.len) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[i]);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    normalized = buf.val;
  } else {
    normalized = raw;
  }
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(new _M0TPC16string10StringView(normalized, 0, normalized.length));
    let _tmp$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp$2 = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16option6OptionGdE4Some(_tmp$2);
  }
  return _M0DTPC16option6OptionGdE4None__;
}
function _M0FP414muziyongshixin9moonpomdp3src6format8tokenize(input) {
  const chars = _M0MPC16string6String9to__array(input);
  const n = chars.len;
  const tokens = new _M0TPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenE([], 0);
  let i = 0;
  let line = 1;
  let col = 1;
  while (true) {
    if (i < n) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      const ch = chars.buf[_bind];
      if (ch === 35) {
        while (true) {
          let _tmp;
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = chars.buf[_bind$2] !== 10;
          } else {
            _tmp = false;
          }
          if (_tmp) {
            i = i + 1 | 0;
            col = col + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        continue;
      }
      if (_M0FP414muziyongshixin9moonpomdp3src6format14is__whitespace(ch)) {
        if (ch === 10) {
          line = line + 1 | 0;
          col = 1;
        } else {
          col = col + 1 | 0;
        }
        i = i + 1 | 0;
        continue;
      }
      const span = new _M0TP414muziyongshixin9moonpomdp3src6format4Span(line, col);
      if (ch === 58) {
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(tokens, new _M0TP414muziyongshixin9moonpomdp3src6format5Token(_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind5Colon__, span));
        i = i + 1 | 0;
        col = col + 1 | 0;
        continue;
      }
      if (ch === 42) {
        _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(tokens, new _M0TP414muziyongshixin9moonpomdp3src6format5Token(_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Star__, span));
        i = i + 1 | 0;
        col = col + 1 | 0;
        continue;
      }
      if (_M0FP414muziyongshixin9moonpomdp3src6format15is__ident__char(ch)) {
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        while (true) {
          let _tmp;
          if (i < n) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _tmp = _M0FP414muziyongshixin9moonpomdp3src6format15is__ident__char(chars.buf[_bind$2]);
          } else {
            _tmp = false;
          }
          if (_tmp) {
            const _bind$2 = i;
            if (_bind$2 < 0 || _bind$2 >= chars.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, chars.buf[_bind$2]);
            i = i + 1 | 0;
            col = col + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const raw = buf.val;
        const _bind$2 = _M0FP414muziyongshixin9moonpomdp3src6format18try__parse__number(raw);
        if (_bind$2.$tag === 1) {
          const _Some = _bind$2;
          const _v = _Some._0;
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(tokens, new _M0TP414muziyongshixin9moonpomdp3src6format5Token(new _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind6Number(_v, raw), span));
        } else {
          _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(tokens, new _M0TP414muziyongshixin9moonpomdp3src6format5Token(new _M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind4Word(raw), span));
        }
        continue;
      }
      return new _M0DTPC16result6ResultGRPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenERP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedChar(span, ch));
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(tokens, new _M0TP414muziyongshixin9moonpomdp3src6format5Token(_M0DTP414muziyongshixin9moonpomdp3src6format9TokenKind3Eof__, new _M0TP414muziyongshixin9moonpomdp3src6format4Span(line, col)));
  return new _M0DTPC16result6ResultGRPB5ArrayGRP414muziyongshixin9moonpomdp3src6format5TokenERP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(tokens);
}
function _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN14ensure__tablesS3892(_env) {
  const actions = _env._9;
  const o_arr = _env._8;
  const tables_init = _env._7;
  const observations = _env._6;
  const t_table = _env._5;
  const r4_table = _env._4;
  const states = _env._3;
  const s_arr = _env._2;
  const o_table = _env._1;
  const a_arr = _env._0;
  if (tables_init.val) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(undefined);
  }
  const _bind = states.val;
  const _bind$2 = actions.val;
  const _bind$3 = observations.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eMissingSection("states"));
  } else {
    const _Some = _bind;
    const _ss = _Some;
    if (_bind$2 === undefined) {
      return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eMissingSection("actions"));
    } else {
      const _Some$2 = _bind$2;
      const _aa = _Some$2;
      if (_bind$3 === undefined) {
        return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eMissingSection("observations"));
      } else {
        const _Some$3 = _bind$3;
        const _oo = _Some$3;
        s_arr.val = _ss;
        a_arr.val = _aa;
        o_arr.val = _oo;
        const ns = _ss.len;
        const na = _aa.len;
        const no = _oo.len;
        t_table.val = _M0MPC15array5Array4makeGdE(Math.imul(Math.imul(na, ns) | 0, ns) | 0, 0);
        o_table.val = _M0MPC15array5Array4makeGdE(Math.imul(Math.imul(na, ns) | 0, no) | 0, 0);
        r4_table.val = _M0MPC15array5Array4makeGdE(Math.imul(Math.imul(Math.imul(na, ns) | 0, ns) | 0, no) | 0, 0);
        tables_init.val = true;
        return new _M0DTPC16result6ResultGuRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einner(input, name) {
  const _bind = _M0FP414muziyongshixin9moonpomdp3src6format8tokenize(input);
  let tokens;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    tokens = _ok._0;
  } else {
    return _bind;
  }
  const p = new _M0TP414muziyongshixin9moonpomdp3src6format6Parser(tokens, 0);
  let discount = _M0DTPC16option6OptionGdE4None__;
  let is_cost = false;
  const states = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  const actions = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  const observations = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  let start_spec = _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec5Unset__;
  const tables_init = new _M0TPB8MutLocalGbE(false);
  const t_table = new _M0TPB8MutLocalGRPB5ArrayGdEE(new _M0TPB5ArrayGdE([], 0));
  const o_table = new _M0TPB8MutLocalGRPB5ArrayGdEE(new _M0TPB5ArrayGdE([], 0));
  const r4_table = new _M0TPB8MutLocalGRPB5ArrayGdEE(new _M0TPB5ArrayGdE([], 0));
  const s_arr = new _M0TPB8MutLocalGRPB5ArrayGsEE(new _M0TPB5ArrayGsE([], 0));
  const a_arr = new _M0TPB8MutLocalGRPB5ArrayGsEE(new _M0TPB5ArrayGsE([], 0));
  const o_arr = new _M0TPB8MutLocalGRPB5ArrayGsEE(new _M0TPB5ArrayGsE([], 0));
  const _env = { _0: a_arr, _1: o_table, _2: s_arr, _3: states, _4: r4_table, _5: t_table, _6: observations, _7: tables_init, _8: o_arr, _9: actions };
  while (true) {
    const _bind$2 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
    let _tmp;
    if (_bind$2.$tag === 4) {
      _tmp = true;
    } else {
      _tmp = false;
    }
    if (!_tmp) {
      const head = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
      _L: {
        _L$2: {
          const _bind$3 = head.kind;
          if (_bind$3.$tag === 2) {
            const _Word = _bind$3;
            const _x = _Word._0;
            switch (_x) {
              case "discount": {
                const _bind$4 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "discount");
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  _ok._0;
                } else {
                  return _bind$4;
                }
                const _bind$5 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "discount");
                let _tmp$2;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  _tmp$2 = _ok._0;
                } else {
                  return _bind$5;
                }
                discount = new _M0DTPC16option6OptionGdE4Some(_tmp$2);
                break;
              }
              case "values": {
                const _bind$6 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "values");
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _ok._0;
                } else {
                  return _bind$6;
                }
                const tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                _L$3: {
                  _L$4: {
                    const _bind$7 = tok.kind;
                    if (_bind$7.$tag === 2) {
                      const _Word$2 = _bind$7;
                      const _x$2 = _Word$2._0;
                      switch (_x$2) {
                        case "reward": {
                          is_cost = false;
                          break;
                        }
                        case "cost": {
                          is_cost = true;
                          break;
                        }
                        default: {
                          break _L$4;
                        }
                      }
                    } else {
                      break _L$4;
                    }
                    break _L$3;
                  }
                  return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(tok.span, "expected 'reward' or 'cost' after 'values:'"));
                }
                break;
              }
              case "states": {
                const _bind$7 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "states");
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _ok._0;
                } else {
                  return _bind$7;
                }
                const _bind$8 = _M0FP414muziyongshixin9moonpomdp3src6format17parse__name__list(p, "s", "state");
                let _tmp$3;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$3 = _ok._0;
                } else {
                  return _bind$8;
                }
                states.val = _tmp$3;
                break;
              }
              case "actions": {
                const _bind$9 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "actions");
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _ok._0;
                } else {
                  return _bind$9;
                }
                const _bind$10 = _M0FP414muziyongshixin9moonpomdp3src6format17parse__name__list(p, "a", "action");
                let _tmp$4;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$4 = _ok._0;
                } else {
                  return _bind$10;
                }
                actions.val = _tmp$4;
                break;
              }
              case "observations": {
                const _bind$11 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "observations");
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _ok._0;
                } else {
                  return _bind$11;
                }
                const _bind$12 = _M0FP414muziyongshixin9moonpomdp3src6format17parse__name__list(p, "o", "observation");
                let _tmp$5;
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _tmp$5 = _ok._0;
                } else {
                  return _bind$12;
                }
                observations.val = _tmp$5;
                break;
              }
              case "start": {
                _L$4: {
                  _L$5: {
                    const _bind$13 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                    switch (_bind$13.$tag) {
                      case 2: {
                        const _Word$2 = _bind$13;
                        const _x$2 = _Word$2._0;
                        switch (_x$2) {
                          case "include": {
                            _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            const _bind$14 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "start include");
                            if (_bind$14.$tag === 1) {
                              const _ok = _bind$14;
                              _ok._0;
                            } else {
                              return _bind$14;
                            }
                            const inc = new _M0TPB5ArrayGsE([], 0);
                            while (true) {
                              if (!_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
                                const t = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                                const _bind$15 = t.kind;
                                switch (_bind$15.$tag) {
                                  case 2: {
                                    const _Word$3 = _bind$15;
                                    const _w = _Word$3._0;
                                    _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(inc, _w);
                                    break;
                                  }
                                  case 3: {
                                    const _Number = _bind$15;
                                    const _raw = _Number._1;
                                    _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(inc, _raw);
                                    break;
                                  }
                                  default: {
                                    return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(t.span, "expected state in start include"));
                                  }
                                }
                                continue;
                              } else {
                                break;
                              }
                            }
                            start_spec = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Include(inc);
                            break;
                          }
                          case "exclude": {
                            _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            const _bind$15 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "start exclude");
                            if (_bind$15.$tag === 1) {
                              const _ok = _bind$15;
                              _ok._0;
                            } else {
                              return _bind$15;
                            }
                            const exc = new _M0TPB5ArrayGsE([], 0);
                            while (true) {
                              if (!_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
                                const t = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                                const _bind$16 = t.kind;
                                switch (_bind$16.$tag) {
                                  case 2: {
                                    const _Word$3 = _bind$16;
                                    const _w = _Word$3._0;
                                    _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(exc, _w);
                                    break;
                                  }
                                  case 3: {
                                    const _Number = _bind$16;
                                    const _raw = _Number._1;
                                    _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(exc, _raw);
                                    break;
                                  }
                                  default: {
                                    return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(t.span, "expected state in start exclude"));
                                  }
                                }
                                continue;
                              } else {
                                break;
                              }
                            }
                            start_spec = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Exclude(exc);
                            break;
                          }
                          default: {
                            break _L$5;
                          }
                        }
                        break;
                      }
                      case 0: {
                        _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                        const _bind$16 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                        switch (_bind$16.$tag) {
                          case 2: {
                            const _Word$3 = _bind$16;
                            const _x$3 = _Word$3._0;
                            if (_x$3 === "uniform") {
                              _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                              start_spec = _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec7Uniform__;
                            } else {
                              const st_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                              start_spec = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec6Single(st_tok);
                            }
                            break;
                          }
                          case 3: {
                            const first_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            if (_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
                              start_spec = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec6Single(first_tok);
                            } else {
                              const vals = new _M0TPB5ArrayGdE([], 0);
                              const _bind$17 = first_tok.kind;
                              if (_bind$17.$tag === 3) {
                                const _Number = _bind$17;
                                const _v = _Number._0;
                                _M0MPC15array5Array4pushGdE(vals, _v);
                              }
                              while (true) {
                                if (!_M0FP414muziyongshixin9moonpomdp3src6format19is__statement__head(p)) {
                                  const _bind$18 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "start distribution");
                                  let _tmp$6;
                                  if (_bind$18.$tag === 1) {
                                    const _ok = _bind$18;
                                    _tmp$6 = _ok._0;
                                  } else {
                                    return _bind$18;
                                  }
                                  _M0MPC15array5Array4pushGdE(vals, _tmp$6);
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              start_spec = new _M0DTP414muziyongshixin9moonpomdp3src6format9StartSpec8Explicit(vals);
                            }
                            break;
                          }
                          default: {
                            return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(_M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).span, "expected 'uniform', state, or probability distribution after 'start:'"));
                          }
                        }
                        break;
                      }
                      default: {
                        break _L$5;
                      }
                    }
                    break _L$4;
                  }
                  return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(_M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).span, "expected ':', 'include:', or 'exclude:' after 'start'"));
                }
                break;
              }
              case "T": {
                const _bind$13 = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN14ensure__tablesS3892(_env);
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  _ok._0;
                } else {
                  return _bind$13;
                }
                const ns = s_arr.val.len;
                const _bind$14 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "T");
                if (_bind$14.$tag === 1) {
                  const _ok = _bind$14;
                  _ok._0;
                } else {
                  return _bind$14;
                }
                const act_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                const _bind$15 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(act_tok, a_arr.val, "action");
                let acts;
                if (_bind$15.$tag === 1) {
                  const _ok = _bind$15;
                  acts = _ok._0;
                } else {
                  return _bind$15;
                }
                const _bind$16 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                if (_bind$16.$tag === 0) {
                  _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                  const s_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                  const _bind$17 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(s_tok, s_arr.val, "state");
                  let starts;
                  if (_bind$17.$tag === 1) {
                    const _ok = _bind$17;
                    starts = _ok._0;
                  } else {
                    return _bind$17;
                  }
                  const _bind$18 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                  if (_bind$18.$tag === 0) {
                    _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                    const e_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                    const _bind$19 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(e_tok, s_arr.val, "state");
                    let ends;
                    if (_bind$19.$tag === 1) {
                      const _ok = _bind$19;
                      ends = _ok._0;
                    } else {
                      return _bind$19;
                    }
                    const _bind$20 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "T probability");
                    let prob;
                    if (_bind$20.$tag === 1) {
                      const _ok = _bind$20;
                      prob = _ok._0;
                    } else {
                      return _bind$20;
                    }
                    let _tmp$6 = 0;
                    while (true) {
                      const ia = _tmp$6;
                      if (ia < acts.len) {
                        if (ia < 0 || ia >= acts.len) {
                          $panic();
                        }
                        const a = acts.buf[ia];
                        let _tmp$7 = 0;
                        while (true) {
                          const is_ = _tmp$7;
                          if (is_ < starts.len) {
                            if (is_ < 0 || is_ >= starts.len) {
                              $panic();
                            }
                            const s = starts.buf[is_];
                            let _tmp$8 = 0;
                            while (true) {
                              const ie = _tmp$8;
                              if (ie < ends.len) {
                                if (ie < 0 || ie >= ends.len) {
                                  $panic();
                                }
                                const sp = ends.buf[ie];
                                const _bind$21 = t_table.val;
                                const _bind$22 = ((Math.imul(Math.imul(a, ns) | 0, ns) | 0) + (Math.imul(s, ns) | 0) | 0) + sp | 0;
                                if (_bind$22 < 0 || _bind$22 >= _bind$21.len) {
                                  $panic();
                                }
                                _bind$21.buf[_bind$22] = prob;
                                _tmp$8 = ie + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            _tmp$7 = is_ + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$6 = ia + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  } else {
                    _L$5: {
                      _L$6: {
                        const _bind$19 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                        if (_bind$19.$tag === 2) {
                          const _Word$2 = _bind$19;
                          const _x$2 = _Word$2._0;
                          if (_x$2 === "uniform") {
                            _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            const u = 1 / (ns + 0);
                            let _tmp$6 = 0;
                            while (true) {
                              const ia = _tmp$6;
                              if (ia < acts.len) {
                                if (ia < 0 || ia >= acts.len) {
                                  $panic();
                                }
                                const a = acts.buf[ia];
                                let _tmp$7 = 0;
                                while (true) {
                                  const is_ = _tmp$7;
                                  if (is_ < starts.len) {
                                    if (is_ < 0 || is_ >= starts.len) {
                                      $panic();
                                    }
                                    const s = starts.buf[is_];
                                    let _tmp$8 = 0;
                                    while (true) {
                                      const sp = _tmp$8;
                                      if (sp < ns) {
                                        const _bind$20 = t_table.val;
                                        const _bind$21 = ((Math.imul(Math.imul(a, ns) | 0, ns) | 0) + (Math.imul(s, ns) | 0) | 0) + sp | 0;
                                        if (_bind$21 < 0 || _bind$21 >= _bind$20.len) {
                                          $panic();
                                        }
                                        _bind$20.buf[_bind$21] = u;
                                        _tmp$8 = sp + 1 | 0;
                                        continue;
                                      } else {
                                        break;
                                      }
                                    }
                                    _tmp$7 = is_ + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                _tmp$6 = ia + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                          } else {
                            break _L$6;
                          }
                        } else {
                          break _L$6;
                        }
                        break _L$5;
                      }
                      const row = new _M0TPB5ArrayGdE([], 0);
                      let _tmp$6 = 0;
                      while (true) {
                        const _sp = _tmp$6;
                        if (_sp < ns) {
                          const _bind$19 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "T row");
                          let _tmp$7;
                          if (_bind$19.$tag === 1) {
                            const _ok = _bind$19;
                            _tmp$7 = _ok._0;
                          } else {
                            return _bind$19;
                          }
                          _M0MPC15array5Array4pushGdE(row, _tmp$7);
                          _tmp$6 = _sp + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      let _tmp$7 = 0;
                      while (true) {
                        const ia = _tmp$7;
                        if (ia < acts.len) {
                          if (ia < 0 || ia >= acts.len) {
                            $panic();
                          }
                          const a = acts.buf[ia];
                          let _tmp$8 = 0;
                          while (true) {
                            const is_ = _tmp$8;
                            if (is_ < starts.len) {
                              if (is_ < 0 || is_ >= starts.len) {
                                $panic();
                              }
                              const s = starts.buf[is_];
                              let _tmp$9 = 0;
                              while (true) {
                                const sp = _tmp$9;
                                if (sp < ns) {
                                  const _bind$19 = t_table.val;
                                  const _bind$20 = ((Math.imul(Math.imul(a, ns) | 0, ns) | 0) + (Math.imul(s, ns) | 0) | 0) + sp | 0;
                                  if (sp < 0 || sp >= row.len) {
                                    $panic();
                                  }
                                  const _bind$21 = row.buf[sp];
                                  if (_bind$20 < 0 || _bind$20 >= _bind$19.len) {
                                    $panic();
                                  }
                                  _bind$19.buf[_bind$20] = _bind$21;
                                  _tmp$9 = sp + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              _tmp$8 = is_ + 1 | 0;
                              continue;
                            } else {
                              break;
                            }
                          }
                          _tmp$7 = ia + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                    }
                  }
                } else {
                  _L$5: {
                    _L$6: {
                      const _bind$17 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                      if (_bind$17.$tag === 2) {
                        const _Word$2 = _bind$17;
                        const _x$2 = _Word$2._0;
                        switch (_x$2) {
                          case "uniform": {
                            _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            const u = 1 / (ns + 0);
                            let _tmp$6 = 0;
                            while (true) {
                              const ia = _tmp$6;
                              if (ia < acts.len) {
                                if (ia < 0 || ia >= acts.len) {
                                  $panic();
                                }
                                const a = acts.buf[ia];
                                let _tmp$7 = 0;
                                while (true) {
                                  const s = _tmp$7;
                                  if (s < ns) {
                                    let _tmp$8 = 0;
                                    while (true) {
                                      const sp = _tmp$8;
                                      if (sp < ns) {
                                        const _bind$18 = t_table.val;
                                        const _bind$19 = ((Math.imul(Math.imul(a, ns) | 0, ns) | 0) + (Math.imul(s, ns) | 0) | 0) + sp | 0;
                                        if (_bind$19 < 0 || _bind$19 >= _bind$18.len) {
                                          $panic();
                                        }
                                        _bind$18.buf[_bind$19] = u;
                                        _tmp$8 = sp + 1 | 0;
                                        continue;
                                      } else {
                                        break;
                                      }
                                    }
                                    _tmp$7 = s + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                _tmp$6 = ia + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            break;
                          }
                          case "identity": {
                            _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            let _tmp$7 = 0;
                            while (true) {
                              const ia = _tmp$7;
                              if (ia < acts.len) {
                                if (ia < 0 || ia >= acts.len) {
                                  $panic();
                                }
                                const a = acts.buf[ia];
                                let _tmp$8 = 0;
                                while (true) {
                                  const s = _tmp$8;
                                  if (s < ns) {
                                    let _tmp$9 = 0;
                                    while (true) {
                                      const sp = _tmp$9;
                                      if (sp < ns) {
                                        const _bind$18 = t_table.val;
                                        const _bind$19 = ((Math.imul(Math.imul(a, ns) | 0, ns) | 0) + (Math.imul(s, ns) | 0) | 0) + sp | 0;
                                        const _bind$20 = s === sp ? 1 : 0;
                                        if (_bind$19 < 0 || _bind$19 >= _bind$18.len) {
                                          $panic();
                                        }
                                        _bind$18.buf[_bind$19] = _bind$20;
                                        _tmp$9 = sp + 1 | 0;
                                        continue;
                                      } else {
                                        break;
                                      }
                                    }
                                    _tmp$8 = s + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                _tmp$7 = ia + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            break;
                          }
                          default: {
                            break _L$6;
                          }
                        }
                      } else {
                        break _L$6;
                      }
                      break _L$5;
                    }
                    const mat = new _M0TPB5ArrayGdE([], 0);
                    let _tmp$6 = 0;
                    while (true) {
                      const _k = _tmp$6;
                      if (_k < (Math.imul(ns, ns) | 0)) {
                        const _bind$17 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "T matrix");
                        let _tmp$7;
                        if (_bind$17.$tag === 1) {
                          const _ok = _bind$17;
                          _tmp$7 = _ok._0;
                        } else {
                          return _bind$17;
                        }
                        _M0MPC15array5Array4pushGdE(mat, _tmp$7);
                        _tmp$6 = _k + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    let _tmp$7 = 0;
                    while (true) {
                      const ia = _tmp$7;
                      if (ia < acts.len) {
                        if (ia < 0 || ia >= acts.len) {
                          $panic();
                        }
                        const a = acts.buf[ia];
                        let _tmp$8 = 0;
                        while (true) {
                          const idx = _tmp$8;
                          if (idx < (Math.imul(ns, ns) | 0)) {
                            const _bind$17 = t_table.val;
                            const _bind$18 = (Math.imul(Math.imul(a, ns) | 0, ns) | 0) + idx | 0;
                            if (idx < 0 || idx >= mat.len) {
                              $panic();
                            }
                            const _bind$19 = mat.buf[idx];
                            if (_bind$18 < 0 || _bind$18 >= _bind$17.len) {
                              $panic();
                            }
                            _bind$17.buf[_bind$18] = _bind$19;
                            _tmp$8 = idx + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$7 = ia + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  }
                }
                break;
              }
              case "O": {
                const _bind$17 = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN14ensure__tablesS3892(_env);
                if (_bind$17.$tag === 1) {
                  const _ok = _bind$17;
                  _ok._0;
                } else {
                  return _bind$17;
                }
                const ns$2 = s_arr.val.len;
                const no = o_arr.val.len;
                const _bind$18 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "O");
                if (_bind$18.$tag === 1) {
                  const _ok = _bind$18;
                  _ok._0;
                } else {
                  return _bind$18;
                }
                const act_tok$2 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                const _bind$19 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(act_tok$2, a_arr.val, "action");
                let acts$2;
                if (_bind$19.$tag === 1) {
                  const _ok = _bind$19;
                  acts$2 = _ok._0;
                } else {
                  return _bind$19;
                }
                const _bind$20 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                if (_bind$20.$tag === 0) {
                  _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                  const e_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                  const _bind$21 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(e_tok, s_arr.val, "state");
                  let ends;
                  if (_bind$21.$tag === 1) {
                    const _ok = _bind$21;
                    ends = _ok._0;
                  } else {
                    return _bind$21;
                  }
                  const _bind$22 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                  if (_bind$22.$tag === 0) {
                    _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                    const o_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                    const _bind$23 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(o_tok, o_arr.val, "observation");
                    let obss;
                    if (_bind$23.$tag === 1) {
                      const _ok = _bind$23;
                      obss = _ok._0;
                    } else {
                      return _bind$23;
                    }
                    const _bind$24 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "O probability");
                    let prob;
                    if (_bind$24.$tag === 1) {
                      const _ok = _bind$24;
                      prob = _ok._0;
                    } else {
                      return _bind$24;
                    }
                    let _tmp$6 = 0;
                    while (true) {
                      const ia = _tmp$6;
                      if (ia < acts$2.len) {
                        if (ia < 0 || ia >= acts$2.len) {
                          $panic();
                        }
                        const a = acts$2.buf[ia];
                        let _tmp$7 = 0;
                        while (true) {
                          const ie = _tmp$7;
                          if (ie < ends.len) {
                            if (ie < 0 || ie >= ends.len) {
                              $panic();
                            }
                            const sp = ends.buf[ie];
                            let _tmp$8 = 0;
                            while (true) {
                              const io = _tmp$8;
                              if (io < obss.len) {
                                if (io < 0 || io >= obss.len) {
                                  $panic();
                                }
                                const o = obss.buf[io];
                                const _bind$25 = o_table.val;
                                const _bind$26 = ((Math.imul(Math.imul(a, ns$2) | 0, no) | 0) + (Math.imul(sp, no) | 0) | 0) + o | 0;
                                if (_bind$26 < 0 || _bind$26 >= _bind$25.len) {
                                  $panic();
                                }
                                _bind$25.buf[_bind$26] = prob;
                                _tmp$8 = io + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            _tmp$7 = ie + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$6 = ia + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  } else {
                    _L$5: {
                      _L$6: {
                        const _bind$23 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                        if (_bind$23.$tag === 2) {
                          const _Word$2 = _bind$23;
                          const _x$2 = _Word$2._0;
                          if (_x$2 === "uniform") {
                            _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                            const u = 1 / (no + 0);
                            let _tmp$6 = 0;
                            while (true) {
                              const ia = _tmp$6;
                              if (ia < acts$2.len) {
                                if (ia < 0 || ia >= acts$2.len) {
                                  $panic();
                                }
                                const a = acts$2.buf[ia];
                                let _tmp$7 = 0;
                                while (true) {
                                  const ie = _tmp$7;
                                  if (ie < ends.len) {
                                    if (ie < 0 || ie >= ends.len) {
                                      $panic();
                                    }
                                    const sp = ends.buf[ie];
                                    let _tmp$8 = 0;
                                    while (true) {
                                      const o = _tmp$8;
                                      if (o < no) {
                                        const _bind$24 = o_table.val;
                                        const _bind$25 = ((Math.imul(Math.imul(a, ns$2) | 0, no) | 0) + (Math.imul(sp, no) | 0) | 0) + o | 0;
                                        if (_bind$25 < 0 || _bind$25 >= _bind$24.len) {
                                          $panic();
                                        }
                                        _bind$24.buf[_bind$25] = u;
                                        _tmp$8 = o + 1 | 0;
                                        continue;
                                      } else {
                                        break;
                                      }
                                    }
                                    _tmp$7 = ie + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                _tmp$6 = ia + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                          } else {
                            break _L$6;
                          }
                        } else {
                          break _L$6;
                        }
                        break _L$5;
                      }
                      const row = new _M0TPB5ArrayGdE([], 0);
                      let _tmp$6 = 0;
                      while (true) {
                        const _o = _tmp$6;
                        if (_o < no) {
                          const _bind$23 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "O row");
                          let _tmp$7;
                          if (_bind$23.$tag === 1) {
                            const _ok = _bind$23;
                            _tmp$7 = _ok._0;
                          } else {
                            return _bind$23;
                          }
                          _M0MPC15array5Array4pushGdE(row, _tmp$7);
                          _tmp$6 = _o + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      let _tmp$7 = 0;
                      while (true) {
                        const ia = _tmp$7;
                        if (ia < acts$2.len) {
                          if (ia < 0 || ia >= acts$2.len) {
                            $panic();
                          }
                          const a = acts$2.buf[ia];
                          let _tmp$8 = 0;
                          while (true) {
                            const ie = _tmp$8;
                            if (ie < ends.len) {
                              if (ie < 0 || ie >= ends.len) {
                                $panic();
                              }
                              const sp = ends.buf[ie];
                              let _tmp$9 = 0;
                              while (true) {
                                const o = _tmp$9;
                                if (o < no) {
                                  const _bind$23 = o_table.val;
                                  const _bind$24 = ((Math.imul(Math.imul(a, ns$2) | 0, no) | 0) + (Math.imul(sp, no) | 0) | 0) + o | 0;
                                  if (o < 0 || o >= row.len) {
                                    $panic();
                                  }
                                  const _bind$25 = row.buf[o];
                                  if (_bind$24 < 0 || _bind$24 >= _bind$23.len) {
                                    $panic();
                                  }
                                  _bind$23.buf[_bind$24] = _bind$25;
                                  _tmp$9 = o + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              _tmp$8 = ie + 1 | 0;
                              continue;
                            } else {
                              break;
                            }
                          }
                          _tmp$7 = ia + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                    }
                  }
                } else {
                  _L$5: {
                    _L$6: {
                      const _bind$21 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                      if (_bind$21.$tag === 2) {
                        const _Word$2 = _bind$21;
                        const _x$2 = _Word$2._0;
                        if (_x$2 === "uniform") {
                          _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                          const u = 1 / (no + 0);
                          let _tmp$6 = 0;
                          while (true) {
                            const ia = _tmp$6;
                            if (ia < acts$2.len) {
                              if (ia < 0 || ia >= acts$2.len) {
                                $panic();
                              }
                              const a = acts$2.buf[ia];
                              let _tmp$7 = 0;
                              while (true) {
                                const sp = _tmp$7;
                                if (sp < ns$2) {
                                  let _tmp$8 = 0;
                                  while (true) {
                                    const o = _tmp$8;
                                    if (o < no) {
                                      const _bind$22 = o_table.val;
                                      const _bind$23 = ((Math.imul(Math.imul(a, ns$2) | 0, no) | 0) + (Math.imul(sp, no) | 0) | 0) + o | 0;
                                      if (_bind$23 < 0 || _bind$23 >= _bind$22.len) {
                                        $panic();
                                      }
                                      _bind$22.buf[_bind$23] = u;
                                      _tmp$8 = o + 1 | 0;
                                      continue;
                                    } else {
                                      break;
                                    }
                                  }
                                  _tmp$7 = sp + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              _tmp$6 = ia + 1 | 0;
                              continue;
                            } else {
                              break;
                            }
                          }
                        } else {
                          break _L$6;
                        }
                      } else {
                        break _L$6;
                      }
                      break _L$5;
                    }
                    const mat = new _M0TPB5ArrayGdE([], 0);
                    let _tmp$6 = 0;
                    while (true) {
                      const _k = _tmp$6;
                      if (_k < (Math.imul(ns$2, no) | 0)) {
                        const _bind$21 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "O matrix");
                        let _tmp$7;
                        if (_bind$21.$tag === 1) {
                          const _ok = _bind$21;
                          _tmp$7 = _ok._0;
                        } else {
                          return _bind$21;
                        }
                        _M0MPC15array5Array4pushGdE(mat, _tmp$7);
                        _tmp$6 = _k + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    let _tmp$7 = 0;
                    while (true) {
                      const ia = _tmp$7;
                      if (ia < acts$2.len) {
                        if (ia < 0 || ia >= acts$2.len) {
                          $panic();
                        }
                        const a = acts$2.buf[ia];
                        let _tmp$8 = 0;
                        while (true) {
                          const idx = _tmp$8;
                          if (idx < (Math.imul(ns$2, no) | 0)) {
                            const _bind$21 = o_table.val;
                            const _bind$22 = (Math.imul(Math.imul(a, ns$2) | 0, no) | 0) + idx | 0;
                            if (idx < 0 || idx >= mat.len) {
                              $panic();
                            }
                            const _bind$23 = mat.buf[idx];
                            if (_bind$22 < 0 || _bind$22 >= _bind$21.len) {
                              $panic();
                            }
                            _bind$21.buf[_bind$22] = _bind$23;
                            _tmp$8 = idx + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$7 = ia + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  }
                }
                break;
              }
              case "R": {
                const _bind$21 = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN14ensure__tablesS3892(_env);
                if (_bind$21.$tag === 1) {
                  const _ok = _bind$21;
                  _ok._0;
                } else {
                  return _bind$21;
                }
                const ns$3 = s_arr.val.len;
                const no$2 = o_arr.val.len;
                const sign = is_cost ? -1 : 1;
                const _bind$22 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "R");
                if (_bind$22.$tag === 1) {
                  const _ok = _bind$22;
                  _ok._0;
                } else {
                  return _bind$22;
                }
                const act_tok$3 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                const _bind$23 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(act_tok$3, a_arr.val, "action");
                let acts$3;
                if (_bind$23.$tag === 1) {
                  const _ok = _bind$23;
                  acts$3 = _ok._0;
                } else {
                  return _bind$23;
                }
                const _bind$24 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13expect__colon(p, "R start-state");
                if (_bind$24.$tag === 1) {
                  const _ok = _bind$24;
                  _ok._0;
                } else {
                  return _bind$24;
                }
                const s_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                const _bind$25 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(s_tok, s_arr.val, "state");
                let starts;
                if (_bind$25.$tag === 1) {
                  const _ok = _bind$25;
                  starts = _ok._0;
                } else {
                  return _bind$25;
                }
                const _bind$26 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                if (_bind$26.$tag === 0) {
                  _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                  const e_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                  const _bind$27 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(e_tok, s_arr.val, "state");
                  let ends;
                  if (_bind$27.$tag === 1) {
                    const _ok = _bind$27;
                    ends = _ok._0;
                  } else {
                    return _bind$27;
                  }
                  const _bind$28 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser4peek(p).kind;
                  if (_bind$28.$tag === 0) {
                    _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                    const o_tok = _M0MP414muziyongshixin9moonpomdp3src6format6Parser7advance(p);
                    const _bind$29 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(o_tok, o_arr.val, "observation");
                    let obss;
                    if (_bind$29.$tag === 1) {
                      const _ok = _bind$29;
                      obss = _ok._0;
                    } else {
                      return _bind$29;
                    }
                    const _bind$30 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "R value");
                    let _tmp$6;
                    if (_bind$30.$tag === 1) {
                      const _ok = _bind$30;
                      _tmp$6 = _ok._0;
                    } else {
                      return _bind$30;
                    }
                    const val = sign * _tmp$6;
                    let _tmp$7 = 0;
                    while (true) {
                      const ia = _tmp$7;
                      if (ia < acts$3.len) {
                        if (ia < 0 || ia >= acts$3.len) {
                          $panic();
                        }
                        const a = acts$3.buf[ia];
                        let _tmp$8 = 0;
                        while (true) {
                          const is_ = _tmp$8;
                          if (is_ < starts.len) {
                            if (is_ < 0 || is_ >= starts.len) {
                              $panic();
                            }
                            const s = starts.buf[is_];
                            let _tmp$9 = 0;
                            while (true) {
                              const ie = _tmp$9;
                              if (ie < ends.len) {
                                if (ie < 0 || ie >= ends.len) {
                                  $panic();
                                }
                                const sp = ends.buf[ie];
                                let _tmp$10 = 0;
                                while (true) {
                                  const io = _tmp$10;
                                  if (io < obss.len) {
                                    if (io < 0 || io >= obss.len) {
                                      $panic();
                                    }
                                    const o = obss.buf[io];
                                    const _bind$31 = r4_table.val;
                                    const _bind$32 = (Math.imul((Math.imul((Math.imul(a, ns$3) | 0) + s | 0, ns$3) | 0) + sp | 0, no$2) | 0) + o | 0;
                                    if (_bind$32 < 0 || _bind$32 >= _bind$31.len) {
                                      $panic();
                                    }
                                    _bind$31.buf[_bind$32] = val;
                                    _tmp$10 = io + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                _tmp$9 = ie + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            _tmp$8 = is_ + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$7 = ia + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  } else {
                    const row = new _M0TPB5ArrayGdE([], 0);
                    let _tmp$6 = 0;
                    while (true) {
                      const _o = _tmp$6;
                      if (_o < no$2) {
                        const _bind$29 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "R obs vector");
                        let _tmp$7;
                        if (_bind$29.$tag === 1) {
                          const _ok = _bind$29;
                          _tmp$7 = _ok._0;
                        } else {
                          return _bind$29;
                        }
                        _M0MPC15array5Array4pushGdE(row, sign * _tmp$7);
                        _tmp$6 = _o + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    let _tmp$7 = 0;
                    while (true) {
                      const ia = _tmp$7;
                      if (ia < acts$3.len) {
                        if (ia < 0 || ia >= acts$3.len) {
                          $panic();
                        }
                        const a = acts$3.buf[ia];
                        let _tmp$8 = 0;
                        while (true) {
                          const is_ = _tmp$8;
                          if (is_ < starts.len) {
                            if (is_ < 0 || is_ >= starts.len) {
                              $panic();
                            }
                            const s = starts.buf[is_];
                            let _tmp$9 = 0;
                            while (true) {
                              const ie = _tmp$9;
                              if (ie < ends.len) {
                                if (ie < 0 || ie >= ends.len) {
                                  $panic();
                                }
                                const sp = ends.buf[ie];
                                let _tmp$10 = 0;
                                while (true) {
                                  const o = _tmp$10;
                                  if (o < no$2) {
                                    const _bind$29 = r4_table.val;
                                    const _bind$30 = (Math.imul((Math.imul((Math.imul(a, ns$3) | 0) + s | 0, ns$3) | 0) + sp | 0, no$2) | 0) + o | 0;
                                    if (o < 0 || o >= row.len) {
                                      $panic();
                                    }
                                    const _bind$31 = row.buf[o];
                                    if (_bind$30 < 0 || _bind$30 >= _bind$29.len) {
                                      $panic();
                                    }
                                    _bind$29.buf[_bind$30] = _bind$31;
                                    _tmp$10 = o + 1 | 0;
                                    continue;
                                  } else {
                                    break;
                                  }
                                }
                                _tmp$9 = ie + 1 | 0;
                                continue;
                              } else {
                                break;
                              }
                            }
                            _tmp$8 = is_ + 1 | 0;
                            continue;
                          } else {
                            break;
                          }
                        }
                        _tmp$7 = ia + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                  }
                } else {
                  const mat = new _M0TPB5ArrayGdE([], 0);
                  let _tmp$6 = 0;
                  while (true) {
                    const _k = _tmp$6;
                    if (_k < (Math.imul(ns$3, no$2) | 0)) {
                      const _bind$27 = _M0MP414muziyongshixin9moonpomdp3src6format6Parser13parse__double(p, "R matrix");
                      let _tmp$7;
                      if (_bind$27.$tag === 1) {
                        const _ok = _bind$27;
                        _tmp$7 = _ok._0;
                      } else {
                        return _bind$27;
                      }
                      _M0MPC15array5Array4pushGdE(mat, sign * _tmp$7);
                      _tmp$6 = _k + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  let _tmp$7 = 0;
                  while (true) {
                    const ia = _tmp$7;
                    if (ia < acts$3.len) {
                      if (ia < 0 || ia >= acts$3.len) {
                        $panic();
                      }
                      const a = acts$3.buf[ia];
                      let _tmp$8 = 0;
                      while (true) {
                        const is_ = _tmp$8;
                        if (is_ < starts.len) {
                          if (is_ < 0 || is_ >= starts.len) {
                            $panic();
                          }
                          const s = starts.buf[is_];
                          let _tmp$9 = 0;
                          while (true) {
                            const sp = _tmp$9;
                            if (sp < ns$3) {
                              let _tmp$10 = 0;
                              while (true) {
                                const o = _tmp$10;
                                if (o < no$2) {
                                  const _bind$27 = r4_table.val;
                                  const _bind$28 = (Math.imul((Math.imul((Math.imul(a, ns$3) | 0) + s | 0, ns$3) | 0) + sp | 0, no$2) | 0) + o | 0;
                                  const _bind$29 = (Math.imul(sp, no$2) | 0) + o | 0;
                                  if (_bind$29 < 0 || _bind$29 >= mat.len) {
                                    $panic();
                                  }
                                  const _bind$30 = mat.buf[_bind$29];
                                  if (_bind$28 < 0 || _bind$28 >= _bind$27.len) {
                                    $panic();
                                  }
                                  _bind$27.buf[_bind$28] = _bind$30;
                                  _tmp$10 = o + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              _tmp$9 = sp + 1 | 0;
                              continue;
                            } else {
                              break;
                            }
                          }
                          _tmp$8 = is_ + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      _tmp$7 = ia + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                }
                break;
              }
              default: {
                break _L$2;
              }
            }
          } else {
            break _L$2;
          }
          break _L;
        }
        return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(head.span, "expected preamble or T:/O:/R: statement"));
      }
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN14ensure__tablesS3892(_env);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = discount;
  let gamma;
  if (_bind$3.$tag === 1) {
    const _Some = _bind$3;
    gamma = _Some._0;
  } else {
    return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error71muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eMissingSection("discount"));
  }
  const ns = s_arr.val.len;
  const na = a_arr.val.len;
  const no = o_arr.val.len;
  let start_probs;
  _L: {
    _L$2: {
      const _bind$4 = start_spec;
      switch (_bind$4.$tag) {
        case 0: {
          break _L$2;
        }
        case 1: {
          break _L$2;
        }
        case 2: {
          const _Explicit = _bind$4;
          start_probs = _Explicit._0;
          break;
        }
        case 5: {
          const _Single = _bind$4;
          const _tok = _Single._0;
          const _bind$5 = _M0FP414muziyongshixin9moonpomdp3src6format16resolve__indices(_tok, s_arr.val, "state");
          let idxs;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            idxs = _ok._0;
          } else {
            return _bind$5;
          }
          const probs = _M0MPC15array5Array4makeGdE(ns, 0);
          const p_each = 1 / (idxs.len + 0);
          let _tmp = 0;
          while (true) {
            const i = _tmp;
            if (i < idxs.len) {
              if (i < 0 || i >= idxs.len) {
                $panic();
              }
              const _bind$6 = idxs.buf[i];
              if (_bind$6 < 0 || _bind$6 >= probs.len) {
                $panic();
              }
              probs.buf[_bind$6] = p_each;
              _tmp = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          start_probs = probs;
          break;
        }
        case 3: {
          const _Include = _bind$4;
          const _names = _Include._0;
          const probs$2 = _M0MPC15array5Array4makeGdE(ns, 0);
          let cnt = 0;
          let _tmp$2 = 0;
          while (true) {
            const i = _tmp$2;
            if (i < _names.len) {
              let found = false;
              let _tmp$3 = 0;
              while (true) {
                const s = _tmp$3;
                if (s < ns) {
                  const _bind$6 = s_arr.val;
                  if (s < 0 || s >= _bind$6.len) {
                    $panic();
                  }
                  const _tmp$4 = _bind$6.buf[s];
                  if (i < 0 || i >= _names.len) {
                    $panic();
                  }
                  if (_tmp$4 === _names.buf[i]) {
                    if (s < 0 || s >= probs$2.len) {
                      $panic();
                    }
                    probs$2.buf[s] = 1;
                    cnt = cnt + 1 | 0;
                    found = true;
                    break;
                  }
                  _tmp$3 = s + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (!found) {
                if (i < 0 || i >= _names.len) {
                  $panic();
                }
                return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnknownSymbol(_M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3893, "state", _names.buf[i]));
              }
              _tmp$2 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (cnt === 0) {
            return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(_M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3894, "empty start include list"));
          }
          let _tmp$3 = 0;
          while (true) {
            const s = _tmp$3;
            if (s < ns) {
              if (s < 0 || s >= probs$2.len) {
                $panic();
              }
              const _bind$6 = probs$2.buf[s] / (cnt + 0);
              if (s < 0 || s >= probs$2.len) {
                $panic();
              }
              probs$2.buf[s] = _bind$6;
              _tmp$3 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          start_probs = probs$2;
          break;
        }
        default: {
          const _Exclude = _bind$4;
          const _names$2 = _Exclude._0;
          const probs$3 = _M0MPC15array5Array4makeGdE(ns, 1);
          let _tmp$4 = 0;
          while (true) {
            const i = _tmp$4;
            if (i < _names$2.len) {
              let found = false;
              let _tmp$5 = 0;
              while (true) {
                const s = _tmp$5;
                if (s < ns) {
                  const _bind$6 = s_arr.val;
                  if (s < 0 || s >= _bind$6.len) {
                    $panic();
                  }
                  const _tmp$6 = _bind$6.buf[s];
                  if (i < 0 || i >= _names$2.len) {
                    $panic();
                  }
                  if (_tmp$6 === _names$2.buf[i]) {
                    if (s < 0 || s >= probs$3.len) {
                      $panic();
                    }
                    probs$3.buf[s] = 0;
                    found = true;
                    break;
                  }
                  _tmp$5 = s + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (!found) {
                if (i < 0 || i >= _names$2.len) {
                  $panic();
                }
                return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error70muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnknownSymbol(_M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3895, "state", _names$2.buf[i]));
              }
              _tmp$4 = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let cnt$2 = 0;
          let _tmp$5 = 0;
          while (true) {
            const s = _tmp$5;
            if (s < ns) {
              if (s < 0 || s >= probs$3.len) {
                $panic();
              }
              if (probs$3.buf[s] > 0.5) {
                cnt$2 = cnt$2 + 1 | 0;
              }
              _tmp$5 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (cnt$2 === 0) {
            return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error72muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eUnexpectedToken(_M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einnerN6recordS3896, "start exclude removes all states"));
          }
          let _tmp$6 = 0;
          while (true) {
            const s = _tmp$6;
            if (s < ns) {
              if (s < 0 || s >= probs$3.len) {
                $panic();
              }
              const _bind$6 = probs$3.buf[s] / (cnt$2 + 0);
              if (s < 0 || s >= probs$3.len) {
                $panic();
              }
              probs$3.buf[s] = _bind$6;
              _tmp$6 = s + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          start_probs = probs$3;
        }
      }
      break _L;
    }
    start_probs = _M0MPC15array5Array4makeGdE(ns, 1 / (ns + 0));
  }
  const rewards = _M0MPC15array5Array4makeGdE(Math.imul(na, ns) | 0, 0);
  let _tmp = 0;
  while (true) {
    const a = _tmp;
    if (a < na) {
      let _tmp$2 = 0;
      while (true) {
        const s = _tmp$2;
        if (s < ns) {
          let acc = 0;
          let _tmp$3 = 0;
          while (true) {
            const sp = _tmp$3;
            if (sp < ns) {
              _L$2: {
                const _bind$4 = t_table.val;
                const _bind$5 = ((Math.imul(Math.imul(a, ns) | 0, ns) | 0) + (Math.imul(s, ns) | 0) | 0) + sp | 0;
                if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
                  $panic();
                }
                const t_p = _bind$4.buf[_bind$5];
                if (t_p === 0) {
                  break _L$2;
                }
                let obs_r = 0;
                let _tmp$4 = 0;
                while (true) {
                  const o = _tmp$4;
                  if (o < no) {
                    const _bind$6 = o_table.val;
                    const _bind$7 = ((Math.imul(Math.imul(a, ns) | 0, no) | 0) + (Math.imul(sp, no) | 0) | 0) + o | 0;
                    if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
                      $panic();
                    }
                    const o_p = _bind$6.buf[_bind$7];
                    if (o_p !== 0) {
                      const _tmp$5 = obs_r;
                      const _bind$8 = r4_table.val;
                      const _bind$9 = (Math.imul((Math.imul((Math.imul(a, ns) | 0) + s | 0, ns) | 0) + sp | 0, no) | 0) + o | 0;
                      if (_bind$9 < 0 || _bind$9 >= _bind$8.len) {
                        $panic();
                      }
                      obs_r = _tmp$5 + o_p * _bind$8.buf[_bind$9];
                    }
                    _tmp$4 = o + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                acc = acc + t_p * obs_r;
                break _L$2;
              }
              _tmp$3 = sp + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$4 = (Math.imul(a, ns) | 0) + s | 0;
          const _bind$5 = acc;
          if (_bind$4 < 0 || _bind$4 >= rewards.len) {
            $panic();
          }
          rewards.buf[_bind$4] = _bind$5;
          _tmp$2 = s + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _try_err;
  _L$2: {
    const _bind$4 = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp3new(name, s_arr.val, a_arr.val, o_arr.val, gamma, start_probs, t_table.val, o_table.val, rewards);
    let _tmp$2;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _tmp$2 = _ok._0;
    } else {
      const _err = _bind$4;
      _try_err = _err._0;
      break _L$2;
    }
    return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE2Ok(_tmp$2);
  }
  return new _M0DTPC16result6ResultGRP414muziyongshixin9moonpomdp3src5model5PomdpRP414muziyongshixin9moonpomdp3src6format10ParseErrorE3Err(new _M0DTPC15error5Error73muziyongshixin_2fmoonpomdp_2fsrc_2fformat_2eParseError_2eValidationFailed(_try_err));
}
function _M0IP414muziyongshixin9moonpomdp3src6format10ParseErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 16: {
      const _UnexpectedChar = self;
      const _sp = _UnexpectedChar._0;
      const _ch = _UnexpectedChar._1;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "line ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _sp.line);
      const _p$2 = ":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _sp.col);
      const _p$3 = ": unexpected character '";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGcE(_string_builder, _ch);
      const _p$4 = "'";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      logger.method_table.method_0(logger.self, _string_builder.val);
      return;
    }
    case 15: {
      const _UnexpectedToken = self;
      const _sp$2 = _UnexpectedToken._0;
      const _msg = _UnexpectedToken._1;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$5 = "line ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _sp$2.line);
      const _p$6 = ":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, _sp$2.col);
      const _p$7 = ": ";
      _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _msg);
      logger.method_table.method_0(logger.self, _string_builder$2.val);
      return;
    }
    case 14: {
      const _UnexpectedEof = self;
      const _msg$2 = _UnexpectedEof._0;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$8 = "unexpected end of file: ";
      _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _msg$2);
      logger.method_table.method_0(logger.self, _string_builder$3.val);
      return;
    }
    case 13: {
      const _InvalidNumber = self;
      const _sp$3 = _InvalidNumber._0;
      const _raw = _InvalidNumber._1;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$9 = "line ";
      _string_builder$4.val = `${_string_builder$4.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _sp$3.line);
      const _p$10 = ":";
      _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$4, _sp$3.col);
      const _p$11 = ": invalid numeric literal '";
      _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _raw);
      const _p$12 = "'";
      _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
      logger.method_table.method_0(logger.self, _string_builder$4.val);
      return;
    }
    case 12: {
      const _UnknownSymbol = self;
      const _sp$4 = _UnknownSymbol._0;
      const _kind = _UnknownSymbol._1;
      const _name = _UnknownSymbol._2;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$13 = "line ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$13}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _sp$4.line);
      const _p$14 = ":";
      _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, _sp$4.col);
      const _p$15 = ": unknown ";
      _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _kind);
      const _p$16 = " '";
      _string_builder$5.val = `${_string_builder$5.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _name);
      const _p$17 = "'";
      _string_builder$5.val = `${_string_builder$5.val}${_p$17}`;
      logger.method_table.method_0(logger.self, _string_builder$5.val);
      return;
    }
    case 11: {
      const _MissingSection = self;
      const _sec = _MissingSection._0;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$18 = "missing required preamble field '";
      _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _sec);
      const _p$19 = "'";
      _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
      logger.method_table.method_0(logger.self, _string_builder$6.val);
      return;
    }
    default: {
      const _ValidationFailed = self;
      const _err = _ValidationFailed._0;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "model validation failed: ";
      _string_builder$7.val = `${_string_builder$7.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGRP414muziyongshixin9moonpomdp3src5model15ValidationErrorE(_string_builder$7, _err);
      logger.method_table.method_0(logger.self, _string_builder$7.val);
      return;
    }
  }
}
function _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(s) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const chars = _M0MPC16string6String9to__array(s);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < chars.len) {
      if (i < 0 || i >= chars.len) {
        $panic();
      }
      const _bind = chars.buf[i];
      switch (_bind) {
        case 38: {
          const _p = "&amp;";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 60: {
          const _p$2 = "&lt;";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        case 62: {
          const _p$3 = "&gt;";
          buf.val = `${buf.val}${_p$3}`;
          break;
        }
        case 34: {
          const _p$4 = "&quot;";
          buf.val = `${buf.val}${_p$4}`;
          break;
        }
        case 39: {
          const _p$5 = "&apos;";
          buf.val = `${buf.val}${_p$5}`;
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _bind);
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(x) {
  const neg = x < 0;
  const ax = neg ? -x : x;
  const scaled = _M0MPC16double6Double7to__int(ax * 100 + 0.5);
  const whole = scaled / 100 | 0;
  const frac = scaled % 100 | 0;
  let frac_str;
  if (frac < 10) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "0";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    frac_str = _string_builder.val;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, frac);
    frac_str = _string_builder.val;
  }
  if (neg && scaled > 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "-";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
    const _p$2 = ".";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, frac_str);
    return _string_builder.val;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, whole);
    const _p = ".";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, frac_str);
    return _string_builder.val;
  }
}
function _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(action) {
  let palette_buf = ["#38bdf8", "#f43f5e", "#10b981", "#f59e0b", "#a855f7", "#06b6d4", "#ec4899", "#84cc16"];
  let palette_len = 8;
  const _bind = action % palette_len | 0;
  if (_bind < 0 || _bind >= palette_len) {
    $panic();
  }
  return palette_buf[_bind];
}
function _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einnerN2syS4323(_env, v) {
  const y_max = _env._2;
  const plot_h = _env._1;
  const y_min = _env._0;
  const clamped = v < y_min.val ? y_min.val : v > y_max.val ? y_max.val : v;
  return 42 + (1 - (clamped - y_min.val) / (y_max.val - y_min.val)) * plot_h;
}
function _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einner(pomdp, alpha_set, upper_set, current_belief, width, height) {
  const w = width + 0;
  const h = height + 0;
  const plot_w = w - 64 - 24;
  const plot_h = h - 42 - 58;
  if (pomdp.states.len !== 2 || alpha_set.vectors.len === 0) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
    const _p$2 = " ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
    const _p$3 = "\"><rect width=\"100%\" height=\"100%\" rx=\"12\" fill=\"#0f172a\"/><text x=\"";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, width / 2 | 0);
    const _p$4 = "\" y=\"";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, height / 2 | 0);
    const _p$5 = "\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"system-ui,sans-serif\" font-size=\"14\">2D PWLC curve requires a 2-state POMDP (current S=";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, pomdp.states.len);
    const _p$6 = ")</text></svg>";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    return _string_builder.val;
  }
  const y_min = new _M0TPB8MutLocalGdE(1e+300);
  const y_max = new _M0TPB8MutLocalGdE(-1e+300);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i <= 100) {
      const p0 = (i + 0) / (100 + 0);
      const b = _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(new _M0TPB5ArrayGdE([p0, 1 - p0], 2));
      const v = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(alpha_set, b);
      if (v < y_min.val) {
        y_min.val = v;
      }
      if (v > y_max.val) {
        y_max.val = v;
      }
      if (upper_set === undefined) {
      } else {
        const _Some = upper_set;
        const _u = _Some;
        const vu = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(_u, b);
        if (vu > y_max.val) {
          y_max.val = vu;
        }
        if (vu < y_min.val) {
          y_min.val = vu;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const span = y_max.val - y_min.val < 1 ? 1 : y_max.val - y_min.val;
  y_min.val = y_min.val - span * 0.14;
  y_max.val = y_max.val + span * 0.14;
  const _env = { _0: y_min, _1: plot_h, _2: y_max };
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"100%\" role=\"img\" aria-label=\"PWLC Value Function\">\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "  <rect width=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, width);
  const _p$6 = "\" height=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, height);
  const _p$7 = "\" rx=\"12\" fill=\"#0b1120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  const _p$8 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$8}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$9 = "  <text x=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64));
  const _p$10 = "\" y=\"24\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"13\" font-weight=\"600\">PWLC Value Function V(b) — ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(pomdp.name));
  const _p$11 = " (";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, alpha_set.vectors.len);
  const _p$12 = " alpha-vectors)</text>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  const _p$13 = _string_builder$3.val;
  buf.val = `${buf.val}${_p$13}`;
  let _tmp$2 = 0;
  while (true) {
    const t = _tmp$2;
    if (t <= 4) {
      const frac = (t + 0) / 4;
      const yv = y_min.val + frac * (y_max.val - y_min.val);
      const py = _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einnerN2syS4323(_env, yv);
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "  <line x1=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64));
      const _p$15 = "\" y1=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(py));
      const _p$16 = "\" x2=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64 + plot_w));
      const _p$17 = "\" y2=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(py));
      const _p$18 = "\" stroke=\"#1e293b\" stroke-width=\"1\"/>\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
      const _p$19 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$19}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "  <text x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(56));
      const _p$21 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(py + 4));
      const _p$22 = "\" text-anchor=\"end\" fill=\"#94a3b8\" font-family=\"ui-monospace,monospace\" font-size=\"11\">";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(yv));
      const _p$23 = "</text>\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      const _p$24 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$24}`;
      _tmp$2 = t + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = 0;
  while (true) {
    const t = _tmp$3;
    if (t <= 4) {
      const p0 = (t + 0) / 4;
      const px = 64 + p0 * plot_w;
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "  <line x1=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(px));
      const _p$15 = "\" y1=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42));
      const _p$16 = "\" x2=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(px));
      const _p$17 = "\" y2=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42 + plot_h));
      const _p$18 = "\" stroke=\"#1e293b\" stroke-width=\"1\"/>\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
      const _p$19 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$19}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$20 = "  <text x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(px));
      const _p$21 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42 + plot_h + 18));
      const _p$22 = "\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"ui-monospace,monospace\" font-size=\"11\">";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(p0));
      const _p$23 = "</text>\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      const _p$24 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$24}`;
      _tmp$3 = t + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$14 = "  <text x=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64 + plot_w / 2));
  const _p$15 = "\" y=\"";
  _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42 + plot_h + 36));
  const _p$16 = "\" text-anchor=\"middle\" fill=\"#cbd5e1\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"11\">Belief P(";
  _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
  const _bind = pomdp.states;
  if (0 >= _bind.len) {
    $panic();
  }
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(_bind.buf[0]));
  const _p$17 = ")</text>\n";
  _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
  const _p$18 = _string_builder$4.val;
  buf.val = `${buf.val}${_p$18}`;
  const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$19 = "  <defs><clipPath id=\"pwlc-clip\"><rect x=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64));
  const _p$20 = "\" y=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42));
  const _p$21 = "\" width=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(plot_w));
  const _p$22 = "\" height=\"";
  _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(plot_h));
  const _p$23 = "\"/></clipPath></defs>\n";
  _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
  const _p$24 = _string_builder$5.val;
  buf.val = `${buf.val}${_p$24}`;
  const _p$25 = "  <g clip-path=\"url(#pwlc-clip)\">\n";
  buf.val = `${buf.val}${_p$25}`;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < alpha_set.vectors.len) {
      const _bind$2 = alpha_set.vectors;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const av = _bind$2.buf[i];
      const _bind$3 = av.values;
      if (1 >= _bind$3.len) {
        $panic();
      }
      const y0 = 42 + (1 - (_bind$3.buf[1] - y_min.val) / (y_max.val - y_min.val)) * plot_h;
      const _bind$4 = av.values;
      if (0 >= _bind$4.len) {
        $panic();
      }
      const y1 = 42 + (1 - (_bind$4.buf[0] - y_min.val) / (y_max.val - y_min.val)) * plot_h;
      const col = _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(av.action);
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$26 = "    <line x1=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64 + 0 * plot_w));
      const _p$27 = "\" y1=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y0));
      const _p$28 = "\" x2=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64 + 1 * plot_w));
      const _p$29 = "\" y2=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y1));
      const _p$30 = "\" stroke=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, col);
      const _p$31 = "\" stroke-opacity=\"0.28\" stroke-width=\"1.2\" stroke-dasharray=\"4 4\"/>\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
      const _p$32 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$32}`;
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (upper_set === undefined) {
  } else {
    const _Some = upper_set;
    const _u = _Some;
    const pts = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    let _tmp$5 = 0;
    while (true) {
      const i = _tmp$5;
      if (i <= 100) {
        const p0 = (i + 0) / (100 + 0);
        const b = _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(new _M0TPB5ArrayGdE([p0, 1 - p0], 2));
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(pts, 32);
        }
        const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(64 + p0 * plot_w));
        const _p$26 = ",";
        _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(_M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einnerN2syS4323(_env, _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet5value(_u, b))));
        const _p$27 = _string_builder$6.val;
        pts.val = `${pts.val}${_p$27}`;
        _tmp$5 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$26 = "    <polyline fill=\"none\" stroke=\"#94a3b8\" stroke-opacity=\"0.75\" stroke-width=\"1.8\" stroke-dasharray=\"6 3\" points=\"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, pts.val);
    const _p$27 = "\"/>\n";
    _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
    const _p$28 = _string_builder$6.val;
    buf.val = `${buf.val}${_p$28}`;
  }
  let prev_x = 64 + 0 * plot_w;
  const b_start = _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(new _M0TPB5ArrayGdE([0, 1], 2));
  const _bind$2 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, b_start);
  const _v0 = _bind$2._0;
  const _a0 = _bind$2._1;
  let prev_y = _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einnerN2syS4323(_env, _v0);
  let prev_a = _a0;
  let _tmp$5 = 1;
  while (true) {
    const i = _tmp$5;
    if (i <= 200) {
      const p0 = (i + 0) / (200 + 0);
      const b = _M0MP414muziyongshixin9moonpomdp3src5model6Belief14new__unchecked(new _M0TPB5ArrayGdE([p0, 1 - p0], 2));
      const _bind$3 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, b);
      const _v = _bind$3._0;
      const _a = _bind$3._1;
      const cx = 64 + p0 * plot_w;
      const cy = _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einnerN2syS4323(_env, _v);
      const col = _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(_a);
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$26 = "    <line x1=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(prev_x));
      const _p$27 = "\" y1=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(prev_y));
      const _p$28 = "\" x2=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cx));
      const _p$29 = "\" y2=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cy));
      const _p$30 = "\" stroke=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, col);
      const _p$31 = "\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$31}`;
      const _p$32 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$32}`;
      if (_a !== prev_a) {
        const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$33 = "    <circle cx=\"";
        _string_builder$7.val = `${_string_builder$7.val}${_p$33}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cx));
        const _p$34 = "\" cy=\"";
        _string_builder$7.val = `${_string_builder$7.val}${_p$34}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cy));
        const _p$35 = "\" r=\"3.2\" fill=\"#f8fafc\" stroke=\"#0f172a\" stroke-width=\"1\"/>\n";
        _string_builder$7.val = `${_string_builder$7.val}${_p$35}`;
        const _p$36 = _string_builder$7.val;
        buf.val = `${buf.val}${_p$36}`;
      }
      prev_x = cx;
      prev_y = cy;
      prev_a = _a;
      _tmp$5 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (current_belief === undefined) {
  } else {
    const _Some = current_belief;
    const _cb = _Some;
    const p0 = _M0MP414muziyongshixin9moonpomdp3src5model6Belief3get(_cb, 0);
    const _bind$3 = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(alpha_set, _cb);
    const _v = _bind$3._0;
    const _a = _bind$3._1;
    const cx = 64 + p0 * plot_w;
    const cy = _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einnerN2syS4323(_env, _v);
    const col = _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(_a);
    const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$26 = "    <line x1=\"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cx));
    const _p$27 = "\" y1=\"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42));
    const _p$28 = "\" x2=\"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cx));
    const _p$29 = "\" y2=\"";
    _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(42 + plot_h));
    const _p$30 = "\" stroke=\"#f8fafc\" stroke-opacity=\"0.5\" stroke-width=\"1.2\" stroke-dasharray=\"3 3\"/>\n";
    _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
    const _p$31 = _string_builder$6.val;
    buf.val = `${buf.val}${_p$31}`;
    const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$32 = "    <circle cx=\"";
    _string_builder$7.val = `${_string_builder$7.val}${_p$32}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cx));
    const _p$33 = "\" cy=\"";
    _string_builder$7.val = `${_string_builder$7.val}${_p$33}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(cy));
    const _p$34 = "\" r=\"6\" fill=\"";
    _string_builder$7.val = `${_string_builder$7.val}${_p$34}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, col);
    const _p$35 = "\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n";
    _string_builder$7.val = `${_string_builder$7.val}${_p$35}`;
    const _p$36 = _string_builder$7.val;
    buf.val = `${buf.val}${_p$36}`;
  }
  const _p$26 = "  </g>\n";
  buf.val = `${buf.val}${_p$26}`;
  let lx = 64;
  const ly = h - 10;
  let _tmp$6 = 0;
  while (true) {
    const a = _tmp$6;
    if (a < pomdp.actions.len) {
      const col = _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(a);
      const _bind$3 = pomdp.actions;
      if (a < 0 || a >= _bind$3.len) {
        $panic();
      }
      const label = _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(_bind$3.buf[a]);
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "  <rect x=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(lx));
      const _p$28 = "\" y=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ly - 9));
      const _p$29 = "\" width=\"10\" height=\"10\" rx=\"2\" fill=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, col);
      const _p$30 = "\"/>\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
      const _p$31 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$31}`;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$32 = "  <text x=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$32}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(lx + 15));
      const _p$33 = "\" y=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$33}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ly));
      const _p$34 = "\" fill=\"#cbd5e1\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"11\">";
      _string_builder$7.val = `${_string_builder$7.val}${_p$34}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, label);
      const _p$35 = "</text>\n";
      _string_builder$7.val = `${_string_builder$7.val}${_p$35}`;
      const _p$36 = _string_builder$7.val;
      buf.val = `${buf.val}${_p$36}`;
      lx = lx + 115;
      _tmp$6 = a + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$27 = "</svg>";
  buf.val = `${buf.val}${_p$27}`;
  return buf.val;
}
function _M0FP414muziyongshixin9moonpomdp3src3viz33render__belief__bars__svg_2einner(pomdp, belief, width, height) {
  const n = pomdp.states.len;
  const computed_h = height > 0 ? height : 58 + (Math.imul(n, 30) | 0) | 0;
  const bar_max = width + 0 - 128 - 68;
  const h_bits = _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(belief);
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, computed_h);
  const _p$3 = "\" width=\"100%\" role=\"img\" aria-label=\"Belief Distribution\">\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$5 = "  <rect width=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, width);
  const _p$6 = "\" height=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, computed_h);
  const _p$7 = "\" rx=\"12\" fill=\"#0b1120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  const _p$8 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$8}`;
  const _p$9 = "  <text x=\"16\" y=\"25\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"13\" font-weight=\"600\">Belief Distribution b(s)</text>\n";
  buf.val = `${buf.val}${_p$9}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$10 = "  <text x=\"";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, width - 16 | 0);
  const _p$11 = "\" y=\"25\" text-anchor=\"end\" fill=\"#38bdf8\" font-family=\"ui-monospace,monospace\" font-size=\"11\">H(b) = ";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder$3, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(h_bits));
  const _p$12 = " bits</text>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  const _p$13 = _string_builder$3.val;
  buf.val = `${buf.val}${_p$13}`;
  let _tmp = 0;
  while (true) {
    const s = _tmp;
    if (s < n) {
      const y = 44 + ((Math.imul(s, 30) | 0) + 0);
      const p = _M0MP414muziyongshixin9moonpomdp3src5model6Belief3get(belief, s);
      const bw = p * bar_max;
      const col = _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(s);
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "  <text x=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(118));
      const _p$15 = "\" y=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y + 13));
      const _p$16 = "\" text-anchor=\"end\" fill=\"#cbd5e1\" font-family=\"ui-monospace,monospace\" font-size=\"11\">";
      _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
      const _bind = pomdp.states;
      if (s < 0 || s >= _bind.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(_bind.buf[s]));
      const _p$17 = "</text>\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
      const _p$18 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$18}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$19 = "  <rect x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$19}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(128));
      const _p$20 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$20}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y));
      const _p$21 = "\" width=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(bar_max));
      const _p$22 = "\" height=\"18\" rx=\"4\" fill=\"#1e293b\"/>\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      const _p$23 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$23}`;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$24 = "  <rect x=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(128));
      const _p$25 = "\" y=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$25}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y));
      const _p$26 = "\" width=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$26}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(bw));
      const _p$27 = "\" height=\"18\" rx=\"4\" fill=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, col);
      const _p$28 = "\"/>\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
      const _p$29 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$29}`;
      const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$30 = "  <text x=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$30}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(128 + bar_max + 8));
      const _p$31 = "\" y=\"";
      _string_builder$7.val = `${_string_builder$7.val}${_p$31}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y + 13));
      const _p$32 = "\" fill=\"#f8fafc\" font-family=\"ui-monospace,monospace\" font-size=\"11\">";
      _string_builder$7.val = `${_string_builder$7.val}${_p$32}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$7, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(p * 100));
      const _p$33 = "%</text>\n";
      _string_builder$7.val = `${_string_builder$7.val}${_p$33}`;
      const _p$34 = _string_builder$7.val;
      buf.val = `${buf.val}${_p$34}`;
      _tmp = s + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$14 = "</svg>";
  buf.val = `${buf.val}${_p$14}`;
  return buf.val;
}
function _M0FP414muziyongshixin9moonpomdp3src3viz24render__fsc__svg_2einner(pomdp, fsc, width, height) {
  const k = fsc.nodes.len;
  const cx = (width + 0) / 2;
  const cy = (height + 0) / 2 + 12;
  let radius;
  if (k <= 1) {
    radius = 0;
  } else {
    const min_dim = width < height ? width : height;
    radius = (min_dim + 0) * 0.34;
  }
  const xs = _M0MPC15array5Array4makeGdE(k, cx);
  const ys = _M0MPC15array5Array4makeGdE(k, cy);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < k) {
      const ang = -1.57079632679489656 + 6.28318530717958623 * (i + 0) / (k + 0);
      const _bind = cx + radius * _M0FPC14math3cos(ang);
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      xs.buf[i] = _bind;
      const _bind$2 = cy + radius * _M0FPC14math3sin(ang);
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      ys.buf[i] = _bind$2;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, width);
  const _p$2 = " ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, height);
  const _p$3 = "\" width=\"100%\" role=\"img\" aria-label=\"Finite State Controller\">\n";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  const _p$4 = _string_builder.val;
  buf.val = `${buf.val}${_p$4}`;
  const _p$5 = "  <defs><marker id=\"arrow\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#64748b\"/></marker></defs>\n";
  buf.val = `${buf.val}${_p$5}`;
  const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$6 = "  <rect width=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, width);
  const _p$7 = "\" height=\"";
  _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, height);
  const _p$8 = "\" rx=\"12\" fill=\"#0b1120\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n";
  _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
  const _p$9 = _string_builder$2.val;
  buf.val = `${buf.val}${_p$9}`;
  const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$10 = "  <text x=\"16\" y=\"24\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"13\" font-weight=\"600\">Finite-State Controller (";
  _string_builder$3.val = `${_string_builder$3.val}${_p$10}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, k);
  const _p$11 = " nodes, start=#";
  _string_builder$3.val = `${_string_builder$3.val}${_p$11}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder$3, fsc.start_node);
  const _p$12 = ")</text>\n";
  _string_builder$3.val = `${_string_builder$3.val}${_p$12}`;
  const _p$13 = _string_builder$3.val;
  buf.val = `${buf.val}${_p$13}`;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < k) {
      const _bind = fsc.nodes;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const node = _bind.buf[i];
      let _tmp$3 = 0;
      while (true) {
        const o = _tmp$3;
        if (o < node.next_node.len) {
          const _bind$2 = node.next_node;
          if (o < 0 || o >= _bind$2.len) {
            $panic();
          }
          const dst = _bind$2.buf[o];
          if (i < 0 || i >= xs.len) {
            $panic();
          }
          const x1 = xs.buf[i];
          if (i < 0 || i >= ys.len) {
            $panic();
          }
          const y1 = ys.buf[i];
          if (dst < 0 || dst >= xs.len) {
            $panic();
          }
          const x2 = xs.buf[dst];
          if (dst < 0 || dst >= ys.len) {
            $panic();
          }
          const y2 = ys.buf[dst];
          if (i === dst) {
            const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$14 = "  <circle cx=\"";
            _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(x1));
            const _p$15 = "\" cy=\"";
            _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(y1 - 24 - 10));
            const _p$16 = "\" r=\"10\" fill=\"none\" stroke=\"#475569\" stroke-width=\"1.3\"/>\n";
            _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
            const _p$17 = _string_builder$4.val;
            buf.val = `${buf.val}${_p$17}`;
          } else {
            const dx = x2 - x1;
            const dy = y2 - y1;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist > 1) {
              const ux = dx / dist;
              const uy = dy / dist;
              const mx = (x1 + x2) / 2 - uy * 18;
              const my = (y1 + y2) / 2 + ux * 18;
              const sx = x1 + ux * 24;
              const sy = y1 + uy * 24;
              const ex = x2 - ux * 27;
              const ey = y2 - uy * 27;
              const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$14 = "  <path d=\"M ";
              _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(sx));
              const _p$15 = " ";
              _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(sy));
              const _p$16 = " Q ";
              _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(mx));
              const _p$17 = " ";
              _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(my));
              const _p$18 = " ";
              _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ex));
              const _p$19 = " ";
              _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ey));
              const _p$20 = "\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"1.3\" marker-end=\"url(#arrow)\"/>\n";
              _string_builder$4.val = `${_string_builder$4.val}${_p$20}`;
              const _p$21 = _string_builder$4.val;
              buf.val = `${buf.val}${_p$21}`;
              const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$22 = "  <text x=\"";
              _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(mx));
              const _p$23 = "\" y=\"";
              _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(my - 3));
              const _p$24 = "\" text-anchor=\"middle\" fill=\"#94a3b8\" font-family=\"ui-monospace,monospace\" font-size=\"9\">";
              _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
              const _bind$3 = pomdp.observations;
              if (o < 0 || o >= _bind$3.len) {
                $panic();
              }
              _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(_bind$3.buf[o]));
              const _p$25 = "</text>\n";
              _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
              const _p$26 = _string_builder$5.val;
              buf.val = `${buf.val}${_p$26}`;
            }
          }
          _tmp$3 = o + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < k) {
      const _bind = fsc.nodes;
      if (i < 0 || i >= _bind.len) {
        $panic();
      }
      const node = _bind.buf[i];
      const col = _M0FP414muziyongshixin9moonpomdp3src3viz13action__color(node.action);
      const stroke_col = i === fsc.start_node ? "#ffffff" : col;
      const stroke_w = i === fsc.start_node ? "2.8" : "1.6";
      const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$14 = "  <circle cx=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$14}`;
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(xs.buf[i]));
      const _p$15 = "\" cy=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$15}`;
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ys.buf[i]));
      const _p$16 = "\" r=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$16}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(24));
      const _p$17 = "\" fill=\"#0f172a\" stroke=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$17}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, stroke_col);
      const _p$18 = "\" stroke-width=\"";
      _string_builder$4.val = `${_string_builder$4.val}${_p$18}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$4, stroke_w);
      const _p$19 = "\"/>\n";
      _string_builder$4.val = `${_string_builder$4.val}${_p$19}`;
      const _p$20 = _string_builder$4.val;
      buf.val = `${buf.val}${_p$20}`;
      const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$21 = "  <text x=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$21}`;
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(xs.buf[i]));
      const _p$22 = "\" y=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$22}`;
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ys.buf[i] - 2));
      const _p$23 = "\" text-anchor=\"middle\" fill=\"";
      _string_builder$5.val = `${_string_builder$5.val}${_p$23}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$5, col);
      const _p$24 = "\" font-family=\"ui-monospace,monospace\" font-size=\"10\" font-weight=\"700\">#";
      _string_builder$5.val = `${_string_builder$5.val}${_p$24}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder$5, i);
      const _p$25 = "</text>\n";
      _string_builder$5.val = `${_string_builder$5.val}${_p$25}`;
      const _p$26 = _string_builder$5.val;
      buf.val = `${buf.val}${_p$26}`;
      const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$27 = "  <text x=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$27}`;
      if (i < 0 || i >= xs.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(xs.buf[i]));
      const _p$28 = "\" y=\"";
      _string_builder$6.val = `${_string_builder$6.val}${_p$28}`;
      if (i < 0 || i >= ys.len) {
        $panic();
      }
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz4fmt2(ys.buf[i] + 10));
      const _p$29 = "\" text-anchor=\"middle\" fill=\"#e2e8f0\" font-family=\"ui-sans-serif,system-ui,sans-serif\" font-size=\"9\">";
      _string_builder$6.val = `${_string_builder$6.val}${_p$29}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder$6, _M0FP414muziyongshixin9moonpomdp3src3viz11xml__escape(node.action_name));
      const _p$30 = "</text>\n";
      _string_builder$6.val = `${_string_builder$6.val}${_p$30}`;
      const _p$31 = _string_builder$6.val;
      buf.val = `${buf.val}${_p$31}`;
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$14 = "</svg>";
  buf.val = `${buf.val}${_p$14}`;
  return buf.val;
}
function _M0FP414muziyongshixin9moonpomdp3src3web9json__err(message) {
  const _bind = [];
  const obj = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "ok", _M0DTPC14json4Json5False__);
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "error", new _M0DTPC14json4Json6String(message));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(obj), false, 0, undefined);
}
function _M0FP414muziyongshixin9moonpomdp3src3web16str__array__json(arr) {
  const out = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < arr.len) {
      if (i < 0 || i >= arr.len) {
        $panic();
      }
      const _p = arr.buf[i];
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(out, new _M0DTPC14json4Json6String(_p));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(out);
}
function _M0FP414muziyongshixin9moonpomdp3src3web16num__array__json(arr) {
  const out = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < arr.len) {
      if (i < 0 || i >= arr.len) {
        $panic();
      }
      const _p = arr.buf[i];
      const _p$2 = undefined;
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(out, new _M0DTPC14json4Json6Number(_p, _p$2));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(out);
}
function _M0FP414muziyongshixin9moonpomdp3src3web16int__array__json(arr) {
  const out = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < arr.len) {
      if (i < 0 || i >= arr.len) {
        $panic();
      }
      const _p = arr.buf[i] + 0;
      const _p$2 = undefined;
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(out, new _M0DTPC14json4Json6Number(_p, _p$2));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(out);
}
function _M0FP414muziyongshixin9moonpomdp3src3web23parse__belief__override(pomdp, belief_json) {
  if (belief_json === "") {
    return _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
  }
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(belief_json, 0, belief_json.length), 128, false, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    parsed = undefined;
  }
  _L$2: {
    if (parsed === undefined) {
      break _L$2;
    } else {
      const _Some = parsed;
      const _x = _Some;
      if (_x.$tag === 5) {
        const _Array = _x;
        const _arr = _Array._0;
        if (_arr.len === pomdp.states.len) {
          const probs = new _M0TPB5ArrayGdE([], 0);
          let _tmp = 0;
          while (true) {
            const i = _tmp;
            if (i < _arr.len) {
              if (i < 0 || i >= _arr.len) {
                $panic();
              }
              const _bind = _arr.buf[i];
              if (_bind.$tag === 3) {
                const _Number = _bind;
                const _v = _Number._0;
                _M0MPC15array5Array4pushGdE(probs, _v);
              } else {
                return _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
              }
              _tmp = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let _try_err$2;
          _L$3: {
            const _bind = _M0MP414muziyongshixin9moonpomdp3src5model6Belief11from__probs(probs);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              return _ok._0;
            } else {
              const _err = _bind;
              _try_err$2 = _err._0;
              break _L$3;
            }
          }
          return _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
        } else {
          return _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
        }
      } else {
        break _L$2;
      }
    }
  }
  return _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp13start__belief(pomdp);
}
function _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, sol, belief) {
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5alpha8AlphaSet8evaluate(sol.alpha_set, belief);
  const _cur_v = _bind._0;
  const _cur_a = _bind._1;
  const _cur_idx = _bind._2;
  const vecs_json = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    const _p = sol.alpha_set;
    if (i < _p.vectors.len) {
      const _bind$2 = sol.alpha_set.vectors;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const av = _bind$2.buf[i];
      const _bind$3 = [];
      const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), undefined);
      const _p$2 = av.action + 0;
      const _p$3 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(m, "action", new _M0DTPC14json4Json6Number(_p$2, _p$3));
      const _bind$4 = pomdp.actions;
      const _bind$5 = av.action;
      if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
        $panic();
      }
      const _p$4 = _bind$4.buf[_bind$5];
      _M0MPB3Map3setGsRPC14json4JsonE(m, "action_name", new _M0DTPC14json4Json6String(_p$4));
      _M0MPB3Map3setGsRPC14json4JsonE(m, "values", _M0FP414muziyongshixin9moonpomdp3src3web16num__array__json(av.values));
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(vecs_json, new _M0DTPC14json4Json6Object(m));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = [];
  const obj = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
  const _p = sol.algorithm;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "algorithm", new _M0DTPC14json4Json6String(_p));
  const _p$2 = sol.start_value;
  const _p$3 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "start_value", new _M0DTPC14json4Json6Number(_p$2, _p$3));
  const _p$4 = sol.start_action + 0;
  const _p$5 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "start_action", new _M0DTPC14json4Json6Number(_p$4, _p$5));
  const _bind$3 = pomdp.actions;
  const _bind$4 = sol.start_action;
  if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
    $panic();
  }
  const _p$6 = _bind$3.buf[_bind$4];
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "start_action_name", new _M0DTPC14json4Json6String(_p$6));
  const _p$7 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "belief_value", new _M0DTPC14json4Json6Number(_cur_v, _p$7));
  const _p$8 = _cur_a + 0;
  const _p$9 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "belief_action", new _M0DTPC14json4Json6Number(_p$8, _p$9));
  const _bind$5 = pomdp.actions;
  if (_cur_a < 0 || _cur_a >= _bind$5.len) {
    $panic();
  }
  const _p$10 = _bind$5.buf[_cur_a];
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "belief_action_name", new _M0DTPC14json4Json6String(_p$10));
  const _p$11 = _cur_idx + 0;
  const _p$12 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "winning_vector_idx", new _M0DTPC14json4Json6Number(_p$11, _p$12));
  const _p$13 = sol.alpha_set;
  const _p$14 = _p$13.vectors.len + 0;
  const _p$15 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "num_vectors", new _M0DTPC14json4Json6Number(_p$14, _p$15));
  const _p$16 = sol.iterations + 0;
  const _p$17 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "iterations", new _M0DTPC14json4Json6Number(_p$16, _p$17));
  const _p$18 = sol.converged;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "converged", _p$18 ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
  const _p$19 = sol.num_beliefs + 0;
  const _p$20 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "num_beliefs", new _M0DTPC14json4Json6Number(_p$19, _p$20));
  _M0MPB3Map3setGsRPC14json4JsonE(obj, "vectors", new _M0DTPC14json4Json5Array(vecs_json));
  return new _M0DTPC14json4Json6Object(obj);
}
function _M0FP414muziyongshixin9moonpomdp3src3web13list__presets() {
  let items_buf = [{ _0: "tiger", _1: "Cassandra Tiger (1994)", _2: "Classic 2-state active-sensing benchmark: listen (85% accuracy, -1) vs open doors (+10 / -100). Analytical V*(b0) = 19.37.", _3: _M0FP414muziyongshixin9moonpomdp3src5model13tiger_2einner(0.95, 0.85) }, { _0: "machine", _1: "Predictive Machine Maintenance", _2: "3-state industrial reliability POMDP: balance operating profit (+12/+5), noisy sensors, active inspection (-2), and overhaul (-12).", _3: _M0FP414muziyongshixin9moonpomdp3src5model28machine__maintenance_2einner(0.95) }, { _0: "corridor", _1: "4-Cell Active Localization Corridor", _2: "Uncertain 4-cell robot corridor: actively navigate to a wall landmark to collapse belief entropy before claiming target c2.", _3: _M0FP414muziyongshixin9moonpomdp3src5model30corridor__localization_2einner(0.95) }, { _0: "sensor", _1: "Active Sensor Target Tracking", _2: "4-quadrant moving target: choose northern/southern radar pings vs high-stakes capture under lateral drift.", _3: _M0FP414muziyongshixin9moonpomdp3src5model24sensor__tracking_2einner(0.92) }, { _0: "shuttle", _1: "Chrisman Space Shuttle (8-State)", _2: "Classic 8-state orbital cargo docking POMDP between LRV and MRV stations with sparse transitions and noisy attitude sensors.", _3: _M0FP414muziyongshixin9moonpomdp3src5model15shuttle_2einner(0.95) }, { _0: "maze4x3", _1: "Russell & Norvig 4x3 Maze (11-State)", _2: "Classic 11-state partially observable 4x3 stochastic maze with noisy wall-configuration sensors, +1 goal, and -1 pit.", _3: _M0FP414muziyongshixin9moonpomdp3src5model17maze__4x3_2einner(0.95, -0.04) }];
  let items_len = 6;
  const arr = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < items_len) {
      if (i < 0 || i >= items_len) {
        $panic();
      }
      const _bind = items_buf[i];
      const _id = _bind._0;
      const _title = _bind._1;
      const _summary = _bind._2;
      const _p = _bind._3;
      const _bind$2 = [];
      const m = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
      _M0MPB3Map3setGsRPC14json4JsonE(m, "id", new _M0DTPC14json4Json6String(_id));
      _M0MPB3Map3setGsRPC14json4JsonE(m, "title", new _M0DTPC14json4Json6String(_title));
      _M0MPB3Map3setGsRPC14json4JsonE(m, "summary", new _M0DTPC14json4Json6String(_summary));
      const _p$2 = _p.states.len + 0;
      const _p$3 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(m, "states", new _M0DTPC14json4Json6Number(_p$2, _p$3));
      const _p$4 = _p.actions.len + 0;
      const _p$5 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(m, "actions", new _M0DTPC14json4Json6Number(_p$4, _p$5));
      const _p$6 = _p.observations.len + 0;
      const _p$7 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(m, "observations", new _M0DTPC14json4Json6Number(_p$6, _p$7));
      const _p$8 = _p.discount;
      const _p$9 = undefined;
      _M0MPB3Map3setGsRPC14json4JsonE(m, "discount", new _M0DTPC14json4Json6Number(_p$8, _p$9));
      const _p$10 = _M0FP414muziyongshixin9moonpomdp3src6format21to__cassandra__string(_p);
      _M0MPB3Map3setGsRPC14json4JsonE(m, "cassandra", new _M0DTPC14json4Json6String(_p$10));
      _M0MPC15array5Array4pushGRPB5ArrayGRPB5ArrayGRPB5ArrayGdEEEE(arr, new _M0DTPC14json4Json6Object(m));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "presets", new _M0DTPC14json4Json5Array(arr));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP414muziyongshixin9moonpomdp3src3web16solve__cassandra(source, belief_json, exact_horizon) {
  let pomdp;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einner(source, "studio-model");
      if (_bind.$tag === 1) {
        const _ok = _bind;
        pomdp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP414muziyongshixin9moonpomdp3src3web9json__err(_M0IP016_24default__implPB4Show10to__stringGRP414muziyongshixin9moonpomdp3src6format10ParseErrorE(_try_err));
  }
  const belief = _M0FP414muziyongshixin9moonpomdp3src3web23parse__belief__override(pomdp, belief_json);
  const blind = _M0FP414muziyongshixin9moonpomdp3src6solver12solve__blind(pomdp);
  const pbvi = _M0FP414muziyongshixin9moonpomdp3src6solver19solve__pbvi_2einner(pomdp, 40, 4, 45, 1e-06, 1337n);
  const perseus = _M0FP414muziyongshixin9moonpomdp3src6solver22solve__perseus_2einner(pomdp, 50, 100, 1e-06, 2026n);
  const fib = _M0FP414muziyongshixin9moonpomdp3src6solver18solve__fib_2einner(pomdp, 1e-09, 2000);
  const qmdp = _M0FP414muziyongshixin9moonpomdp3src6solver11solve__qmdp(pomdp);
  const best_lower = pbvi.start_value >= perseus.start_value ? pbvi : perseus;
  const cert = _M0FP414muziyongshixin9moonpomdp3src7certify25certify__sandwich_2einner(pomdp, best_lower.alpha_set, fib.alpha_set, 64, 0.001, 9001n);
  const fsc = _M0FP414muziyongshixin9moonpomdp3src6solver12extract__fsc(pomdp, best_lower.alpha_set);
  const mc = _M0FP414muziyongshixin9moonpomdp3src7certify28evaluate__policy__mc_2einner(pomdp, best_lower.alpha_set, 100, 60, 2026n);
  let exact_json;
  if (exact_horizon > 0 && (pomdp.states.len <= 4 && pomdp.observations.len <= 3)) {
    const clamped_h = exact_horizon > 5 ? 5 : exact_horizon;
    const ex = _M0FP414muziyongshixin9moonpomdp3src6solver24solve__exact__vi_2einner(pomdp, clamped_h, true, 1e-06, 1e-08, 96);
    exact_json = _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, ex, belief);
  } else {
    exact_json = _M0DTPC14json4Json4Null__;
  }
  const pwlc_svg = _M0FP414muziyongshixin9moonpomdp3src3viz29render__pwlc__2d__svg_2einner(pomdp, best_lower.alpha_set, fib.alpha_set, belief, 680, 360);
  const belief_svg = _M0FP414muziyongshixin9moonpomdp3src3viz33render__belief__bars__svg_2einner(pomdp, belief, 460, 0);
  const fsc_svg = _M0FP414muziyongshixin9moonpomdp3src3viz24render__fsc__svg_2einner(pomdp, fsc, 520, 340);
  const _bind = [];
  const cert_map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = cert.valid;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "valid", _p ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__);
  const _p$2 = cert.upper_superharmonic_violation;
  const _p$3 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "upper_superharmonic_violation", new _M0DTPC14json4Json6Number(_p$2, _p$3));
  const _p$4 = cert.lower_subharmonic_violation;
  const _p$5 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "lower_subharmonic_violation", new _M0DTPC14json4Json6Number(_p$4, _p$5));
  const _p$6 = cert.max_order_violation;
  const _p$7 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "max_order_violation", new _M0DTPC14json4Json6Number(_p$6, _p$7));
  const _p$8 = cert.start_lower;
  const _p$9 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "start_lower", new _M0DTPC14json4Json6Number(_p$8, _p$9));
  const _p$10 = cert.start_upper;
  const _p$11 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "start_upper", new _M0DTPC14json4Json6Number(_p$10, _p$11));
  const _p$12 = cert.start_gap;
  const _p$13 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "start_gap", new _M0DTPC14json4Json6Number(_p$12, _p$13));
  const _p$14 = cert.probes_checked + 0;
  const _p$15 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "probes_checked", new _M0DTPC14json4Json6Number(_p$14, _p$15));
  const _p$16 = cert.reason;
  _M0MPB3Map3setGsRPC14json4JsonE(cert_map, "reason", new _M0DTPC14json4Json6String(_p$16));
  const _bind$2 = [];
  const mc_map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
  const _p$17 = mc.episodes + 0;
  const _p$18 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(mc_map, "episodes", new _M0DTPC14json4Json6Number(_p$17, _p$18));
  const _p$19 = mc.horizon + 0;
  const _p$20 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(mc_map, "horizon", new _M0DTPC14json4Json6Number(_p$19, _p$20));
  const _p$21 = mc.mean_return;
  const _p$22 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(mc_map, "mean_return", new _M0DTPC14json4Json6Number(_p$21, _p$22));
  const _p$23 = mc.std_dev;
  const _p$24 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(mc_map, "std_dev", new _M0DTPC14json4Json6Number(_p$23, _p$24));
  const _p$25 = mc.ci95_half_width;
  const _p$26 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(mc_map, "ci95_half_width", new _M0DTPC14json4Json6Number(_p$25, _p$26));
  const _bind$3 = [];
  const model_map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(model_map, "states", _M0FP414muziyongshixin9moonpomdp3src3web16str__array__json(pomdp.states));
  _M0MPB3Map3setGsRPC14json4JsonE(model_map, "actions", _M0FP414muziyongshixin9moonpomdp3src3web16str__array__json(pomdp.actions));
  _M0MPB3Map3setGsRPC14json4JsonE(model_map, "observations", _M0FP414muziyongshixin9moonpomdp3src3web16str__array__json(pomdp.observations));
  const _p$27 = pomdp.discount;
  const _p$28 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(model_map, "discount", new _M0DTPC14json4Json6Number(_p$27, _p$28));
  _M0MPB3Map3setGsRPC14json4JsonE(model_map, "start", _M0FP414muziyongshixin9moonpomdp3src3web16num__array__json(pomdp.start));
  const _bind$4 = [];
  const solvers_map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(solvers_map, "blind", _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, blind, belief));
  _M0MPB3Map3setGsRPC14json4JsonE(solvers_map, "pbvi", _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, pbvi, belief));
  _M0MPB3Map3setGsRPC14json4JsonE(solvers_map, "perseus", _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, perseus, belief));
  _M0MPB3Map3setGsRPC14json4JsonE(solvers_map, "fib", _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, fib, belief));
  _M0MPB3Map3setGsRPC14json4JsonE(solvers_map, "qmdp", _M0FP414muziyongshixin9moonpomdp3src3web21alpha__solution__json(pomdp, qmdp, belief));
  _M0MPB3Map3setGsRPC14json4JsonE(solvers_map, "exact", exact_json);
  const _bind$5 = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "model", new _M0DTPC14json4Json6Object(model_map));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "belief", _M0FP414muziyongshixin9moonpomdp3src3web16num__array__json(belief.probs));
  const _p$29 = _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(belief);
  const _p$30 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "belief_entropy", new _M0DTPC14json4Json6Number(_p$29, _p$30));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "solvers", new _M0DTPC14json4Json6Object(solvers_map));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "certificate", new _M0DTPC14json4Json6Object(cert_map));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "mc", new _M0DTPC14json4Json6Object(mc_map));
  const _p$31 = _M0MP414muziyongshixin9moonpomdp3src6solver21FiniteStateController11to__mermaid(fsc, pomdp);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "fsc_mermaid", new _M0DTPC14json4Json6String(_p$31));
  const _p$32 = _M0MP414muziyongshixin9moonpomdp3src6solver21FiniteStateController7to__dot(fsc, pomdp);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "fsc_dot", new _M0DTPC14json4Json6String(_p$32));
  const _p$33 = fsc.nodes.len + 0;
  const _p$34 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "fsc_nodes", new _M0DTPC14json4Json6Number(_p$33, _p$34));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "pwlc_svg", new _M0DTPC14json4Json6String(pwlc_svg));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "belief_svg", new _M0DTPC14json4Json6String(belief_svg));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "fsc_svg", new _M0DTPC14json4Json6String(fsc_svg));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
function _M0FP414muziyongshixin9moonpomdp3src3web12step__belief(source, belief_json, action_idx, obs_idx) {
  let pomdp;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einner(source, "studio-model");
      if (_bind.$tag === 1) {
        const _ok = _bind;
        pomdp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP414muziyongshixin9moonpomdp3src3web9json__err(_M0IP016_24default__implPB4Show10to__stringGRP414muziyongshixin9moonpomdp3src6format10ParseErrorE(_try_err));
  }
  if (action_idx < 0 || action_idx >= pomdp.actions.len) {
    return _M0FP414muziyongshixin9moonpomdp3src3web9json__err("action index out of bounds");
  }
  if (obs_idx < 0 || obs_idx >= pomdp.observations.len) {
    return _M0FP414muziyongshixin9moonpomdp3src3web9json__err("observation index out of bounds");
  }
  const belief = _M0FP414muziyongshixin9moonpomdp3src3web23parse__belief__override(pomdp, belief_json);
  const exp_r = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp16expected__reward(pomdp, belief, action_idx);
  const _bind = _M0MP414muziyongshixin9moonpomdp3src5model5Pomdp14update__belief(pomdp, belief, action_idx, obs_idx);
  if (_bind === undefined) {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "observation '";
    _string_builder.val = `${_string_builder.val}${_p}`;
    const _bind$2 = pomdp.observations;
    if (obs_idx < 0 || obs_idx >= _bind$2.len) {
      $panic();
    }
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$2.buf[obs_idx]);
    const _p$2 = "' has zero probability under current belief and action '";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    const _bind$3 = pomdp.actions;
    if (action_idx < 0 || action_idx >= _bind$3.len) {
      $panic();
    }
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _bind$3.buf[action_idx]);
    const _p$3 = "'";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return _M0FP414muziyongshixin9moonpomdp3src3web9json__err(_string_builder.val);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _next_b = _x._0;
    const _obs_prob = _x._1;
    const _bind$2 = [];
    const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 0), undefined);
    _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
    const _bind$3 = pomdp.actions;
    if (action_idx < 0 || action_idx >= _bind$3.len) {
      $panic();
    }
    const _p = _bind$3.buf[action_idx];
    _M0MPB3Map3setGsRPC14json4JsonE(root, "action_name", new _M0DTPC14json4Json6String(_p));
    const _bind$4 = pomdp.observations;
    if (obs_idx < 0 || obs_idx >= _bind$4.len) {
      $panic();
    }
    const _p$2 = _bind$4.buf[obs_idx];
    _M0MPB3Map3setGsRPC14json4JsonE(root, "obs_name", new _M0DTPC14json4Json6String(_p$2));
    const _p$3 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "obs_prob", new _M0DTPC14json4Json6Number(_obs_prob, _p$3));
    const _p$4 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "expected_reward", new _M0DTPC14json4Json6Number(exp_r, _p$4));
    const _p$5 = _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(belief);
    const _p$6 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "entropy_before", new _M0DTPC14json4Json6Number(_p$5, _p$6));
    const _p$7 = _M0MP414muziyongshixin9moonpomdp3src5model6Belief7entropy(_next_b);
    const _p$8 = undefined;
    _M0MPB3Map3setGsRPC14json4JsonE(root, "entropy_after", new _M0DTPC14json4Json6Number(_p$7, _p$8));
    _M0MPB3Map3setGsRPC14json4JsonE(root, "next_belief", _M0FP414muziyongshixin9moonpomdp3src3web16num__array__json(_next_b.probs));
    const _p$9 = _M0FP414muziyongshixin9moonpomdp3src3viz33render__belief__bars__svg_2einner(pomdp, _next_b, 460, 0);
    _M0MPB3Map3setGsRPC14json4JsonE(root, "belief_svg", new _M0DTPC14json4Json6String(_p$9));
    return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
  }
}
function _M0FP414muziyongshixin9moonpomdp3src3web19plan__online__pomcp(source, belief_json, simulations, seed) {
  let pomdp;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP414muziyongshixin9moonpomdp3src6format24parse__cassandra_2einner(source, "studio-model");
      if (_bind.$tag === 1) {
        const _ok = _bind;
        pomdp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return _M0FP414muziyongshixin9moonpomdp3src3web9json__err(_M0IP016_24default__implPB4Show10to__stringGRP414muziyongshixin9moonpomdp3src6format10ParseErrorE(_try_err));
  }
  const belief = _M0FP414muziyongshixin9moonpomdp3src3web23parse__belief__override(pomdp, belief_json);
  const sims = simulations < 50 ? 50 : simulations > 8000 ? 8000 : simulations;
  const plan = _M0FP414muziyongshixin9moonpomdp3src6solver19plan__pomcp_2einner(pomdp, belief, sims, 15, 0, BigInt.asUintN(64, BigInt.asUintN(64, BigInt(seed)) + 1n));
  const _bind = [];
  const root = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE(root, "ok", _M0DTPC14json4Json4True__);
  const _p = plan.best_action + 0;
  const _p$2 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "best_action", new _M0DTPC14json4Json6Number(_p, _p$2));
  const _bind$2 = pomdp.actions;
  const _bind$3 = plan.best_action;
  if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
    $panic();
  }
  const _p$3 = _bind$2.buf[_bind$3];
  _M0MPB3Map3setGsRPC14json4JsonE(root, "best_action_name", new _M0DTPC14json4Json6String(_p$3));
  const _p$4 = plan.estimated_value;
  const _p$5 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "estimated_value", new _M0DTPC14json4Json6Number(_p$4, _p$5));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "action_names", _M0FP414muziyongshixin9moonpomdp3src3web16str__array__json(pomdp.actions));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "action_values", _M0FP414muziyongshixin9moonpomdp3src3web16num__array__json(plan.action_values));
  _M0MPB3Map3setGsRPC14json4JsonE(root, "action_visits", _M0FP414muziyongshixin9moonpomdp3src3web16int__array__json(plan.action_visits));
  const _p$6 = plan.total_simulations + 0;
  const _p$7 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "total_simulations", new _M0DTPC14json4Json6Number(_p$6, _p$7));
  const _p$8 = plan.tree_nodes + 0;
  const _p$9 = undefined;
  _M0MPB3Map3setGsRPC14json4JsonE(root, "tree_nodes", new _M0DTPC14json4Json6Number(_p$8, _p$9));
  return _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6Object(root), false, 0, undefined);
}
export { _M0FP414muziyongshixin9moonpomdp3src3web13list__presets as list_presets, _M0FP414muziyongshixin9moonpomdp3src3web16solve__cassandra as solve_cassandra, _M0FP414muziyongshixin9moonpomdp3src3web12step__belief as step_belief, _M0FP414muziyongshixin9moonpomdp3src3web19plan__online__pomcp as plan_online_pomcp }
