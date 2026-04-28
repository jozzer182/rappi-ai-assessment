(self["webpackChunkb_c_i18n"] = self["webpackChunkb_c_i18n"] || []).push([[64], {
    49977: function(e, o, a) {
        "use strict";
        a.d(o, {
            TK: function() {
                return y
            },
            S3: function() {
                return E
            },
            Lk: function() {
                return _
            },
            qf: function() {
                return F
            },
            LD: function() {
                return m
            },
            Nu: function() {
                return v
            },
            y0: function() {
                return A
            },
            r5: function() {
                return I
            },
            HK: function() {
                return g
            },
            $C: function() {
                return S
            },
            OK: function() {
                return D
            },
            LR: function() {
                return p
            },
            vm: function() {
                return f
            },
            c6: function() {
                return C
            },
            XL: function() {
                return w
            },
            Ri: function() {
                return h
            },
            EA: function() {
                return b
            }
        });
        a(21249);
        var n = a(4224)
          , t = (a(92222),
        a(69426))
          , r = function(e) {
            var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8358;
            return "https://mock.xiaojukeji.com/mock/".concat(o, "/").concat(e)
        }
          , i = {};
        t.Z.isDev && (i = {
            ENTREAG_ORDER_DETAIL: r("entrega/orderDetailForH5")
        });
        var s = i
          , d = n.Z.cApiBase
          , c = n.Z.actApiBase
          , u = n.Z.cashierApiBase
          , l = n.Z.adsApiBase
          , p = {
            FEED_INDEX_V2: d + "/feed/indexV2",
            FEED_TOPIC_INDEX_V2: d + "/feed/topicIndexV2",
            FEED_RECOMMEND: d + "/feed/recommend",
            FEED_SEARCH: d + "/feed/search",
            FEED_SEARCH_SUGGESTION: d + "/feed/searchSuggestion",
            HOME_SERVICE_CITY_LIST: d + "/feed/unopened"
        }
          , _ = {
            ADDRESS_CREATE: d + "/address/create",
            ADDRESS_UPDATE: d + "/address/update",
            ADDRESS_DELETE: d + "/address/delete",
            ADDRESS_TEXTSEARCH: d + "/address/textSearch",
            ADDRESS_BACKTOFRONT: d + "/address/backToFront",
            ADDRESS_LIST: d + "/address/listPage",
            GET_ADDRESS_BY_LOCATION: d + "/address/getCurrentPoi",
            ADDRESS_REVERSE_POI: d + "/address/reversePoi",
            UPDATE_DELIVER_METHOD: d + "/address/updateDeliveryMethod"
        }
          , m = {
            BILL_INFO: d + "/bill/info",
            FAST_BUY: d + "/bill/fastBuy",
            BILL_UPDATE: d + "/bill/update",
            UPDATE_BILL_ALERT: d + "/bill/alert",
            GLOBAL_CART_BILL_LIST: d + "/bill/list"
        }
          , f = {
            ORDER_PAY: d + "/order/getPayStatus",
            ORDER_DETAIL_BATCH: d + "/order/detailBatch",
            ORDER_LAYOUT_BATCH: d + "/order/pageBatch",
            DEBT_REPAY: d + "/debt/repay",
            DEBT_REPAY_FAIL: d + "/debt/repayFail",
            ORDER_REMARK_TAGS: d + "/order/remarkTags",
            ORDER_CREATE: d + "/order/create",
            ORDER_CREATE_V2: d + "/order/createV2",
            ORDER_CANCEL: d + "/order/cancelV2",
            ORDER_CONFIRM_MEAL: d + "/order/confirmMeal",
            ORDER_REMINDER_MEAL: d + "/order/sendReminder",
            ORDER_SENDRECEIPT: d + "/order/sendReceiptV2",
            ORDER_LIST_V2: d + "/order/orderListV2",
            ORDER_REFUND: d + "/order/abnormalItemsInfo",
            ORDER_EVALUATION_TAG_LIST: d + "/evaluation/tagList",
            ORDER_EVALUATION_EVALUATE: d + "/evaluation/evaluate",
            ORDER_EVALUATION_GET_EVALUATE_INFO: d + "/evaluation/evaluationInfo"
        }
          , v = {
            CART_INFO: d + "/cart/info",
            GLOBAL_CART_CLEAR: d + "/cart/clear",
            CART_SETAMOUNT: d + "/cart/setItemsAmount",
            CART_SETITEM: d + "/cart/setItem"
        }
          , g = {
            FETCH_COUPONlIST: d + "/coupon/fetchCouponList",
            CART_REDEEM: c + "/act-api/api/code/cartRedeem",
            PRODUCT_LIST: d + "/memberBenefit/productList",
            GET_WALLET_COUPONS: c + "/act-api/api/sidebar/validCouponsV2",
            SIDEBAR_EXCHANGE_COUPONS: c + "/act-api/api/code/sidebarRedeem"
        }
          , h = {
            SHOP_INDEX: d + "/shop/index",
            SHOP_SEARCH: d + "/shop/search",
            ITEM_DETAIL: d + "/item/detail"
        }
          , C = {
            PAY_GETPAYINFO: d + "/pay/getPayInfo",
            GET_PAY_STATUS: u + "/gulfstream/pay/v1/didipay/getPayStatus",
            GET_PAY_SUCCESS: d + "/pay/getSuccessPayInfo"
        }
          , y = {
            POP_DIALOG_EXPOSURE: c + "/growth/report/bannerExposure",
            NA_POP_DIALOG: c + "/act-api/growth/common/popDialog",
            FEED_EFO_MORE: d + "/feed/efoMore"
        }
          , b = {
            SET_APP_LANG: d + "/user/setAppLang",
            GET_DISCOUNT_NEWS_SWITCH: d + "/setting/discountNewsInfo",
            SET_DISCOUNT_NEWS_SWITCH: d + "/setting/setDiscountNews",
            SET_PERSONALIZED_SWITCH: d + "/user/updatePersonalizedSettings",
            GET_PERSONALIZED_SWITCH: d + "/user/getPersonalizedSettings",
            GET_DATA_SEND_INFO: d + "/user/getDataSendingInfo",
            SEND_DATA: d + "/user/sendData",
            UPDATE_USER_INFO: d + "/user/updateUserInfo",
            ORDER_GET_RECEIPT_RECEIVER_INFO: d + "/user/getReceiptReceiverInfo",
            ORDER_SAVE_RECEIPT_RECEIVER_INFO: d + "/user/updateReceiptUp"
        }
          , A = {
            COMMON_CONFIG: d + "/common/config",
            POP_DIALOG: d + "/common/popDialog",
            IDENTITY: d + "/common/identity",
            SIDE_BAR: d + "/common/sidebar",
            GET_TOKEN: d + "/common/getToken",
            COMMON_NOTIFYCONFIRMATION: d + "/common/notifyConfirmation",
            PROTECT_NUM: d + "/virtualtel/preCall",
            UPLOAD_BASE64_IMAGE: d + "/common/uploadbase64"
        }
          , F = {
            CANCEL_DUTY: d + "/order/cancelDutyV2",
            CANCEL_ORDER: d + "/order/cancelV2",
            GET_CANCEL_REASON: d + "/order/getCancelReason",
            APPLY_CANCEL: d + "/cancel/apply",
            CANCEL_REASON: d + "/order/cancelReason",
            GET_CANCEL_FLOW: d + "/cancel/applyFlow",
            GET_CANCEL_ORDER_REFUND_DETAIL: d + "/order/refundDetail"
        }
          , I = {
            GET_MISS_ITEM_INFO: d + "/complaint/missItemInfo",
            GET_APPEAL_PROGRESS: d + "/complaint/process",
            MISS_ITEM_APPEAL: d + "/complaint/missItemsAppeal",
            GET_REFUND_REE: d + "/complaint/getRefundFee",
            POST_APPEAL_DATA: d + "/complaint/missItem"
        }
          , E = {
            ACTIVITY_RECOMMEND: c + "/act-api/Api/Recactivity/getRecommendPage",
            REWARD_LIST: c + "/act-api/Api/Recactivity/getRewardList",
            SHORT_CHAIN: c + "/act-api/Growth/ShortUrl/add"
        }
          , D = {
            ENTREAG_ORDER_DETAIL: d + "/entrega/orderDetailForH5",
            PROTECT_NUM_NO_LOGIN: d + "/entrega/virtualTelPreCallNoLogin",
            PROTECT_NUM: d + "/entrega/virtualTelPreCall"
        }
          , S = {
            GET_DEEP_LINK: l + "/ads/himalayas/adDeepLink/getUrlScheme"
        }
          , w = {
            GET_REFERRAL_INFO_SHOP: d + "/shop/floatLayer"
        }
          , P = [p, _, m, f, v, h, C, y, b, A, g, F, I, E, D, S, w];
        P.map((function(e) {
            return Object.assign(e, s)
        }
        ))
    },
    55102: function(e, o, a) {
        "use strict";
        var n = a(53503)
          , t = a(82589);
        o["Z"] = (0,
        n.a)(t)
    },
    55553: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            apiGetCommonPopup: function() {
                return r
            },
            apiGetEFOMore: function() {
                return i
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.TK.NA_POP_DIALOG, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.TK.FEED_EFO_MORE, {
                param: e
            })
        }
    },
    34827: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            addressCreate: function() {
                return i
            },
            addressDelete: function() {
                return d
            },
            addressList: function() {
                return c
            },
            addressTextsearch: function() {
                return r
            },
            addressUpdate: function() {
                return s
            },
            getAddressByLocation: function() {
                return u
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.Lk.ADDRESS_TEXTSEARCH, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.Lk.ADDRESS_CREATE, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.Lk.ADDRESS_UPDATE, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.Lk.ADDRESS_DELETE, {
                param: e
            })
        }
        function c(e) {
            return (0,
            n.v_)(t.Lk.ADDRESS_LIST, {
                param: e
            })
        }
        function u(e) {
            return (0,
            n.v_)(t.Lk.GET_ADDRESS_BY_LOCATION, {
                param: e
            })
        }
    },
    97458: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            applyCancel: function() {
                return d
            },
            cancelDuty: function() {
                return r
            },
            cancelOrder: function() {
                return i
            },
            getCancelFlow: function() {
                return u
            },
            getCancelOrderRefundDetail: function() {
                return l
            },
            getCancelReason: function() {
                return s
            },
            submitCancelReason: function() {
                return c
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.qf.CANCEL_DUTY, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.qf.CANCEL_ORDER, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.qf.GET_CANCEL_REASON, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.qf.APPLY_CANCEL, {
                param: e
            })
        }
        function c(e) {
            return (0,
            n.v_)(t.qf.CANCEL_REASON, {
                param: e
            })
        }
        function u(e) {
            return (0,
            n.v_)(t.qf.GET_CANCEL_FLOW, {
                param: e
            })
        }
        var l = function(e) {
            return (0,
            n.v_)(t.qf.GET_CANCEL_ORDER_REFUND_DETAIL, {
                param: e
            })
        }
    },
    11617: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            apiBillAlert: function() {
                return d
            },
            apiBillInfo: function() {
                return r
            },
            apiBillUpdate: function() {
                return s
            },
            apiFastBuy: function() {
                return i
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.LD.BILL_INFO, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.LD.FAST_BUY, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.LD.BILL_UPDATE, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.LD.UPDATE_BILL_ALERT, {
                param: e
            })
        }
    },
    39974: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            addOrUpdateItem: function() {
                return r
            },
            cartInfo: function() {
                return i
            },
            golbalBillList: function() {
                return d
            },
            golbalCartClear: function() {
                return c
            },
            recoveryCart: function() {
                return u
            },
            setItemsAmount: function() {
                return s
            }
        });
        a(38862);
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.Nu.CART_SETITEM, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.Nu.CART_INFO, {
                param: e
            })
        }
        function s(e) {
            var o = e.cartId
              , a = e.content
              , r = e.revision;
            return (0,
            n.v_)(t.Nu.CART_SETAMOUNT, {
                param: {
                    cartId: o,
                    content: JSON.stringify(a),
                    revision: r
                }
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.LD.GLOBAL_CART_BILL_LIST, {
                param: e
            })
        }
        function c(e) {
            return (0,
            n.v_)(t.Nu.GLOBAL_CART_CLEAR, {
                param: e
            })
        }
        function u(e) {
            var o = e.orderId;
            return (0,
            n.v_)(t.LD.BILL_INFO, {
                param: {
                    orderId: o
                }
            })
        }
    },
    74799: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            getCityList: function() {
                return u
            },
            getCountry: function() {
                return c
            },
            getToken: function() {
                return d
            },
            getVirtualtelCall: function() {
                return i
            },
            sidebar: function() {
                return r
            },
            uploadBase64Image: function() {
                return s
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.y0.SIDE_BAR, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.y0.PROTECT_NUM, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.y0.UPLOAD_BASE64_IMAGE, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.y0.GET_TOKEN, {
                param: e
            })
        }
        function c(e) {
            return (0,
            n.v_)(t.y0.COMMON_CONFIG, {
                param: e
            })
        }
        function u(e) {
            return (0,
            n.v_)(t.LR.HOME_SERVICE_CITY_LIST, {
                param: e
            })
        }
    },
    15921: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            appealToService: function() {
                return s
            },
            getAppealProgress: function() {
                return i
            },
            getMissItemInfo: function() {
                return r
            },
            getRefundFee: function() {
                return d
            },
            postFeedbackData: function() {
                return c
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.r5.GET_MISS_ITEM_INFO, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.r5.GET_APPEAL_PROGRESS, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.r5.MISS_ITEM_APPEAL, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.r5.GET_REFUND_REE, {
                param: e
            })
        }
        function c(e) {
            return (0,
            n.v_)(t.r5.POST_APPEAL_DATA, {
                param: e
            })
        }
    },
    52537: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            cartRedeem: function() {
                return i
            },
            fetchCouponList: function() {
                return r
            },
            getWalletCoupons: function() {
                return d
            },
            productList: function() {
                return s
            },
            sidebarExchange: function() {
                return c
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.HK.FETCH_COUPONlIST, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.HK.CART_REDEEM, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.HK.PRODUCT_LIST, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.HK.GET_WALLET_COUPONS, {
                param: e
            })
        }
        function c(e) {
            return (0,
            n.v_)(t.HK.SIDEBAR_EXCHANGE_COUPONS, {
                param: e
            })
        }
    },
    60249: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            getDeepLink: function() {
                return s
            }
        });
        var n = a(86080)
          , t = a(7218)
          , r = a(49977)
          , i = a(75109);
        function s(e) {
            var o = (0,
            i.no)();
            return (0,
            t.U2)(r.$C.GET_DEEP_LINK, {
                param: (0,
                n.Z)({
                    osType: o
                }, e)
            })
        }
    },
    9812: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            apiEntregaGetVirtualtelCall: function() {
                return i
            },
            apiEntregaOrderDetail: function() {
                return r
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.OK.ENTREAG_ORDER_DETAIL, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.OK.PROTECT_NUM_NO_LOGIN, {
                param: e
            })
        }
    },
    47208: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            feedIndexV2: function() {
                return r
            },
            feedSearch: function() {
                return s
            },
            popDialog: function() {
                return i
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.LR.FEED_INDEX_V2, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.y0.POP_DIALOG, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.LR.FEED_SEARCH, {
                param: e
            })
        }
    },
    46193: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            apiOrderCreate: function() {
                return _
            },
            apiOrderEvaTagList: function() {
                return u
            },
            apiOrderGetEvaInfo: function() {
                return p
            },
            apiOrderList: function() {
                return f
            },
            apiOrderPostEva: function() {
                return l
            },
            cancelOrder: function() {
                return m
            },
            confirmMeal: function() {
                return C
            },
            debtRepay: function() {
                return y
            },
            debtRepayFail: function() {
                return b
            },
            getDebtRepay: function() {
                return A
            },
            getOrderStatus: function() {
                return g
            },
            orderDetailBatch: function() {
                return h
            },
            orderPageBatch: function() {
                return v
            }
        });
        var n = a(51907)
          , t = a(85617)
          , r = a(7218)
          , i = a(49977)
          , s = a(55102)
          , d = a(4224)
          , c = a(25241);
        function u(e) {
            return (0,
            r.v_)(i.vm.ORDER_EVALUATION_TAG_LIST, {
                param: e
            })
        }
        function l(e) {
            return (0,
            r.v_)(i.vm.ORDER_EVALUATION_EVALUATE, {
                param: e
            })
        }
        function p(e) {
            return (0,
            r.v_)(i.vm.ORDER_EVALUATION_GET_EVALUATE_INFO, {
                param: e
            })
        }
        function _(e) {
            return (0,
            r.v_)(i.vm.ORDER_CREATE_V2, {
                param: e
            })
        }
        function m(e) {
            var o = e.orderId
              , a = e.paymentError;
            return (0,
            r.v_)(i.vm.ORDER_CANCEL, {
                param: {
                    orderId: o,
                    paymentError: a
                }
            })
        }
        function f(e) {
            return (0,
            r.v_)(i.vm.ORDER_LIST_V2, {
                param: e
            })
        }
        function v(e) {
            return (0,
            r.v_)(i.vm.ORDER_LAYOUT_BATCH, {
                param: e
            })
        }
        function g(e) {
            var o = e.orderId;
            return (0,
            r.v_)(i.vm.ORDER_LAYOUT_BATCH, {
                param: {
                    orderIds: o
                }
            })
        }
        function h(e) {
            return (0,
            r.v_)(i.vm.ORDER_DETAIL_BATCH, {
                param: e
            })
        }
        function C(e) {
            return (0,
            r.v_)(i.vm.ORDER_CONFIRM_MEAL, {
                param: e
            })
        }
        function y(e) {
            var o = e.orderId
              , a = e.debtId
              , n = e.payChannel;
            return (0,
            r.v_)(i.vm.DEBT_REPAY, {
                param: {
                    orderId: o,
                    debtId: a,
                    payChannel: n
                }
            })
        }
        function b(e) {
            var o = e.orderId
              , a = e.debtId;
            return (0,
            r.v_)(i.vm.DEBT_REPAY_FAIL, {
                param: {
                    orderId: o,
                    debtId: a
                }
            })
        }
        function A(e) {
            return F.apply(this, arguments)
        }
        function F() {
            return F = (0,
            t.Z)((0,
            n.Z)().mark((function e(o) {
                var a, t, r, i, u, l;
                return (0,
                n.Z)().wrap((function(e) {
                    while (1)
                        switch (e.prev = e.next) {
                        case 0:
                            return a = o.orderId,
                            t = o.debtId,
                            r = o.payChannel,
                            e.prev = 1,
                            e.next = 4,
                            s.Z.debtRepay({
                                orderId: a,
                                debtId: t,
                                payChannel: r
                            });
                        case 4:
                            return i = e.sent,
                            u = i.transId,
                            e.next = 8,
                            s.Z.pollingPayStatusV2({
                                transId: u
                            }, {
                                times: d.Z.constants.PAY_QUERY_LOOP_CONFIG.TIMES,
                                timeout: d.Z.constants.PAY_QUERY_LOOP_CONFIG.TIMEOUT
                            }, c.A8.BUSINESS_LEVEL.isSuccess);
                        case 8:
                            if (l = e.sent,
                            !c.A8.BUSINESS_LEVEL.isFail(l)) {
                                e.next = 13;
                                break
                            }
                            return e.next = 12,
                            s.Z.debtRepayFail({
                                orderId: a,
                                debtId: t
                            });
                        case 12:
                            return e.abrupt("return", !1);
                        case 13:
                            return e.abrupt("return", !0);
                        case 16:
                            return e.prev = 16,
                            e.t0 = e["catch"](1),
                            e.abrupt("return", !1);
                        case 19:
                        case "end":
                            return e.stop()
                        }
                }
                ), e, null, [[1, 16]])
            }
            ))),
            F.apply(this, arguments)
        }
    },
    90563: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            getPayInfo: function() {
                return s
            },
            getPayStatus: function() {
                return d
            },
            getPaySuccessInfo: function() {
                return u
            },
            pollingPayStatusV2: function() {
                return c
            }
        });
        var n = a(7218)
          , t = a(49977);
        a(51907),
        a(85617),
        a(41539),
        a(32564),
        a(3843),
        a(83710);
        var r = 408;
        function i(e) {
            var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
              , a = arguments.length > 2 ? arguments[2] : void 0
              , n = o.times
              , t = void 0 === n ? 1 : n
              , i = o.timeout
              , s = void 0 === i ? 1e4 : i
              , d = 0
              , c = Date.now();
            function u(e, o) {
                return Date.now() - e > o
            }
            function l(o) {
                return new Promise((function(n, i) {
                    if (u(c, s))
                        return {
                            errno: r
                        };
                    e(o).then((function(e) {
                        return a(e) ? n(e) : u(c, s) ? n({
                            errno: r
                        }) : (d++,
                        n(d < t ? l(o) : e))
                    }
                    ))["catch"]((function(e) {
                        i(e)
                    }
                    ))
                }
                ))
            }
            return l
        }
        function s(e) {
            return (0,
            n.v_)(t.c6.PAY_GETPAYINFO, {
                param: e
            })
        }
        function d(e) {
            var o = e.transId;
            return (0,
            n.v_)(t.c6.GET_PAY_STATUS, {
                param: {
                    out_trade_id: o
                }
            })
        }
        function c(e, o, a) {
            var n = e.transId
              , t = o.times
              , r = o.timeout
              , s = i(d, {
                times: t,
                timeout: r
            }, a);
            return s({
                transId: n
            })
        }
        function u(e) {
            return (0,
            n.v_)(t.c6.GET_PAY_SUCCESS, {
                param: e
            })
        }
    },
    59632: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            getReferralInfoShopApi: function() {
                return r
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.XL.GET_REFERRAL_INFO_SHOP, {
                param: e
            })
        }
    },
    35161: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            addItem: function() {
                return s
            },
            itemDetail: function() {
                return i
            },
            shopIndex: function() {
                return r
            }
        });
        a(38862);
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.Ri.SHOP_INDEX, {
                param: e
            })["catch"]((function(e) {
                return e
            }
            ))
        }
        function i(e) {
            return (0,
            n.v_)(t.Ri.ITEM_DETAIL, {
                param: e
            })
        }
        function s(e) {
            var o = e.shopId
              , a = e.nodeList
              , r = e.revision
              , i = e.mduId
              , s = void 0 === i ? "" : i;
            return (0,
            n.v_)(t.Nu.CART_SETITEM, {
                param: {
                    shopId: o,
                    nodeList: JSON.stringify(a),
                    revision: r,
                    mduId: s
                }
            })
        }
    },
    33230: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            getRecActivity: function() {
                return i
            },
            getRewardList: function() {
                return s
            },
            getShortChain: function() {
                return d
            },
            updateUserInfo: function() {
                return r
            }
        });
        var n = a(7218)
          , t = a(49977);
        function r(e) {
            return (0,
            n.v_)(t.EA.UPDATE_USER_INFO, {
                param: e
            })
        }
        function i(e) {
            return (0,
            n.v_)(t.S3.ACTIVITY_RECOMMEND, {
                param: e
            })
        }
        function s(e) {
            return (0,
            n.v_)(t.S3.REWARD_LIST, {
                param: e
            })
        }
        function d(e) {
            return (0,
            n.v_)(t.S3.SHORT_CHAIN, {
                param: e
            })
        }
    },
    73113: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return f
            }
        });
        a(74916),
        a(15306);
        var n = a(33074)
          , t = a(81981)
          , r = function() {
            var e = this
              , o = e._self._c;
            return o("div", {
                ref: "rloading",
                staticClass: "top-loading-wrapper",
                class: {
                    "none-float": e.noneFloat,
                    "full-screen": e.fullScreen
                },
                style: {
                    background: e.background
                }
            }, [o("transition", {
                attrs: {
                    name: "fadeIn60"
                }
            }, [o("div", {
                directives: [{
                    name: "show",
                    rawName: "v-show",
                    value: e.show,
                    expression: "show"
                }],
                staticClass: "loading-content",
                class: [e.customClass, {
                    containter: !e.hideContainer
                }]
            }, [o("svg", {
                staticStyle: {
                    transform: "translate3d(0px, 0px, 0px)",
                    "vertical-align": "middle"
                },
                attrs: {
                    xmlns: "http://www.w3.org/2000/svg",
                    viewBox: "0 0 36 25",
                    width: e.size,
                    height: e.size,
                    preserveAspectRatio: "xMidYMid meet"
                }
            }, [o("defs", [o("clipPath", {
                attrs: {
                    id: "__lottie_element_2"
                }
            }, [o("rect", {
                attrs: {
                    width: "36",
                    height: "25",
                    x: "0",
                    y: "0"
                }
            })]), o("clipPath", {
                attrs: {
                    id: "__lottie_element_4"
                }
            }, [o("path", {
                attrs: {
                    d: "M0,0 L750,0 L750,1624 L0,1624z"
                }
            })])]), o("g", {
                attrs: {
                    "clip-path": "url(#__lottie_element_2)"
                }
            }, [o("g", {
                staticStyle: {
                    display: "block"
                },
                attrs: {
                    "clip-path": "url(#__lottie_element_4)",
                    transform: "matrix(0.75,0,0,0.75,-266.25,-603.5)",
                    opacity: "1"
                }
            }, [o("g", {
                staticClass: "clip-g1",
                staticStyle: {
                    display: "block"
                },
                attrs: {
                    opacity: "1"
                }
            }, [o("g", {
                attrs: {
                    opacity: "1",
                    transform: "matrix(1,0,0,1,-23.25,-308.92498779296875)"
                }
            }, [o("path", {
                attrs: {
                    fill: "rgb(255,122,69)",
                    "fill-opacity": "1",
                    d: " M8.5,-24.46099853515625 C8.5,-24.46099853515625 8.5,24.46099853515625 8.5,24.46099853515625 C8.5,29.152149200439453 4.691150188446045,32.96099853515625 0,32.96099853515625 C0,32.96099853515625 0,32.96099853515625 0,32.96099853515625 C-4.691150188446045,32.96099853515625 -8.5,29.152149200439453 -8.5,24.46099853515625 C-8.5,24.46099853515625 -8.5,-24.46099853515625 -8.5,-24.46099853515625 C-8.5,-29.152149200439453 -4.691150188446045,-32.96099853515625 0,-32.96099853515625 C0,-32.96099853515625 0,-32.96099853515625 0,-32.96099853515625 C4.691150188446045,-32.96099853515625 8.5,-29.152149200439453 8.5,-24.46099853515625z"
                }
            }), o("path", {
                attrs: {
                    "stroke-linecap": "butt",
                    "stroke-linejoin": "miter",
                    "fill-opacity": "0",
                    "stroke-miterlimit": "4",
                    stroke: "rgb(0,0,0)",
                    "stroke-opacity": "1",
                    "stroke-width": "0",
                    d: " M8.5,-24.46099853515625 C8.5,-24.46099853515625 8.5,24.46099853515625 8.5,24.46099853515625 C8.5,29.152149200439453 4.691150188446045,32.96099853515625 0,32.96099853515625 C0,32.96099853515625 0,32.96099853515625 0,32.96099853515625 C-4.691150188446045,32.96099853515625 -8.5,29.152149200439453 -8.5,24.46099853515625 C-8.5,24.46099853515625 -8.5,-24.46099853515625 -8.5,-24.46099853515625 C-8.5,-29.152149200439453 -4.691150188446045,-32.96099853515625 0,-32.96099853515625 C0,-32.96099853515625 0,-32.96099853515625 0,-32.96099853515625 C4.691150188446045,-32.96099853515625 8.5,-29.152149200439453 8.5,-24.46099853515625z"
                }
            })])]), o("g", {
                staticClass: "clip-g3",
                staticStyle: {
                    display: "block"
                },
                attrs: {
                    opacity: "1"
                }
            }, [o("g", {
                attrs: {
                    opacity: "1",
                    transform: "matrix(1,0,0,1,-23.457000732421875,-309.03900146484375)"
                }
            }, [o("path", {
                attrs: {
                    fill: "rgb(81,191,140)",
                    "fill-opacity": "1",
                    d: " M8.5,-24.46099853515625 C8.5,-24.46099853515625 8.5,24.46099853515625 8.5,24.46099853515625 C8.5,29.152149200439453 4.691150188446045,32.96099853515625 0,32.96099853515625 C0,32.96099853515625 0,32.96099853515625 0,32.96099853515625 C-4.691150188446045,32.96099853515625 -8.5,29.152149200439453 -8.5,24.46099853515625 C-8.5,24.46099853515625 -8.5,-24.46099853515625 -8.5,-24.46099853515625 C-8.5,-29.152149200439453 -4.691150188446045,-32.96099853515625 0,-32.96099853515625 C0,-32.96099853515625 0,-32.96099853515625 0,-32.96099853515625 C4.691150188446045,-32.96099853515625 8.5,-29.152149200439453 8.5,-24.46099853515625z"
                }
            }), o("path", {
                attrs: {
                    "stroke-linecap": "butt",
                    "stroke-linejoin": "miter",
                    "fill-opacity": "0",
                    "stroke-miterlimit": "4",
                    stroke: "rgb(0,0,0)",
                    "stroke-opacity": "1",
                    "stroke-width": "0",
                    d: " M8.5,-24.46099853515625 C8.5,-24.46099853515625 8.5,24.46099853515625 8.5,24.46099853515625 C8.5,29.152149200439453 4.691150188446045,32.96099853515625 0,32.96099853515625 C0,32.96099853515625 0,32.96099853515625 0,32.96099853515625 C-4.691150188446045,32.96099853515625 -8.5,29.152149200439453 -8.5,24.46099853515625 C-8.5,24.46099853515625 -8.5,-24.46099853515625 -8.5,-24.46099853515625 C-8.5,-29.152149200439453 -4.691150188446045,-32.96099853515625 0,-32.96099853515625 C0,-32.96099853515625 0,-32.96099853515625 0,-32.96099853515625 C4.691150188446045,-32.96099853515625 8.5,-29.152149200439453 8.5,-24.46099853515625z"
                }
            })])])])])])])])], 1)
        }
          , i = []
          , s = (a(9653),
        {
            name: "Loading",
            props: {
                size: {
                    type: Number,
                    default: 24
                },
                hideContainer: {
                    type: Boolean,
                    default: !1
                },
                customClass: {
                    type: String,
                    default: ""
                },
                fullScreen: Boolean,
                noneFloat: Boolean,
                background: String
            },
            data: function() {
                return {
                    show: !1
                }
            },
            mounted: function() {
                this.show = !0
            },
            methods: {}
        })
          , d = s
          , c = a(1001)
          , u = (0,
        c.Z)(d, r, i, !1, null, "ec0e9676", null)
          , l = u.exports
          , p = n["default"].extend(l)
          , _ = document.body
          , m = {
            fullScreen: !0
        };
        function f() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , o = e.el
              , a = void 0 === o ? _ : o
              , n = e.props
              , r = void 0 === n ? m : n;
            v(a, r);
            var i = new p({
                propsData: r,
                i18n: t.Z
            }).$mount();
            a.appendChild(i.$el);
            var s = {
                close: function() {
                    var e, o = null === i || void 0 === i || null === (e = i.$el) || void 0 === e ? void 0 : e.parentNode;
                    return null === o || void 0 === o || o.removeChild(i.$el),
                    g(o, "r-loading-parent-overflow"),
                    g(o, "r-loading-parent-relative"),
                    s
                }
            };
            return s
        }
        function v(e, o) {
            var a = window.getComputedStyle(e)
              , n = a.position;
            o.fullScreen || n && "static" !== n || (e.className += " r-loading-parent-relative"),
            o.fullScreen && (e.className += " r-loading-parent-overflow")
        }
        function g(e, o) {
            if (e) {
                var a = e.className;
                a && (e.className = a.replace(o, ""))
            }
        }
    },
    10680: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return l
            }
        });
        var n = {};
        a.r(n),
        a.d(n, {
            serviceEmail: function() {
                return r
            },
            serviceNumber: function() {
                return t
            }
        });
        a(21249),
        a(47941);
        var t = {
            MX: "8000673469",
            BR: "03003130099",
            JP: "0120132355",
            CR: "50641063372",
            CO: "6015801398",
            DO: "(+) 18 29956 8643",
            CL: "(+56)227120527"
        }
          , r = {
            MX: "soporte.food@mx.didiglobal.com",
            BR: "",
            JP: "customer@didifood.co.jp",
            CR: "",
            CO: "didifood.co@didiglocal.com",
            DO: "",
            CL: ""
        }
          , i = a(26196)
          , s = a(83709)
          , d = a(89108)
          , c = a(75770);
        function u() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , o = "MX"
              , a = {};
            return Object.keys(e).map((function(n) {
                a[n] = function(a) {
                    return e[n][a] || e[n][o]
                }
            }
            )),
            a
        }
        var l = {
            service: u(n),
            brand: u(i),
            customerService: u(s),
            login: u(d),
            sealPic: u(c)
        }
    },
    26196: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            brandText: function() {
                return t
            }
        });
        var n = {
            brand_txt_1: {
                "zh-CN": "滴滴",
                "en-US": "DiDi",
                "es-MX": "DiDi",
                "pt-BR": "DiDi",
                "ja-JP": "DiDi",
                "es-419": "DiDi"
            },
            brand_txt_2: {
                "zh-CN": "DiDi Food",
                "en-US": "DiDi Food",
                "es-MX": "DiDi Food",
                "pt-BR": "DiDi Food",
                "ja-JP": "DiDi Food",
                "es-419": "DiDi Food"
            },
            brand_txt_3: {
                "zh-CN": "滴滴外卖",
                "en-US": "DiDi Food",
                "es-MX": "DiDi Food",
                "pt-BR": "DiDi Food",
                "ja-JP": "DiDi Food",
                "es-419": "DiDi Food"
            },
            brand_txt_4: {
                "zh-CN": "滴滴App",
                "en-US": "DiDi App",
                "es-MX": "DiDi App",
                "pt-BR": "DiDi App",
                "ja-JP": "DiDi App",
                "es-419": "DiDi App"
            }
        }
          , t = {
            JP: n,
            MX: n,
            CR: n,
            BR: {
                brand_txt_1: {
                    "zh-CN": "99",
                    "en-US": "99",
                    "es-MX": "99",
                    "pt-BR": "99",
                    "ja-JP": "99",
                    "es-419": "99"
                },
                brand_txt_2: {
                    "zh-CN": "99 外卖",
                    "en-US": "99 Food",
                    "es-MX": "99 Food",
                    "pt-BR": "99 Food",
                    "ja-JP": "99 Food",
                    "es-419": "99 Food"
                },
                brand_txt_3: {
                    "zh-CN": "99 外卖",
                    "en-US": "99 Food",
                    "es-MX": "99 Food",
                    "pt-BR": "99 Food",
                    "ja-JP": "99 Food",
                    "es-419": "99 Food"
                },
                brand_txt_4: {
                    "zh-CN": "99 App",
                    "en-US": "99 App",
                    "es-MX": "99 App",
                    "pt-BR": "99 App",
                    "ja-JP": "99 App",
                    "es-419": "99 App"
                }
            }
        };
        o["default"] = t
    },
    83709: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            email: function() {
                return t
            },
            phone: function() {
                return n
            }
        });
        var n = {
            MX: "8000673469",
            BR: "03003130099",
            JP: "0120132355",
            CR: "50641063372",
            CO: "6015801398",
            DO: "(+) 18 29956 8643",
            CL: "(+56)227120527"
        }
          , t = {
            MX: "soporte.food@mx.didiglobal.com",
            BR: "",
            JP: "customer@didifood.co.jp",
            CR: "",
            CO: "didifood.co@didiglocal.com",
            DO: "",
            CL: ""
        };
        o["default"] = {
            phone: n,
            email: t
        }
    },
    89108: function(e, o, a) {
        "use strict";
        a.r(o),
        a.d(o, {
            appIdPC: function() {
                return s
            },
            canonicalCountryCode: function() {
                return i
            },
            cityId: function() {
                return r
            },
            countryCallingCode: function() {
                return t
            },
            countryId: function() {
                return n
            },
            lawUrlH5: function() {
                return d
            }
        });
        var n = {
            JP: 392,
            MX: 484,
            CO: 170,
            CR: 188
        }
          , t = {
            JP: "+81",
            MX: "+52",
            CO: "+57",
            CR: "+506",
            BR: "+55"
        }
          , r = {
            JP: 0,
            MX: 0,
            CO: 0,
            CR: 0
        }
          , i = {
            JP: "JP",
            MX: "MX",
            CO: "CO",
            CR: "CR"
        }
          , s = {
            JP: 120838,
            MX: 120838,
            CR: 200039
        }
          , d = {
            JP: "https://img0.didiglobal.com/static/dpubimg/16aebd1620a29cccdf3914691d87c1bb/index.html?lang=ja-JP&location_country=JP",
            MX: "https://img0.didiglobal.com/static/dpubimg/16aebd1620a29cccdf3914691d87c1bb/index.html?lang=es-MX&location_country=MX",
            CR: "https://img0.didiglobal.com/static/dpubimg/16aebd1620a29cccdf3914691d87c1bb/index.html?lang=es-419&location_country=CR"
        }
    },
    47721: function(e, o, a) {
        "use strict";
        a.d(o, {
            M: function() {
                return t
            }
        });
        var n = a(81981)
          , t = {
            feed: {
                title: n.Z.t("FoodC_Website_DiDi_FoodDiDi_wtqn")
            },
            store: {
                title: n.Z.t("FoodC_Website_From_shop_Jatv")
            },
            search: {
                title: n.Z.t("FoodC_Website_DiDi_FoodDiDi_Search_AAAA")
            }
        }
    },
    75770: function(e, o, a) {
        "use strict";
        a.r(o);
        var n = {
            MX: "https://img0.didiglobal.com/static/gstar/img/iM0o8YyyRN1617701623019.png",
            BR: "https://img0.didiglobal.com/static/gstar/img/mr59SG8ha71617701673189.png",
            JP: "https://img0.didiglobal.com/static/gstar/img/lopPkRe69s1617701659761.png",
            CR: "https://img0.didiglobal.com/static/gstar/img/iM0o8YyyRN1617701623019.png",
            CO: "https://img0.didiglobal.com/static/gstar/img/iM0o8YyyRN1617701623019.png",
            DO: "https://img0.didiglobal.com/static/gstar/img/iM0o8YyyRN1617701623019.png"
        };
        o["default"] = n
    },
    24635: function(e, o, a) {
        "use strict";
        a(89554),
        a(41539),
        a(54747);
        var n = a(69426)
          , t = a(71334)
          , r = a(46104)
          , i = a(76995)
          , s = a(85444)
          , d = a(10680)
          , c = a(25079)
          , u = a.n(c)
          , l = a(17705)
          , p = a(99018)
          , _ = u().getLanguageLong
          , m = "es-419" === _() ? "es-MX" : _()
          , f = t.Z.isSim() ? t.Z.getSimCApi() : "https://c.didi-food.com"
          , v = t.Z.isSim() ? t.Z.getSimActApi() : "https://c.didi-food.com"
          , g = t.Z.isSim() ? t.Z.getSimCashierApi() : "https://cashier.didiglobal.com"
          , h = t.Z.isSim() ? t.Z.getSimPayApi() : "https://pay.didiglobal.com"
          , C = t.Z.isSim() ? t.Z.getSimAdsApi() : "https://ads.didiglobal.com"
          , y = "https://didi-food.onelink.me/ssCr/11b12b9b"
          , b = "https://didi-food.onelink.me/ssCr/4e13c018"
          , A = "https://play.google.com/store/apps/details?id=com.xiaojukeji.didi.global.customer"
          , F = [{
            type: "ios",
            logo: i,
            name: "iPhone",
            url: y
        }, {
            type: "android",
            logo: r,
            name: "Android",
            url: b,
            webUrl: A
        }]
          , I = {};
        F.forEach((function(e) {
            I[e.type] = e
        }
        )),
        o["Z"] = {
            env: n.Z,
            omega: {
                uploadHost: "omgup.didiglobal.com",
                appKey: (n.Z.isDiDi,
                "omegaae9a33b71c"),
                browserRouterEnable: !0,
                autoPosition: !1,
                jsErrorFilters: [{
                    message: /^Script error\.$/
                }],
                autoError: n.Z.isPre || n.Z.isPro,
                jankMonitor: {
                    type: "onevent",
                    jankFPSCount: 24
                },
                crashMonitor: {
                    type: "onevent",
                    crashTime: 15e3
                },
                autoWhiteScreenMonitor: {
                    container: "#app",
                    durationSeconds: 2e4,
                    childrenDepth: 2
                },
                autoResourceError: {
                    staticResourceType: ["IMG", "SCRIPT", "LINK"],
                    staticResourceFilterKeys: ["localhost"]
                }
            },
            cApiBase: f,
            actApiBase: v,
            cashierApiBase: g,
            payApiBase: h,
            adsApiBase: C,
            passport: {
                h5LoginUrl: "//static.didiglobal.com/h5-login-global/2.5.3/login.global.min.js",
                passportUrl: "https://page.didiglobal.com/public-biz/pc-login/3.0.8/index.html",
                setCookieUrl: "".concat(f, "/login/callback"),
                appId: (0,
                s.oO)() ? 200011 : d.Z.login.appIdPC(l.r),
                source: 70001,
                role: 1,
                lang: m,
                law_url: d.Z.login.lawUrlH5(l.r),
                country_id: d.Z.login.countryId(l.r),
                country_calling_code: d.Z.login.countryCallingCode(l.r),
                city_id: 0,
                canonical_country_code: d.Z.login.canonicalCountryCode(l.r),
                theme: n.Z.is99 ? "yellow" : void 0,
                extra_info: (0,
                s.oO)() ? {
                    channel: (0,
                    p.fg)()
                } : ""
            },
            constants: {
                NOT_LOGIN: 990003,
                NETWORK_ERROR: -1,
                PAY_QUERY_LOOP_CONFIG: {
                    TIMES: 100,
                    TIMEOUT: 3e4
                }
            },
            appMap: I,
            appList: F
        }
    },
    9687: function(e, o, a) {
        "use strict";
        var n, t = a(69426), r = a(10680), i = a(25079), s = a.n(i), d = a(71334), c = a(17705), u = a(85444), l = a(99018), p = s().getLanguageLong, _ = "es-419" === p() ? "es-MX" : p(), m = {
            pre: {
                cApi: "https://pre-c.didi-food.com",
                actApi: "https://pre-act-api.didi-food.com",
                cashierApi: "https://cashier-pre.didiglobal.com",
                payApi: "https://pay-pre.didiglobal.com",
                adsApi: "https://ads.didiglobal.com",
                h5LoginUrl: "//static.didiglobal.com/h5-login-global/2.5.3/login.global.min.js",
                passportUrl: "https://page.didiglobal.com/public-biz/pc-login/3.0.8/index.html"
            },
            sim: {
                cApi: d.Z.getSimCApi(),
                actApi: d.Z.getSimActApi(),
                cashierApi: d.Z.getSimCashierApi(),
                payApi: d.Z.getSimPayApi(),
                adsApi: d.Z.getSimAdsApi(),
                h5LoginUrl: "//static.didiglobal.com/h5-login-global/2.5.3/login.global.min.js",
                passportUrl: "https://page.didiglobal.com/public-biz/pc-login/3.0.8/index.html"
            },
            dev: {
                cApi: "/DEV_PROXY_C_API",
                actApi: "/DEV_PROXY_ACT_API",
                cashierApi: "/DEV_PROXY_CASHIER_API",
                payApi: d.Z.getSimPayApi(),
                adsApi: "/DEV_PROXY_ADS_API",
                h5LoginUrl: "//static.didiglobal.com/h5-login-global/2.5.3/login.global.min.js",
                passportUrl: "https://page.didiglobal.com/public-biz/pc-login/3.0.8/index.html"
            }
        };
        n = t.Z.isSIM ? m.sim : t.Z.isPre ? m.pre : m.dev;
        var f = n.cApi
          , v = {
            omega: {
                uploadHost: "omgup.didiglobal.com",
                appKey: "devOmegaKey",
                browserRouterEnable: !0,
                autoPosition: !1
            },
            cApiBase: f,
            actApiBase: n.actApi,
            cashierApiBase: n.cashierApi,
            adsApiBase: n.adsApi,
            passport: {
                h5LoginUrl: n.h5LoginUrl,
                passportUrl: n.passportUrl,
                setCookieUrl: "".concat(f, "/login/callback"),
                appId: (0,
                u.oO)() ? 200011 : r.Z.login.appIdPC(c.r),
                source: 70001,
                role: 1,
                lang: _,
                law_url: r.Z.login.lawUrlH5(c.r),
                country_id: r.Z.login.countryId(c.r),
                country_calling_code: r.Z.login.countryCallingCode(c.r),
                city_id: 0,
                canonical_country_code: r.Z.login.canonicalCountryCode(c.r),
                theme: t.Z.is99 ? "yellow" : void 0,
                extra_info: (0,
                u.oO)() ? {
                    channel: (0,
                    l.fg)()
                } : ""
            }
        };
        o["Z"] = v
    },
    69426: function(e, o, a) {
        "use strict";
        a(82772);
        o["Z"] = {
            isDev: "true" === {
                NODE_ENV: "production",
                BASE_URL: "https://img0.didiglobal.com/static/soda_static/c/webapp/"
            }.STORYBOOK,
            isTest: !1,
            isPre: -1 !== location.host.indexOf("pre") || !1,
            isPro: !0,
            isDiDi: -1 !== location.host.indexOf("didi-food"),
            is99: -1 !== location.host.indexOf("99app") || "pt-BR" === location.pathname.split("/")[1]
        }
    },
    4224: function(e, o, a) {
        "use strict";
        var n = a(24635)
          , t = a(69426)
          , r = {};
        r = t.Z.isDev ? a(9687).Z : t.Z.isTest ? a(43067).Z : t.Z.isPre ? a(93843).Z : (t.Z.isPro,
        a(79599).Z),
        o["Z"] = Object.assign(n.Z, r)
    },
    79599: function(e, o) {
        "use strict";
        var a = {};
        o["Z"] = a
    },
    93843: function(e, o, a) {
        "use strict";
        var n = a(69426)
          , t = a(85444)
          , r = a(10680)
          , i = a(25079)
          , s = a.n(i)
          , d = a(17705)
          , c = a(99018)
          , u = s().getLanguageLong
          , l = "https://pre-c.didi-food.com"
          , p = "https://pre-act-api.didi-food.com"
          , _ = "https://cashier-pre.didiglobal.com"
          , m = "https://pay-pre.didiglobal.com"
          , f = "https://ads.didiglobal.com"
          , v = "es-419" === u() ? "es-MX" : u()
          , g = {
            cApiBase: l,
            actApiBase: p,
            cashierApiBase: _,
            payApiBase: m,
            adsApiBase: f,
            passport: {
                h5LoginUrl: "//static.didiglobal.com/h5-login-global/2.5.3/login.global.min.js",
                passportUrl: "https://page.didiglobal.com/public-biz/pc-login/3.0.8/index.html",
                setCookieUrl: "".concat(l, "/login/callback"),
                appId: (0,
                t.oO)() ? 200011 : r.Z.login.appIdPC(d.r),
                source: 70001,
                role: 1,
                lang: v,
                law_url: r.Z.login.lawUrlH5(d.r),
                country_id: r.Z.login.countryId(d.r),
                country_calling_code: r.Z.login.countryCallingCode(d.r),
                city_id: 0,
                canonical_country_code: r.Z.login.canonicalCountryCode(d.r),
                theme: n.Z.is99 ? "yellow" : void 0,
                extra_info: (0,
                t.oO)() ? {
                    channel: (0,
                    c.fg)()
                } : ""
            }
        };
        o["Z"] = g
    },
    43067: function(e, o, a) {
        "use strict";
        var n = a(69426)
          , t = a(10680)
          , r = a(25079)
          , i = a.n(r)
          , s = a(17705)
          , d = a(85444)
          , c = a(99018)
          , u = i().getLanguageLong
          , l = "es-419" === u() ? "es-MX" : u()
          , p = "https://c.didi-food.com"
          , _ = {
            cApiBase: p,
            actApiBase: "https://act-api..didi-food.com",
            adsApiBase: "https://ads.didiglobal.com",
            passport: {
                h5LoginUrl: "//passport-test.didichuxing.com/static/trinity-login/2.0.7/login.test.js",
                passportUrl: "https://page.didiglobal.com/public-biz/pc-login/3.0.8/index.html",
                setCookieUrl: "".concat(p, "/login/callback"),
                appId: (0,
                d.oO)() ? 200011 : t.Z.login.appIdPC(s.r),
                source: 70001,
                role: 1,
                lang: l,
                law_url: t.Z.login.lawUrlH5(s.r),
                country_id: t.Z.login.countryId(s.r),
                country_calling_code: t.Z.login.countryCallingCode(s.r),
                city_id: 0,
                canonical_country_code: t.Z.login.canonicalCountryCode(s.r),
                theme: n.Z.is99 ? "yellow" : void 0,
                extra_info: (0,
                d.oO)() ? {
                    channel: (0,
                    c.fg)()
                } : ""
            }
        };
        o["Z"] = _
    },
    83383: function(e, o, a) {
        "use strict";
        a.d(o, {
            z: function() {
                return s
            }
        });
        var n = a(45226)
          , t = a(27594)
          , r = a(54503)
          , i = (a(92222),
        a(26979))
          , s = {
            LV1_INFO: 1
        }
          , d = function() {
            function e() {
                var o = this;
                (0,
                n.Z)(this, e),
                (0,
                r.Z)(this, "strategyDataObj", (0,
                r.Z)({}, s.LV1_INFO, {
                    get: function() {
                        return o._getLv1Info()
                    },
                    set: function(e) {
                        return o._setLv1Info(e)
                    }
                })),
                this.state = {
                    lv1_location: "",
                    lv1_recid: ""
                }
            }
            return (0,
            t.Z)(e, [{
                key: "getStrategyData",
                value: function(e) {
                    var o;
                    return null === (o = this.strategyDataObj[e]) || void 0 === o ? void 0 : o.get()
                }
            }, {
                key: "setStrategyData",
                value: function(e, o) {
                    var a;
                    return null === (a = this.strategyDataObj[e]) || void 0 === a ? void 0 : a.set(o)
                }
            }, {
                key: "getEventStrategyTag",
                value: function(e) {
                    return i.Z[e] || ""
                }
            }, {
                key: "getLv1Location",
                value: function(e) {
                    var o = e.l_page
                      , a = e.l_componentId
                      , n = e.l_pagenum
                      , t = e.l_row
                      , r = e.l_col
                      , i = e.l_position
                      , s = e.l_index;
                    return "".concat(o, "_").concat(a, "_default_default_default_").concat(n, "_").concat(t, "_").concat(r, "_").concat(i, "_").concat(s)
                }
            }, {
                key: "_getLv1Info",
                value: function() {
                    var e = this.state
                      , o = e.lv1_location
                      , a = e.lv1_recid;
                    return {
                        lv1_location: o,
                        lv1_recid: a
                    }
                }
            }, {
                key: "_setLv1Info",
                value: function() {
                    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
                      , o = e.lv1_location
                      , a = void 0 === o ? "" : o
                      , n = e.lv1_recid
                      , t = void 0 === n ? "" : n;
                    this.state.lv1_location = a,
                    this.state.lv1_recid = t
                }
            }]),
            e
        }()
          , c = new d;
        o["Z"] = c
    },
    51980: function(e, o, a) {
        "use strict";
        a.d(o, {
            D: function() {
                return _
            },
            p: function() {
                return p
            }
        });
        a(47941),
        a(89554),
        a(41539),
        a(54747);
        var n, t = a(54503), r = a(49977), i = r.LR.FEED_INDEX_V2, s = r.LR.FEED_SEARCH, d = r.LR.FEED_RECOMMEND, c = r.Ri.SHOP_INDEX, u = r.TK.FEED_EFO_MORE, l = (n = {},
        (0,
        t.Z)(n, i, ["sailing_c_x_homepage_common_sw", "sailing_c_x_homepage_realexposure_sw", "sailing_c_x_homepage_shop_ck", "sailing_c_x_homepage_banner_sw", "sailing_c_x_homepage_banner_ck", "sailing_c_x_homepage_category_sw", "sailing_c_x_homepage_category_ck", "sailing_c_x_homepage_filter_sw", "sailing_c_x_homepage_filterconfirm_ck", "sailing_c_x_homepage_filter_none_sw", "sailing_c_x_homepage_filtersort_ck", "sailing_c_x_homepage_sorttype_ck", "sailing_c_x_search_textbox_ck", "sailing_c_x_search_panel_sw", "sailing_c_x_homepage_address_ck", "sailing_c_x_homepage_top_common_sw", "sailing_c_x_homepage_top_more_ck"]),
        (0,
        t.Z)(n, s, ["sailing_c_x_searchresult_common_sw", "sailing_c_x_searchresult_realexposure_sw", "sailing_c_x_searchresult_shop_ck"]),
        (0,
        t.Z)(n, d, ["sailing_c_x_search_hotword_ck"]),
        (0,
        t.Z)(n, c, ["sailing_c_x_shop_common_sw", "sailing_c_x_realexposure_sw", "sailing_c_x_shop_item_ck", "sailing_c_x_shop_item_add_ck", "sailing_c_x_specselection_common_sw", "sailing_c_x_specselection_item2cart_ck"]),
        (0,
        t.Z)(n, u, ["sailing_c_x_top_item_realexposure_sw", "sailing_c_x_top_item_ck", "sailing_c_x_top_buy_ck"]),
        n), p = {}, _ = {}, m = Object.keys(l);
        m.forEach((function(e) {
            l[e].forEach((function(o) {
                _[o] = e
            }
            ))
        }
        ))
    },
    11778: function(e, o, a) {
        "use strict";
        a.d(o, {
            I: function() {
                return t
            }
        });
        var n = a(51980)
          , t = function(e) {
            var o = n.D[e] || "";
            return n.p[o] || ""
        }
    },
    26979: function(e, o, a) {
        "use strict";
        a.d(o, {
            C: function() {
                return t
            }
        });
        var n = a(54503)
          , t = (a(47941),
        a(89554),
        a(41539),
        a(54747),
        {
            LV1_TAG: 1
        })
          , r = (0,
        n.Z)({}, t.LV1_TAG, ["sailing_c_x_shop_common_sw", "sailing_c_x_shop_item2cart_ck", "sailing_c_x_specselection_item2cart_ck"])
          , i = {}
          , s = Object.keys(r);
        s.forEach((function(e) {
            r[e].forEach((function(o) {
                i[o] = e
            }
            ))
        }
        )),
        o["Z"] = i
    },
    34354: function(e, o, a) {
        "use strict";
        a.d(o, {
            BK: function() {
                return t
            },
            L1: function() {
                return n
            },
            Xn: function() {
                return r
            },
            z1: function() {
                return i
            }
        });
        var n = {
            APP_VERSION: "0.0.1"
        }
          , t = {
            TERMINAL_ID_PC: 300308,
            TERMINAL_ID_H5: 300318
        }
          , r = {
            managecard: "managecard",
            payment: "paymentfood",
            paymentmethods: "paymentmethodsfood"
        }
          , i = {
            failed: "failed",
            success: "success",
            pending: "pending",
            timeout: "timeout"
        }
    },
    25651: function(e, o, a) {
        "use strict";
        a.d(o, {
            Up: function() {
                return c
            },
            ct: function() {
                return u
            },
            is: function() {
                return s
            },
            vL: function() {
                return i
            },
            vS: function() {
                return d
            }
        });
        a(83710);
        var n = a(63047)
          , t = a(75923)
          , r = a(89898)
          , i = {
            REMINDER_INFO: 1,
            ADDRESS: 2,
            DELIVERY_METHOD: 3,
            PAY_CHANNEL: 4,
            ITEMS_INFO: 5,
            PRICE_INFO: 6,
            TIP_FEE: 7,
            REMARK: 8,
            SHOP_COUPON: 9,
            PLAT_COUPON: 10,
            FOLLOWING_INFO: 11,
            ALL_PRICE_INFO: 12,
            ABNORMAL_ITEM_OPT: 13,
            DISHE_SUBTOTAL: 14
        }
          , s = {
            DELIVERY: 1,
            PAYMENT: 2,
            EDIT_DISHES: 3,
            DEL_DISHES: 4,
            MODIFY_TIP: 5,
            MODIFY_COMMENTS: 6,
            MODIFY_BUSINESS_COUPON: 7,
            MODIFY_PLATFORM_COUPON: 8,
            SELECT_COUPON_BOX: 9,
            DEFECT_INFO: 10
        }
          , d = {
            SAVE_MONEY_INFO_ID: 501,
            PAY_DEDUCTION_ID: 506
        }
          , c = function() {
            try {
                var e = (0,
                t.I)()
                  , o = e.dataType
                  , a = (0,
                r.$o)("uid") || ""
                  , i = (new Date).getTime();
                return (0,
                n.Ll)(a + o + i)
            } catch (s) {}
        }
          , u = {
            ADDRESS_INFO: 2,
            DELIVERY_INFO: 3,
            ETA_INFO: 18,
            PAY_INFO: 4,
            DISHES_INFO: 5
        }
    },
    46371: function(e, o, a) {
        "use strict";
        a.d(o, {
            D: function() {
                return t
            },
            u: function() {
                return n
            }
        });
        var n = {
            error: -1,
            going: 1,
            cancel: 2,
            complete: 3
        }
          , t = {
            FLASH_D_TAKEN: 1400,
            FLASH_D_ARRIVED_DESTINATION: 1500,
            FLASH_D_RETURN: 1600,
            FLASH_FINISH: 1800,
            FLASH_ABNORMAL: 1900
        }
    },
    25241: function(e, o, a) {
        "use strict";
        a.d(o, {
            A8: function() {
                return h
            },
            QF: function() {
                return g
            },
            cN: function() {
                return u
            },
            oe: function() {
                return p
            }
        });
        var n, t, r = a(54503), i = (a(89554),
        a(41539),
        a(54747),
        a(47941),
        a(9653),
        a(34354)), s = a(4224);
        function d(e, o) {
            var a = {};
            return Object.keys(e).forEach((function(n) {
                var t = e[n];
                t.forEach((function(e) {
                    a[e] = o(n)
                }
                ))
            }
            )),
            a
        }
        function c(e) {
            return Number(e)
        }
        var u = {
            PUP_RISK_UPDATE: 1,
            PUP_RISK_NO_UPDATE: 2,
            PUP_REFRESH: 3,
            PUP: 4,
            PUP_CLOSE: 5,
            LOGIN_ERR: 6,
            ETA_CONFIRM: 7,
            UNDER_AGE: 8,
            ORDER_REPEAT: 9,
            NO_CAPACITY: 10
        }
          , l = (n = {},
        (0,
        r.Z)(n, u.PUP_RISK_UPDATE, [100003, 100004, 100007, 100008]),
        (0,
        r.Z)(n, u.PUP_RISK_NO_UPDATE, [41051, 41053, 41054, 41055, 41056, 41057, 41058, 41059, 41060]),
        (0,
        r.Z)(n, u.PUP_REFRESH, [40012, 40113, 40115, 41e3, 41030, 41033, 41034, 41010, 41011, 41012, 41013, 41014, 41015, 41020, 41021, 41022, 41025, 41026, 41030, 41034, 41036, 41038, 41039, 41050, 41080, 41090, 41092, 41043, 41047, 44040, 44021, 44022, 44100, 45e3, 45050, 45051, 45300, 45303, 45307, 46251, 47200, 48201, 41091]),
        (0,
        r.Z)(n, u.PUP, [41033, 41040, 41045, 41067, 47101, 47101, 41026]),
        (0,
        r.Z)(n, u.PUP_CLOSE, [41031, 41049]),
        (0,
        r.Z)(n, u.LOGIN_ERR, [5e4, 50001, 50002, 50003, 50004, 50005]),
        (0,
        r.Z)(n, u.ETA_CONFIRM, [41035, 41042]),
        (0,
        r.Z)(n, u.UNDER_AGE, [41046]),
        (0,
        r.Z)(n, u.ORDER_REPEAT, [46900]),
        n)
          , p = d(l, c)
          , _ = {
            RETRY: 1,
            PUP_REFRESH: 2
        }
          , m = (t = {},
        (0,
        r.Z)(t, _.RETRY, [-1, 82019]),
        (0,
        r.Z)(t, _.PUP_REFRESH, [9e5, 900001, 900002, 900003, 900004, 900005, 900006, 900007, 900008, 900008, 900009, 900010, 900011, 900012, 900013, 900014]),
        t)
          , f = (d(m, c),
        i.L1.APP_VERSION,
        {
            NOT_PAY: 1,
            IN_PAY: 2,
            PAID: 3
        })
          , v = {
            SUCCESS: 0,
            PARAMS_MISS: "81002"
        }
          , g = {
            CHANNEL_PAYPAY: 182,
            CHANNEL_WALLET: 190,
            CHANNEL_CASH: 153,
            CHANNEL_CREDIT_CARD: 150,
            CHANNEL_POS: 154
        }
          , h = {
            REQUEST_LEVEL: {
                isNetworkError: function(e) {
                    return e.errno === s.Z.constants.NETWORK_ERROR
                },
                isParamsMissing: function(e) {
                    return e.errno === v.PARAMS_MISS
                }
            },
            BUSINESS_LEVEL: {
                isParamsError: function(e) {
                    return e.pay_status === f.NOT_PAY && void 0 === e.pay_status_detail
                },
                isSuccess: function(e) {
                    return e.pay_status === f.PAID
                },
                isTimeout: function(e) {
                    return e.pay_status === f.IN_PAY
                },
                isFail: function(e) {
                    return !this.isSuccess(e) && !this.isTimeout(e)
                }
            }
        }
    },
    72109: function(e, o, a) {
        "use strict";
        a.d(o, {
            P: function() {
                return c
            }
        });
        var n = a(86080)
          , t = (a(83710),
        a(66173))
          , r = a.n(t)
          , i = a(75923)
          , s = a(38912)
          , d = a(89898)
          , c = (a(75109),
        function() {
            var e, o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, a = "https://help.didiglobal.com/passenger-index-new.html", t = (0,
            i.I)(), c = t.lat, u = t.lng, l = t.lang, p = t.locale, _ = t.appVersion, m = t.cityId, f = t.countyId, v = t.countyGroupId, g = (0,
            n.Z)({
                token: (0,
                d.$o)("ticket"),
                lat: c,
                lng: u,
                lang: l,
                locale: p,
                appversion: _,
                cityId: m,
                countyId: f,
                countyGroupId: v,
                countryCode: (null === s.Z || void 0 === s.Z || null === (e = s.Z.state) || void 0 === e ? void 0 : e.country) || "JP",
                utc_offset: (new Date).getTimezoneOffset(),
                soda_type: "c",
                app_platform: 3,
                source: "soda_global_c_home"
            }, o);
            return "".concat(a, "?").concat(r().stringify(g))
        }
        )
    },
    4252: function(e, o, a) {
        "use strict";
        a.d(o, {
            L0: function() {
                return i
            },
            d7: function() {
                return r
            },
            pJ: function() {
                return s
            },
            sE: function() {
                return n
            },
            zh: function() {
                return t
            }
        });
        var n = {
            1: "1",
            2: "2",
            3: "3",
            4: "4",
            5: "5"
        }
          , t = 2
          , r = 19
          , i = 10
          , s = "101"
    },
    34334: function(e, o, a) {
        "use strict";
        a.d(o, {
            P: function() {
                return t
            },
            u: function() {
                return n
            }
        });
        var n = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAVcAAADgBAMAAABFpzhSAAAAG1BMVEXu7vDe3t7h4eHo6Onj4+Tf3+Dq6uvs7O7l5ebSMt3OAAAC+UlEQVR42u3ZTXPSUBTG8UeoCdsDhHYJjLUuiYytS9KXGZdNnZYuU2pbl6EvTpcwterH9uTGgYt1qZNT5/ltMpds/hNuLjcBRERERERERERERERERERERERERERERERERERmTY4XpLQBs3qyYD9WGFtiLGMVY5v7vr2hgkmiRvA1RMEkUTPGqn8fW2csY03Hpn9cuiKYVMR24VuzG9vTtHX4avpJEyYlmtaC78zu/iDWtDZ8c5dv0lRUhqUwdRPDpJqo7u+/tiOYVBfVWpmyagCTwlRUtjqOctgUizpZDC/E7v0F1MT/3utpOYeNqkuhnaMQJm6UwaqkrN0BECTWHxlr4kT7P/ZTEcMLVyHsyaqm1bWgcC2rtmBYmIivbfnCAg3xzWDbRJZew7rJM2oFPqdSiL7hOQi+9o9fPdi+t4iIiOjvG6oM6q6DcKhyqMkIwG5fvcFTjRGqISr6DmDeRCCqOQDQ6wDY3Fd7eKpWWexRP5UoA+INje3roJkDyRhAHwVTsTPgXjpAkGlshvCTjHWQm43FRVTEuVggbkPZja3LbBnbkGw1NszLw1V5uKw4Fr1D3J38ig3TEd51l7GP5YPYRORUq29TOa04Nl7HtOViVXKI+eEi9ro9fN+boRE9DJMtBOnDedKvNvas5cXO1/3YZADcdzDVwOAItTE0uNrYqR8bu9hynf0QbEAd48CdyWJNx9xibF/V16Hi3DW/mD1CTQ1Ng8SfBo1Dd/6qBfVytOuaLd1gXS92zcVOtztu0H3lmitfujR2uXR5sf6VrVm4snUZLGPXJPdiV+bsy9lB9XP2IsIyNm7Diw1c5SY28+LUoPLVQPcuJ4vY8K2M/VgcZECjhTMNDHWd3dL+tPItYhGrA/cXgh97194+743QaG6fz8cIjvUXbLPSzfcMLna5+fZiMRf5COBd+cL+Vg9rVcXqg8x2DlXfQbgY3BTFlyjdXKHwRU+Vh5BvQomIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIj+cz8BkZyp5LjJGIEAAAAASUVORK5CYII="
          , t = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAr4AAADgBAMAAAAXsnjoAAAAFVBMVEXu7vDe3t7i4uLn5+jp6ers7O3k5OStiLTtAAADvklEQVR42uzbQW/aMBiA4Q+ScN7nQM6EbjuTwXYGRHcOtL2TTuv//wlzHGA4Qww1RhPT+6hVJSe9vEqNnaQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAf2iQ6zlTQRCV0veWlL6n6Htn6Ouh752hr4e+d4a+HvreGXUmbfO1tRAE6Ts+v637IAjSdydtBX3pew/o66PvfaGvj773hb4++t4X9he3pedDVk12dJWf75vTN+Dz41Rakv20jK4KtYy0RNykDGSpNWnpa437k931/JnAr47O+lobnft4M4LOIq1l5waHgu7OPW9bKtuLUKo/r9VEWZ4F01OnlN+2ysdbMJG2L+BYnVQQQt6egQtVdsfhLNUxC2mstFEKQhhow3wVK/miTA9h5br3eb7+lquyegirry1s3oJKcvWwuQhsq38wfLoFVOkBs+8tRHrA4uEmluox3FkPrNA9HlzcRsE/B9zWSvcyrt6beH5Vy8wFN5K8rF8EAAAAAID/3tp6FGf7USReW6XUkkn9c3D51ZItd9YuO7l7Xunh3bOPYvVd1P7lh5tL+l6mjim9vvrpd9+ROPR9H01ns2/Ny3ybtO47m80q97wi1gV9O3N/+XGupTg9ddW0qUrfEH2bueC0r+SGviH7ig69vhtd0Ddk38KIPM2PfSMdSzIrT/tGr5MfUvueT36KFb/mDyV9r+nbdF2aY9/EDkc6PekbqZUeXp3a7V+yzOh7Xd++Lk77Sj5s9S2yx+cvdiTRh8fnwtS/MU++8+T+yr4DnXp9q9Tv2yzWliPpZ+79yqkUn+oB+l7XN9Kd17c49k3X1mKQurMyWY7F2nwQLesB+nbt22yPe81pKtVCrMEwzqRG367zQzazppux1PIyl+ZCjtJmgL5B5t/lrhleNMfjbDBsBuj7vvXDyO9bTPd9jdQSM9iP0zfI+reYcv122r9lXt9Id2fnh/zYN0rpe33fREde342Wft/euDnbFnb90zjj8+36vlvdnfZNNBO/b3/oshopxi73KFGxYtZn1/R9UpWTvkml41bfyG0nNkPpudDVzn7VR+n7F5q9vU1UR8e+b2+vqqZs9ZU8bWblWH+KrGztjT0n5v7D36iTybGvs5N2375q7k4r1ORqBxPViRrWZ9f0fSi9vuareH2d1f4xc1LZ88V6ytVMV/S97MUqxUle6m/rcMgNuoOHw+IN8a8DAAAAAAAAAAAAwK/24EAAAAAAQJC/9QQbVAAAAAAAAAAAAAAAAAAAAAAAnAAW8Z/KVCE5CQAAAABJRU5ErkJggg=="
    },
    6286: function(e, o, a) {
        "use strict";
        a(74916),
        a(15306);
        var n = a(33074);
        function t(e) {
            return e.replace("img0.didiglobal.com/static/", "img0.didiglobal.com/static/")
        }
        n["default"].directive("http2", (function(e) {
            e.src = t(e.src)
        }
        )),
        n["default"].directive("pin", (function(e, o) {
            e.style.position = "fixed",
            e.style.top = o.value + "px"
        }
        ));
        a(64765),
        a(92222),
        a(26699),
        a(32023);
        var r = function(e, o) {
            return -1 !== e.search(/\?/) ? "".concat(e, "&").concat(o) : "".concat(e, "?").concat(o)
        };
        n["default"].directive("img-size", {
            bind: function(e, o) {
                var a, n = o.value;
                switch (n) {
                case "higher":
                    a = 85;
                    break;
                case "medium":
                    a = 70;
                    break;
                case "small":
                    a = 50;
                    break;
                case "mini":
                    a = 30;
                    break;
                default:
                    a = 100;
                    break
                }
                e.src.includes("x-s3-process") ? e.src = e.src + ",image/resize,p_".concat(a) : e.src = r(e.src, "x-s3-process=image/resize,p_".concat(a))
            }
        });
        a(89554),
        a(41539),
        a(54747),
        a(62512);
        var i = a(67306)
          , s = a(86080)
          , d = {
            sailing_c_x_homepage_common_sw: "address_id",
            sailing_c_x_homepage_realexposure_sw: "shop_id",
            sailing_c_x_homepage_topic_sw: "rec_id",
            sailing_c_x_homepage_topic_shop_sw: "shop_id",
            sailing_c_x_homepage_banner_sw: "banner_id",
            sailing_c_x_homepage_activity_landing_sw: "activity_id",
            sailing_c_x_homepage_activity_landing_shop_sw: "shop_id",
            sailing_c_x_homepage_activity_landing_item_sw: "item_id",
            sailing_c_x_homepage_category_sw: "category_id",
            sailing_c_x_homepage_filter_sw: "",
            sailing_c_x_homepage_filter_none_sw: "",
            sailing_c_x_search_panel_sw: "poplular_recid",
            sailing_c_x_homepage_notice_sw: "",
            sailing_c_x_searchresult_realexposure_sw: "shop_id",
            sailing_c_x_top_item_realexposure_sw: "item_id"
        }
          , c = {
            sailing_c_x_shop_common_sw: "shop_id",
            sailing_c_x_realexposure_sw: "item_id",
            sailing_c_x_specselection_common_sw: "item_id",
            sailing_c_x_specselection_hierarchy_sw: "item_id"
        }
          , u = (0,
        s.Z)((0,
        s.Z)({}, d), c)
          , l = function(e) {
            return u[e] || ""
        }
          , p = function() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , o = e.eventId
              , a = e.attrs
              , n = void 0 === a ? {} : a
              , t = e.tag
              , r = void 0 === t ? "" : t;
            return o ? o + (n[l(o)] || "") + r : (console.warn("[tools]:缺少eventId~"),
            "")
        }
          , _ = {}
          , m = {};
        function f(e) {
            var o = e.getAttribute("data-id") || ""
              , a = _[o] || {}
              , n = a.eventId
              , t = a.eventLabel
              , r = void 0 === t ? "" : t
              , s = a.attrs
              , d = void 0 === s ? {} : s;
            if (!n)
                return v.unobserve(e),
                void console.warn("埋点数据格式异常：缺少必要参数");
            m[o] ? v.unobserve(e) : ((0,
            i.L)({
                eventId: n,
                eventLabel: r,
                attrs: d
            }),
            v.unobserve(e),
            m[o] = !0)
        }
        var v = new IntersectionObserver((function(e) {
            e.forEach((function(e) {
                e.isIntersecting && f(e.target)
            }
            ))
        }
        ),{
            root: null,
            threshold: 1
        });
        n["default"].directive("observer-log", {
            bind: function(e, o) {
                var a = o.value
                  , n = void 0 === a ? "" : a;
                if (n) {
                    var t = p(n);
                    e.setAttribute("data-id", t),
                    _[t] = n
                } else
                    console.warn("[directive] observer-log 未获取到埋点参数~")
            },
            inserted: function(e) {
                v.observe(e)
            },
            unbind: function(e) {
                v.unobserve(e)
            }
        });
        var g = a(34334);
        n["default"].directive("img-error", (function(e, o) {
            var a = o.value
              , n = new Image;
            n.onerror = function() {
                e.src = "banner" === a ? g.P : g.u,
                e.setAttribute("style", "object-fit:cover")
            }
            ,
            n.src = e.src
        }
        ));
        var h = a(73113);
        function C(e, o) {
            var a = o.value
              , n = o.modifiers;
            if (a) {
                var t = e.getAttribute("fe-loading-size")
                  , r = !!e.getAttribute("fe-hide-container")
                  , i = e.getAttribute("fe-loading-custom-class")
                  , s = e.getAttribute("fe-loading-background")
                  , d = null === n || void 0 === n ? void 0 : n.nonefloat
                  , c = null === n || void 0 === n ? void 0 : n.fullscreen
                  , u = c ? document.body : e
                  , l = {};
                t && (l.size = t),
                i && (l.customClass = i),
                r && (l.hideContainer = r),
                d && (l.noneFloat = d),
                c && (l.fullScreen = c),
                s && (l.background = s),
                e.instance = (0,
                h.Z)({
                    el: u,
                    props: l
                })
            }
        }
        function y(e) {
            var o = e.instance;
            o && (o && o.close(),
            e.instance = null)
        }
        n["default"].directive("r-loading", {
            bind: function() {},
            inserted: function(e, o) {
                var a = o.value;
                a && C(e, o)
            },
            update: function(e, o) {
                var a = o.value
                  , n = o.oldValue;
                a !== n && a && C(e, o),
                !a && y(e, o)
            },
            unbind: function(e, o) {
                y(e, o)
            }
        });
        var b = a(85444)
          , A = (0,
        b.q6)()
          , F = function(e, o) {
            return -1 !== e.search(/\?/) ? "".concat(e, "&").concat(o) : "".concat(e, "?").concat(o)
        };
        n["default"].directive("webp", {
            bind: function(e) {
                A && (e.src.includes("x-s3-process") ? e.src = e.src + ",image/format,webp" : e.src = F(e.src, "x-s3-process=image/format,webp"))
            }
        })
    },
    15649: function(e) {
        e.exports = {
            "已选择": "Selected",
            FoodC_check_HTib_sWqA: "Ordering",
            FoodC_update_The_expected_ZzFg: "The estimated delivery time is based on the latest estimated arrival time.",
            FoodC_education__2_jwSo: "(2) Leave at door (with note)",
            CS_page_Courier_Phone_ghUr: "Courier Phone No.",
            FoodC_issue_zZta_faNi: "The current address is not supported for delivery. You can check other stores or try updating your address.",
            FoodC_issue_CGsu_ZmTj: "View Current Store",
            FoodC_Website_At_present_XpFw: "Unable to redeem on web at this time. Please redeem promo code in the app",
            FoodC_web_Application_Progress_UYtG: "Request Status",
            FoodC_001_The_WEB_Iizt: "Web version currently does not support PayPay payments. To use PayPay, please download {{download}}",
            FoodC_page_Upon_discovery_baTq: "Coupon may not be exchanged or redeemed for cash. A violation of the coupon rules may result in the recovery of the relevant amount and account suspension, and may be punishable by law",
            FoodC_homepage_Enter_delivery_IZAu: "Enter delivery address",
            FoodC_dish_Are_you_TaUN: "Leave Promo Page?",
            FoodC_Card2_When_the_sFOa: "Open at",
            FoodC_education__1_vwgm: "(1) Deliver to door",
            "soda-c-i18n---早间：%s-%s": "Mornings: %s-%s",
            FoodC_Storefront_iOFy_aaef: "This store is not participating in this promotion",
            FoodC_location_HkTz_DUJq: "Please add the delivery address",
            "soda-c-i18n---延迟送达%s分钟以上": "%s+ minute delay",
            FoodC_stores_All_stores_clRv: "All Stores",
            FoodC_location_pqYN_uWxV: "Refresh",
            FoodC_education_4_Customers_laxR: "4. You should accept your order within 10 minutes of the courier’s arrival at the delivery location.",
            FoodC_dish_XX_YY_opCV: "Ends in",
            FoodC_location_Eiuc_DQbC: "Location Failed",
            FoodC_education__1_qvVC: "(1) You don’t pick up your order in time",
            "soda-c-i18n---个人中心的“优惠券”": " Account > Coupons.",
            FoodC_web_Feedback_on_ookM: "Sorry, feedback cannot be submitted using the web version at this time. To submit feedback, please use the mobile app. If you have any questions, please contact Customer Service.",
            FoodC_supplement_Return_wVpv: "Back",
            FoodC_optimization_rmLx_bSmk: "Please search for your meeting address to add it",
            "soda-c-i18n---1、超时赔付服务是%s为您免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在中查看。": "1. Compensating you for a late delivery is our way of making things right. If your order isn’t delivered by the estimated delivery time (excluding canceled orders), %s will give you one or more free coupons. You can view your coupons after your order is completed by going to ",
            FoodC_homepage_Search_for_CiMZ: "Find Food",
            FoodC_location_tCeb_YIsM: "Located Address",
            FoodD_suspensionpage_In_the_zGEU: "No more results",
            FoodC_progress_Order_canceled_KDSH: "Order cancelled",
            FoodC_optimization_RLDn_cLAQ: "Please Add Your Meeting Address",
            FoodC_optimization_hksX_yevn: "Please add your meeting address so we can deliver your order to you",
            FoodC_education_Meal_picking_ziun: "Delivery Rules",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，": " If your order is delivered %s–%s minutes after the estimated delivery time, ",
            Entrega_order__YnnH: "DiDi Entrega Business",
            FoodC_education_1_Customers_Gpbb: "1. Before placing an order, you will be asked to choose your preferred delivery option. The courier will then deliver your order to you using your selected option:",
            FoodC_sales_Condition_of_lnwg: "Was the item packaging sealed? (Required)",
            "soda-c-i18n---送您1张%s折扣券；": "we’ll give you a %s off coupon;",
            productname_didi_food: "DiDi Food",
            FoodC_education__1_mJTG: "(1) If the store has already confirmed and accepted the order, you can use the ‘Cancel Order’ feature to contact the store and ask to cancel the order. If the store does not agree to cancel the order because they have already finished preparing it, or other reasonable cause, you will not be able to cancel the order for free. If you insist on cancelling or refuse to accept all or part of the order, you will be responsible for paying all relevant order fees.",
            FoodC_Page_tjhz_MdCn: "OK ({{time}})",
            FoodC_education_Principles_of_RKEk: "Rules for Handling Delivery Disputes",
            FoodC_location_nMly_xmiQ: "Unable to find your location",
            "soda-c-i18n---当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在": "If an order isn’t delivered by the estimated delivery time (excluding canceled orders), %s will give you one or more coupons to help make things right. After your order is completed, you can view your coupons by going to ",
            FoodC_Website_DiDi_FoodDiDi_wtqn: "DiDi Food | DiDi Delivery. Enjoy Great Food Anytime, Anywhere",
            "soda-c-i18n---将赔付给您1张%s优惠券": "You get a %s off coupon",
            FoodC_Storefront_bIgB_uLGp: "All discounts have been claimed. Please try again next time",
            FoodC_improvement_Rgol_abYw: "Your cancellation request was submitted and will be processed by the store within {{XminYs}}. Thank you for your patience.",
            FoodC_dish_Purchase_NrCl: "Order",
            FoodC_page_Invite_friends_oGuj: "Invite a friend to try {{\t\nproductname_didi_food}}. If they claim the free coupon you send and complete an order without any refunds within 14 days of receiving your invitation and before the event ends, even if they don’t use the free coupon on their order, you’ll receive a {{\t\nproductname_didi_food}} [coupon]",
            FoodC_popup_After_closing_ujoW: "If you leave this page, your item selections won’t be saved",
            FoodC_page__KWIm: "Got It",
            FoodC_remark_Enjoy_your_OvmD: "We hope you enjoy your meal",
            FoodC_optimization_knQx_VpIr: "Add",
            FoodC_issue_zMeL_jfvb: "Address Out of Delivery Range",
            "soda-c-i18n---超时赔付规则说明": "Coupon for Late Delivery",
            FoodC_education_5_Cash_zBuY: "5. If you place a cash order, ensure you have enough cash on hand to pay for the order before accepting delivery.",
            FoodC_referral_Copy_link_kCti: "Copy",
            FoodC_sidebar_Scan_QR_ONzJ: "Please scan the QR code using your phone camera",
            FoodC_sidebar_Use_the_huoZ: "Get the app to order anytime, anywhere",
            FoodC_education_3_If_wduh: "3. If a delivery dispute is caused by reasons other than human factors, such as a product issue or bad weather, we’ll take responsibility",
            FoodC_web_Customer_Service_EBqf: "Customer Service",
            FoodC_sidebar_Update_successfully_cuyI: "Updated successfully",
            FoodC_education__1_IIfh: "(1) You cancel before the store has accepted the order by using the ‘Cancel Order’ feature on the Order Details page.",
            FoodC_details_Refund_Details_sGIk: "Refund details",
            FoodC_page_This_special_fYuo: "This promo is only offered in areas of {{\t\nactivity_city}} where {{\t\nproductname_didi_food}} is available",
            FoodC_page_For_any_IWNZ: "For any questions about this promo, please contact Customer Service at {{contact_email}}",
            FoodC_reasons_Enter_a_Pnzg: "Please describe the issue in detail",
            Groceries_1_MhVY_Etfm: "Item Changed",
            Entrega_name_99_Flash_maAd: "99Entrega",
            FoodC_education_Basic_requirements_hIbv: "Basic Delivery Rules for Customers",
            FoodC_202410_ZHQi_kNsP: "Edit",
            FoodC_issue_sYks_gRbX: "Add Delivery Address",
            FoodC_homepage_Now_place_Kmkm: "Get food delivered straight to your door",
            FoodC_education_In_order_SRIb: "This Cancellation Policy was formulated to help all users enjoy a fair and reliable experience when using {{brand_name}}.",
            FoodC_1_mnqk_AcOb: "Unable to copy",
            FoodC_education__4_QYXm: "(4) You refuse to pay for a cash order",
            FoodC_location_uDVY_hiEf: "Add Delivery Address",
            FoodC_Storefront_Fzba_uHgH: "Unable to Join",
            FoodC_education_In_the_MKeB: "You will not be responsible for a cancellation in the following situations:",
            FoodC_Maps_ntji_abnD: "Open in {{DIDI}}",
            FoodC_education__3_ltNM: "(3) Other factors outside of your control that cause the order to be cancelled, such as if we can’t find a courier to deliver the order, or some other issue on our end.",
            FoodC_presentation_DiDi_Delivery_vrwd: "DiDi Entrega",
            FoodC_supplement_Modify_Mobile_ZJkT: "To modify your phone number or password, add an email address, or delete your account, please",
            FoodC_1_dXUH_ThDd: "See more",
            "soda-c-i18n---送您1张%s优惠券；": "we’ll give you a %s off coupon;",
            FoodD_problem_I_see_NhGG: "OK",
            FoodC_sales_If_the_TsPm: "If the package had seals (e.g., staples), please confirm if they were intact upon delivery. This helps us verify your issue with the store and courier, but won’t affect your case result.",
            FoodOpC_backend_Copy_HxOc: "Copy",
            FoodC_Website_The_WEB_pBbW: "The web version does not support payment with {{pay_name}}. To pay with {{pay_name}}, please download our app",
            FoodC_issue_MVgB_izew: "View Other Stores",
            FoodC_Website_From_shop_Jatv: "Place an order from [shop name] | DiDi Food",
            FoodC_sales_Supplementary_information_ihyk: "Additional Details",
            FoodC_202410_hAya_NcZF: "Confirm ({{countdown}}s)",
            FoodC_education__2_uVUK: "(2) The store you ordered from is closed, an item is sold out, an accident occurs, or the order is cancelled by the store or courier for another reason, in which case you will receive a full refund.",
            FoodC_001_This_operation_Dwog: "This will delete all items in your cart. Continue?",
            FoodC_all_No_reward_ocGJ: "No Rewards",
            FoodC_education_In_order_AZCw: "These Delivery Rules were formulated to help all users enjoy a fair and reliable experience when using {{brand_name}}. In the event of a delivery related dispute, the following rules will apply",
            FoodC_page_Your_invited_sPpR: "The friend you invite must be a new {{\t\nproductname_didi_food}} customer. First-time order discounts are limited to one per customer (each customer must have a unique phone number, device, and payment account)",
            FoodC_optimization_GUGp_fDxe: "Back to Previous Page",
            FoodC_web_Only_1_ZddK: "Limit 1 item",
            FoodC_progress_Order_completed_joIL: "Order completed",
            FoodC_page_Rewards_are_dWeY: "Reward is issued based on the city in which the [person referred] is located",
            FoodC_1_ScPa_MVPN: "Copied",
            FoodC_education__2_KZTZ: "(2) The courier is unable to contact you",
            FoodC_education_In_the_nIgD: "You will be responsible for a cancellation in the following situations:",
            FoodC_zhaopin_Recruitment_OZrZ: "Join Us",
            FoodC_education_Platform_Delivery_MJPQ: "Platform Delivery",
            FoodC_dish_New_guest_bkGC: "New Users Only",
            "soda-c-i18n---将赔付给您%s张免配送费券": "You get %s Free Delivery coupon",
            FoodC_all_You_haven_lSmt: "You haven’t invited any friends yet. Try inviting someone",
            FoodC_dish_Look_again_fJrp: "Not Now",
            FoodC_remark_Thank_you_ENoY: "Thanks for choosing {{brand_name}}",
            FoodC_dish_Leaving_LwWJ: "Leave",
            FoodC_rule_14_Up_dovx: "Limit 2 coupons per customer per day",
            FoodC_education__2_KHhl: "(2) If you do not arrive at the delivery location by the specified time, or if you enter the wrong delivery address or phone number, refuse to answer a call from the courier, or refuse delivery in whole or in part without a valid reason, you will be required to pay for the order.",
            FoodC_education_Cancellation_Policy_fxrl: "Cancellation Policy",
            FoodC_nonaffiliate_Courier_is_iunG: "The courier is heading to the store to place your order",
            FoodC_dish_Current_activity_Iyrv: "This promo ends in {{arrived_time}}. After that, new user deals will be unavailable",
            FoodC_dish_You_will_AXAT: "You can only enjoy the New User Deals on this page.",
            FoodC_education_If_you_RTIV: "If you paid for an order and need to cancel it, the following rules will apply:",
            FoodC_education_2_Receiving_gFZl: "2. You should ensure that the delivery address and contact method you provide are correct.",
            "soda-c-i18n---晚间：%s-%s": "Evenings: %s-%s",
            FoodC_page__iyoe: "Show Less",
            FoodC_page_The_threshold_yZFq: "Coupon usage limits and validity period are displayed on the coupon. Coupons may only be used during the validity period",
            FoodC_education__3_TDsa: "(3) You refuse to accept the order in whole or in part",
            FoodC_education_2_If_SoSk: "2. If a delivery dispute occurs because the courier did not follow our rules, we may hold the courier responsible",
            FoodC_202410_FxEp_LCxL: "Paying",
            Groceries_web__Ovnh: "Sorry! Grocery stores are only visible in the mobile app at this time",
            FoodC_education__unk_aOCD: "{{delivery_type}} App Rules",
            "soda-c-i18n---将赔付给您1张%s折扣券": "You get a %s off coupon",
            FoodC_Maps_IpRR_NWPj: "Open",
            FoodC_education_1_If_iWDm: "1. If you’re unable to meet the above requirements for accepting delivery, you may be held responsible in the event of a delivery dispute. This includes, but is not limited to, situations where:",
            "soda-c-i18n---送您%s张免配送费券；": "we’ll give you %s Free Delivery coupon",
            FoodB_supplement_Network_connection_RVcl: "Connection failed. Please check your network settings",
            FoodC_page_Rewards_will_NhMd: "Your reward will be added to your account within 48 hours of a successful referral. To view rewards, go to {{\t\nproductname_didi_food}} > Wallet > Coupons",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上，": "If your order is delivered over %s minutes after the estimated delivery time,",
            FoodC_education_3_Customers_Zoec: "3. You should have access to your phone during delivery to ensure the courier can get in touch with you if needed."
        }
    },
    19158: function(e) {
        e.exports = {
            FoodC_check_HTib_sWqA: "Realizando pedido",
            FoodC_update_The_expected_ZzFg: "El tiempo de entrega estimado se basa en el tiempo de entrega más reciente.",
            FoodC_education__2_jwSo: "(2) Dejar en la puerta (con nota)",
            CS_page_Courier_Phone_ghUr: "Teléfono del usuario repartidor",
            FoodC_issue_zZta_faNi: "La dirección actual no se admite para entregas. Puedes comprobar otras tiendas o intentar actualizar la dirección.",
            FoodC_issue_CGsu_ZmTj: "Ver tienda actual",
            FoodC_Website_At_present_XpFw: "En este momento no se puede canjear en la página web. Por favor, canjea el código promocional en la aplicación.",
            FoodC_web_Application_Progress_UYtG: "Estado de la solicitud",
            FoodC_001_The_WEB_Iizt: "La versión web no acepta actualmente el uso de PayPay. Para usar PayPay, descarga {{download}}",
            FoodC_page_Upon_discovery_baTq: "El cupón no puede cambiarse ni canjearse por efectivo. El incumplimiento de los términos y condiciones del cupón puede dar lugar a la recuperación del monto relevante y la suspensión de la cuenta, y puede haber sanciones de acuerdo a la ley",
            FoodC_homepage_Enter_delivery_IZAu: "Ingresar dirección de entrega",
            FoodC_dish_Are_you_TaUN: "¿Salir de la página de la promoción?",
            FoodC_Card2_When_the_sFOa: "Abre a las",
            FoodC_education__1_vwgm: "(1) Entregar en la puerta",
            "soda-c-i18n---早间：%s-%s": "Durante la mañana: %s a %s",
            FoodC_location_HkTz_DUJq: "Por favor, agrega la dirección de entrega",
            "soda-c-i18n---延迟送达%s分钟以上": "Demora mayor a %s minutos",
            FoodC_stores_All_stores_clRv: "Todos los restaurantes",
            FoodC_location_pqYN_uWxV: "Actualizar",
            FoodC_education_4_Customers_laxR: "4. Una vez que el socio repartidor llegue a tu ubicación, tendrás 10 minutos para recibir tu pedido.",
            FoodC_dish_XX_YY_opCV: "Termina en",
            FoodC_location_Eiuc_DQbC: "Error de ubicación",
            FoodC_education__1_qvVC: "(1) No recibiste el pedido a tiempo",
            "soda-c-i18n---个人中心的“优惠券”": " Mi Perfil > Cupones.",
            FoodC_supplement_Return_wVpv: "Atrás",
            FoodC_optimization_rmLx_bSmk: "Busca tu dirección de entrega y agrégala",
            "soda-c-i18n---1、超时赔付服务是%s为您免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在中查看。": "1. Como parte de nuestro programa de lealtad queremos darte unos cupones en caso de una entrega con demora. Si un pedido no se entrega en el tiempo de entrega estimado (salvo los pedidos cancelados), %s te dará uno o más cupones gratis. Puedes ver los cupones una vez que se complete el pedido en",
            FoodC_homepage_Search_for_CiMZ: "Buscar comida",
            FoodC_location_tCeb_YIsM: "Dirección localizada",
            FoodD_suspensionpage_In_the_zGEU: "No hay más resultados",
            FoodC_progress_Order_canceled_KDSH: "Pedido cancelado",
            FoodC_optimization_RLDn_cLAQ: "Agregar dirección de entrega",
            FoodC_optimization_hksX_yevn: "Agrega la dirección donde se entregará tu pedido.",
            FoodC_education_Meal_picking_ziun: "Recomendaciones para la entrega",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，": "Si tu pedido llega entre %s y %s minutos después del tiempo de entrega estimado, ",
            Entrega_order__YnnH: "DiDi Entrega Business",
            FoodC_education_1_Customers_Gpbb: "1. Antes de realizar un pedido, elige la mejor opción de entrega para ti. Indica al socio repartidor cómo prefieres la entrega del  pedido según la opción que selecciones:",
            FoodC_sales_Condition_of_lnwg: "¿Estaba sellado el empaque? (Obligatorio)",
            "soda-c-i18n---送您1张%s折扣券；": "Te daremos un cupón del %s de descuento.",
            productname_didi_food: "DiDi Food",
            FoodC_education__1_mJTG: '(1) Si la tienda ya confirmó y aceptó el pedido, puedes usar la función "Cancelar pedido" o contactar a la tienda y pedirle que cancele el pedido. Si la tienda no acepta cancelar el pedido porque ya está listo o por otro motivo razonable, no podrás cancelar el pedido sin costo extra. Si insistes en cancelar o te niegas a recibir una parte del pedido o el pedido completo, se deberán pagar los gastos correspondientes de ese pedido.',
            FoodC_Page_tjhz_MdCn: "OK ({{time}})",
            FoodC_education_Principles_of_RKEk: "Recomendaciones en caso de algún inconveniente con la entrega",
            FoodC_location_nMly_xmiQ: "No se pudo encontrar tu ubicación",
            "soda-c-i18n---当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在": "Si un pedido no se entrega en el tiempo de entrega estimado (salvo los pedidos cancelados), %s te dará uno o más cupones para remediar las cosas. Una vez que se complete tu pedido, puedes ver los cupones en ",
            FoodC_Website_DiDi_FoodDiDi_wtqn: "DiDi Food | DiDi Repartidor. Disfruta tu comida cuando quieras, donde quieras.",
            "soda-c-i18n---将赔付给您1张%s优惠券": "Obtienes un cupón de %s.",
            FoodC_improvement_Rgol_abYw: "Se envió tu solicitud de cancelación, y la tienda la procesará en un plazo de {{XminYs}}. Gracias por aguardar.",
            FoodC_dish_Purchase_NrCl: "Pide ya",
            FoodC_page_Invite_friends_oGuj: "Invita a un amigo a probar {{\t\nproductname_didi_food}}. Si canjea el cupón que le enviaste y completa un pedido sin ningún reembolso dentro de los 14 días de haber recibido tu invitación y antes de que el evento termine, incluso si no usa el cupón en su pedido, recibirás un [cupón] de {{\t\nproductname_didi_food}}",
            FoodC_popup_After_closing_ujoW: "Si sales, no se guardarán los platos seleccionados",
            FoodC_page__KWIm: "Aceptar",
            FoodC_remark_Enjoy_your_OvmD: "¡Que disfrutes tu comida!",
            FoodC_optimization_knQx_VpIr: "Agregar",
            FoodC_issue_zMeL_jfvb: "Dirección fuera del rango de entrega",
            "soda-c-i18n---超时赔付规则说明": "Cupón por entrega demorada",
            FoodC_education_5_Cash_zBuY: "5. Si realizas un pedido con pago en efectivo, procura tener suficiente dinero a la mano para pagar el pedido antes de aceptar la entrega.",
            FoodC_sidebar_Scan_QR_ONzJ: "Escanea el código QR con la cámara de tu celular",
            FoodC_sidebar_Use_the_huoZ: "Pide cuando quieras, donde quieras",
            FoodC_education_3_If_wduh: "",
            FoodC_sidebar_Update_successfully_cuyI: "Actualización completada",
            FoodC_education__1_IIfh: '(1) Si cancelaste antes de que la tienda haya aceptado el pedido con la función "Cancelar pedido" en la sección de Detalles del pedido.',
            FoodC_details_Refund_Details_sGIk: "Detalles del reembolso",
            FoodC_page_This_special_fYuo: "Esta promoción sólo se ofrece en áreas de {{\t\nactivity_city}}, donde {{\t\nproductname_didi_food}} esté disponible",
            FoodC_page_For_any_IWNZ: "Si tienes alguna pregunta sobre esta promoción, contacta a Soporte DiDi en {{contact_email}}",
            FoodC_reasons_Enter_a_Pnzg: "Por favor, describe los detalles del problema.",
            Groceries_1_MhVY_Etfm: "Artículo cambiado",
            Entrega_name_99_Flash_maAd: "99Entrega",
            FoodC_education_Basic_requirements_hIbv: "Recomendaciones para los usuarios con respecto a la entrega",
            FoodC_202410_ZHQi_kNsP: "Editar",
            FoodC_issue_sYks_gRbX: "Agregar dirección de entrega",
            FoodC_homepage_Now_place_Kmkm: "Entrega de comida hasta tu puerta",
            FoodC_education_In_order_SRIb: "Esta política de cancelación se creó para ayudar a que todos los usuarios tengan una buena experiencia con {{brand_name}}.",
            FoodC_1_mnqk_AcOb: "No se pudo copiar",
            FoodC_education__4_QYXm: "(4) Te negaste a pagar el pedido con pago en efectivo",
            FoodC_location_uDVY_hiEf: "Agregar dirección de entrega",
            FoodC_education_In_the_MKeB: "La cancelación no se considerará responsabilidad tuya en las siguientes situaciones:",
            FoodC_Maps_ntji_abnD: "Abrir en {{DIDI}}",
            FoodC_education__3_ltNM: "(3) Otros factores que no puedas controlar y que causaron la cancelación del pedido, como que no se haya podido encontrar un socio repartidor que entregue el pedido o algún otro asunto.",
            FoodC_presentation_DiDi_Delivery_vrwd: "DiDi Entrega",
            FoodC_supplement_Modify_Mobile_ZJkT: "Para modificar tu número de teléfono o tu contraseña, agregar una dirección de correo electrónico o eliminar tu cuenta,",
            FoodC_1_dXUH_ThDd: "Ver más",
            "soda-c-i18n---送您1张%s优惠券；": "Te daremos un cupón de %s.",
            FoodD_problem_I_see_NhGG: "Aceptar",
            FoodC_sales_If_the_TsPm: "Para ayudarnos a verificar el problema con la tienda y el socio repartidor, por favor dinos si el pedido fue entregado en un empaque resellable o sellado de alguna otra forma (como con grapas).",
            FoodC_Website_The_WEB_pBbW: "¡Lo sentimos! La versión web no admite el pago con {{pay_name}}. Para pagar con {{pay_name}}, por favor, descarga la aplicación.",
            FoodC_issue_MVgB_izew: "Ver otras tiendas",
            FoodC_Website_From_shop_Jatv: "Realiza un pedido a [shop name] | DiDi Food",
            FoodC_sales_Supplementary_information_ihyk: "Detalles adicionales",
            FoodC_202410_hAya_NcZF: "Confirmar ({{countdown}} s)",
            FoodC_education__2_uVUK: "(2) La tienda a la que le hiciste el pedido estaba cerrada, un producto estaba agotado, ocurrió un accidente o la tienda o el socio repartidor cancelaron el pedido por otro motivo. En ese caso, recibirás un reembolso completo.",
            FoodC_001_This_operation_Dwog: "Esto eliminará todos los platos del carrito. ¿Deseas continuar?",
            FoodC_all_No_reward_ocGJ: "Sin premios",
            FoodC_education_In_order_AZCw: "Las recomendaciones para la entrega se crearon con el motivo de ayudar a que todos los usuarios tengan una buena experiencia con {{brand_name}}. En caso de que haya algún inconveniente relacionado con la entrega, se aplicará lo siguiente.",
            FoodC_page_Your_invited_sPpR: "El amigo al que invites debe ser un usuario nuevo de {{\t\nproductname_didi_food}}. Los cupones que son aplicables en la primera orden están limitados a uno por usuario (cada usuario debe tener un número de teléfono, un dispositivo y una cuenta de pago únicos)",
            FoodC_optimization_GUGp_fDxe: "Volver",
            FoodC_web_Only_1_ZddK: "Sólo 1",
            FoodC_progress_Order_completed_joIL: "Pedido completado",
            FoodC_page_Rewards_are_dWeY: "El premio se envía con base en la ciudad donde se encuentre la [persona referida]",
            FoodC_1_ScPa_MVPN: "Copiado",
            FoodC_education__2_KZTZ: "(2) El socio repartidor no pudo contactarte",
            FoodC_education_In_the_nIgD: "La cancelación se considerará responsabilidad tuya en las siguientes situaciones:",
            FoodC_education_Platform_Delivery_MJPQ: "Entrega a través de la plataforma",
            FoodC_dish_New_guest_bkGC: "Para primer pedido",
            "soda-c-i18n---将赔付给您%s张免配送费券": "Obtienes %s cupón para un envío gratis.",
            FoodC_all_You_haven_lSmt: "Aún no invitas a tus amigos. Intenta enviar una invitación.",
            FoodC_dish_Look_again_fJrp: "Ahora no",
            FoodC_remark_Thank_you_ENoY: "¡Gracias por elegir {{brand_name}}!",
            FoodC_dish_Leaving_LwWJ: "Salir",
            FoodC_rule_14_Up_dovx: "El límite es 2 cupones por usuario por día",
            FoodC_education__2_KHhl: "(2) Si no llegaste al lugar de la entrega para la hora especificada o si ingresaste la dirección o número de teléfono incorrectos, te negaste a aceptar una llamada del socio repartidor o te negaste a recibir parte del pedido o el pedido completo sin un motivo válido, se deberá pagar el pedido.",
            FoodC_education_Cancellation_Policy_fxrl: "Política de cancelación",
            FoodC_nonaffiliate_Courier_is_iunG: "El socio repartidor va en camino a la tienda para realizar tu pedido.",
            FoodC_dish_Current_activity_Iyrv: "Esta promoción termina en {{arrived_time}}. Las promociones para nuevos usuarios ya no estarán disponibles después de esa fecha",
            FoodC_dish_You_will_AXAT: "Sólo puedes disfrutar de promociones para nuevos usuarios en esta página.",
            FoodC_education_If_you_RTIV: "Si pagaste un pedido y necesitas cancelarlo, se aplicará lo siguiente:",
            FoodC_education_2_Receiving_gFZl: "2. Revisa que la dirección de entrega y el método de contacto que proporciones sean los correctos.",
            "soda-c-i18n---晚间：%s-%s": "Durante la noche: %s a %s",
            FoodC_page__iyoe: "Ver menos",
            FoodC_page_The_threshold_yZFq: "Los límites de uso y el periodo de vigencia de los cupones aparecen en el cupón. Los cupones sólo pueden usarse durante el periodo de vigencia indicado",
            FoodC_education__3_TDsa: "(3) Te negaste a recibir el pedido, ya sea una parte del mismo o por completo",
            FoodC_education_2_If_SoSk: "2. Si un inconveniente relacionado con una entrega sucede porque el socio repartidor no siguió las recomendaciones, se podría considerar que fue responsabilidad del socio repartidor.",
            FoodC_202410_FxEp_LCxL: "Procesando pago",
            Groceries_web__Ovnh: "¡Lo sentimos! Por el momento sólo se puede acceder a las tiendas en la aplicación móvil.",
            FoodC_education__unk_aOCD: "Recomendaciones de la aplicación sobre el tipo de entrega:  {{delivery_type}}",
            "soda-c-i18n---将赔付给您1张%s折扣券": "Obtienes un cupón del %s de descuento.",
            FoodC_Maps_IpRR_NWPj: "Abrir",
            FoodC_education_1_If_iWDm: "1. Si no te es posible seguir las recomendaciones anteriores para recibir un pedido, podría considerarse que el inconveniente relacionado con la entrega fue tu responsabilidad. Esto incluye, pero no se limita a, situaciones en donde:",
            "soda-c-i18n---送您%s张免配送费券；": "Te daremos %s cupón para un envío gratis.",
            FoodB_supplement_Network_connection_RVcl: "Falló la conexión. Comprueba tu configuración de red.",
            FoodC_page_Rewards_will_NhMd: "Tu premio se agregará a tu cuenta dentro de las 48 horas de haber realizado una invitación exitosa. Para ver los premios, ve a {{\t\nproductname_didi_food}} > Billetera > Cupones",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上，": "Si tu pedido llega %s minutos después del tiempo de entrega estimado,",
            FoodC_education_3_Customers_Zoec: "3. Para que el socio repartidor pueda contactarte si lo necesita, procura tener tu teléfono a la mano durante la entrega."
        }
    },
    56594: function(e) {
        e.exports = {
            "已选择": "Selected",
            FoodC_check_HTib_sWqA: "Realizando pedido",
            FoodC_update_The_expected_ZzFg: "El tiempo de entrega estimado se basa en el tiempo de entrega más reciente.",
            FoodC_education__2_jwSo: "(2) Dejar en la puerta (con nota)",
            CS_page_Courier_Phone_ghUr: "Núm. de teléfono del socio repartidor",
            FoodC_issue_zZta_faNi: "La dirección actual no se admite para entregas. Puedes comprobar otras tiendas o intentar actualizar la dirección.",
            FoodC_issue_CGsu_ZmTj: "Ver tienda actual",
            FoodC_Website_At_present_XpFw: "En este momento no se puede canjear en la página web. Por favor, canjea el código promocional en la aplicación.",
            FoodC_web_Application_Progress_UYtG: "Estado de solicitud",
            FoodC_001_The_WEB_Iizt: "La versión web no acepta actualmente el uso de PayPay. Para usar PayPay, descarga {{download}}",
            FoodC_page_Upon_discovery_baTq: "El cupón no puede cambiarse ni canjearse por efectivo. El incumplimiento de las reglas del cupón puede dar lugar a la recuperación del monto relevante y la suspensión de la cuenta, y puede haber sanciones de acuerdo a la ley",
            FoodC_homepage_Enter_delivery_IZAu: "Ingresar dirección de entrega",
            FoodC_dish_Are_you_TaUN: "¿Salir de la página de la promoción?",
            FoodC_Card2_When_the_sFOa: "Abre a las",
            FoodC_education__1_vwgm: "(1) Entregar en la puerta",
            "soda-c-i18n---早间：%s-%s": "Durante la mañana: %s a %s",
            FoodC_Storefront_iOFy_aaef: "Esta tienda no participa en esta promoción",
            FoodC_location_HkTz_DUJq: "Por favor, agrega la dirección de entrega",
            "soda-c-i18n---延迟送达%s分钟以上": "Demora mayor a %s minutos",
            FoodC_stores_All_stores_clRv: "Todas las tiendas",
            FoodC_location_pqYN_uWxV: "Actualizar",
            FoodC_education_4_Customers_laxR: "4. Una vez que el socio repartidor llegue a tu ubicación, tendrás 10 minutos para recibir tu pedido.",
            FoodC_dish_XX_YY_opCV: "Termina en",
            FoodC_location_Eiuc_DQbC: "Error de ubicación",
            FoodC_education__1_qvVC: "(1) No recibiste el pedido a tiempo",
            "soda-c-i18n---个人中心的“优惠券”": " Mi Perfil > Cupones.",
            FoodC_supplement_Return_wVpv: "Atrás",
            FoodC_optimization_rmLx_bSmk: "Busca tu dirección de entrega y agrégala",
            "soda-c-i18n---1、超时赔付服务是%s为您免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在中查看。": "1. Nuestra forma de remediar las cosas es compensarte por una entrega con demora. Si un pedido no se entrega en el tiempo de entrega estimado (salvo los pedidos cancelados), %s te dará uno o más cupones gratis. Puedes ver los cupones una vez que se complete el pedido en",
            FoodC_homepage_Search_for_CiMZ: "Buscar comida",
            FoodC_location_tCeb_YIsM: "Dirección localizada",
            FoodD_suspensionpage_In_the_zGEU: "No hay más resultados",
            FoodC_progress_Order_canceled_KDSH: "Pedido cancelado",
            FoodC_optimization_RLDn_cLAQ: "Agregar dirección de entrega",
            FoodC_optimization_hksX_yevn: "Agrega la dirección donde se entregará tu pedido.",
            FoodC_education_Meal_picking_ziun: "Reglas con respecto a la entrega",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，": "Si tu pedido llega entre %s y %s minutos después del tiempo de entrega estimado, ",
            Entrega_order__YnnH: "DiDi Entrega Business",
            FoodC_education_1_Customers_Gpbb: "1. Antes de realizar un pedido, elije la mejor opción de entrega para ti. El socio repartidor te entregará el pedido según la opción que selecciones:",
            FoodC_sales_Condition_of_lnwg: "¿Estaba sellado el empaque? (Obligatorio)",
            "soda-c-i18n---送您1张%s折扣券；": "te daremos un cupón del %s de descuento;",
            productname_didi_food: "DiDi Food",
            FoodC_education__1_mJTG: '(1) Si la tienda ya confirmó y aceptó el pedido, puedes usar la función "Cancelar pedido" o contactar a la tienda y pedirle que cancele el pedido. Si la tienda no acepta cancelar el pedido porque ya está listo o por otro motivo razonable, no podrás cancelar el pedido sin costo alguno. Si insistes en cancelar o te niegas a aceptar una parte del pedido o el pedido completo, se considerará tu responsabilidad y deberás pagar el precio total correspondiente a ese pedido.',
            FoodC_Page_tjhz_MdCn: "OK ({{time}})",
            FoodC_education_Principles_of_RKEk: "Reglas en caso de algún inconveniente con la entrega",
            FoodC_location_nMly_xmiQ: "No se pudo encontrar tu ubicación",
            "soda-c-i18n---当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在": "Si un pedido no se entrega en el tiempo de entrega estimado (salvo los pedidos cancelados), %s te dará uno o más cupones para remediar las cosas. Una vez que se complete tu pedido, puedes ver los cupones en",
            FoodC_Website_DiDi_FoodDiDi_wtqn: "DiDi Food | DiDi Repartidor. Disfruta tu comida cuando quieras, donde quieras.",
            "soda-c-i18n---将赔付给您1张%s优惠券": "Obtienes un cupón de %s",
            FoodC_Storefront_bIgB_uLGp: "Se canjearon todos los descuentos. Vuelve a intentarlo la próxima vez.",
            FoodC_improvement_Rgol_abYw: "Se envió tu solicitud de cancelación y la tienda la procesará en un plazo de {{XminYs}}. Gracias por esperar.",
            FoodC_dish_Purchase_NrCl: "Pide ya",
            FoodC_page_Invite_friends_oGuj: "Invita a un amigo a probar {{\t\nproductname_didi_food}}. Si canjea el cupón de descuento que le enviaste y completa un pedido sin ningún reembolso dentro de los 14 días de haber recibido tu invitación y antes de que la promoción termine, incluso si no usa el cupón en su pedido, recibirás un [cupón] de {{\t\nproductname_didi_food}}",
            FoodC_popup_After_closing_ujoW: "Si sales, no se guardarán los productos seleccionados",
            FoodC_page__KWIm: "Aceptar",
            FoodC_remark_Enjoy_your_OvmD: "¡Que disfrutes tu comida!",
            FoodC_optimization_knQx_VpIr: "Agregar",
            FoodC_issue_zMeL_jfvb: "Dirección fuera del rango de entrega",
            "soda-c-i18n---超时赔付规则说明": "Cupón por entrega demorada",
            FoodC_education_5_Cash_zBuY: "5. Si realizas un pedido con pago en efectivo, procura tener suficiente dinero a la mano para pagar el pedido antes de aceptar la entrega.",
            FoodC_sidebar_Scan_QR_ONzJ: "Escanea el código QR con la cámara de tu celular",
            FoodC_sidebar_Use_the_huoZ: "Pide cuando quieras, donde quieras",
            FoodC_education_3_If_wduh: "3. Si un inconveniente relacionado con la entrega sucede por razones ajenas a factores humanos, como problemas con el producto o el mal clima, se considerará responsabilidad de la plataforma.",
            FoodC_sidebar_Update_successfully_cuyI: "Actualización completada",
            FoodC_education__1_IIfh: '(1) Si cancelaste antes de que la tienda haya aceptado el pedido con la función "Cancelar pedido" que está en la sección de Detalles del pedido.',
            FoodC_details_Refund_Details_sGIk: "Detalles del reembolso",
            FoodC_page_This_special_fYuo: "Esta promoción sólo se ofrece en áreas de{{\t\nactivity_city}}, donde {{\t\nproductname_didi_food}} esté disponible",
            FoodC_page_For_any_IWNZ: "Si tienes alguna pregunta sobre esta promoción, contacta a Soporte DiDi en {{contact_email}}",
            FoodC_reasons_Enter_a_Pnzg: "Por favor, describe los detalles del problema.",
            Groceries_1_MhVY_Etfm: "Producto cambiado",
            Entrega_name_99_Flash_maAd: "99Entrega",
            FoodC_education_Basic_requirements_hIbv: "Reglas para los usuarios con respecto a la entrega",
            FoodC_202410_ZHQi_kNsP: "Editar",
            FoodC_issue_sYks_gRbX: "Agregar dirección de entrega",
            FoodC_homepage_Now_place_Kmkm: "Entrega de comida hasta tu puerta",
            FoodC_education_In_order_SRIb: "Esta política de cancelación se creó para ayudar a que todos los usuarios tengan una buena experiencia con {{brand_name}}.",
            FoodC_1_mnqk_AcOb: "No se pudo copiar",
            FoodC_education__4_QYXm: "(4) Te negaste a pagar un pedido con pago en efectivo",
            FoodC_location_uDVY_hiEf: "Agregar dirección de entrega",
            FoodC_Storefront_Fzba_uHgH: "Registro no disponible",
            FoodC_education_In_the_MKeB: "La cancelación no se considerará responsabilidad tuya en las siguientes situaciones:",
            FoodC_Maps_ntji_abnD: "Abrir en {{DIDI}}",
            FoodC_education__3_ltNM: "(3) Otros factores que no puedes controlar y que causaron que se haya cancelado el pedido, como que no se haya podido encontrar un socio repartidor que entregue el pedido o algún otro problema relacionado con la plataforma.",
            FoodC_presentation_DiDi_Delivery_vrwd: "DiDi Entrega",
            FoodC_supplement_Modify_Mobile_ZJkT: "Para modificar tu número de teléfono o tu contraseña, agregar una dirección de correo electrónico o eliminar tu cuenta,",
            FoodC_1_dXUH_ThDd: "Ver más",
            "soda-c-i18n---送您1张%s优惠券；": "te daremos un cupón de %s;",
            FoodD_problem_I_see_NhGG: "Aceptar",
            FoodC_sales_If_the_TsPm: "Para ayudarnos a verificar el problema con la tienda y el socio repartidor, por favor dinos si el pedido fue entregado en un empaque resellable o sellado de alguna otra forma (como con grapas).",
            FoodOpC_backend_Copy_HxOc: "Copiar",
            FoodC_Website_The_WEB_pBbW: "¡Lo sentimos! La versión web no admite el pago con {{pay_name}}. Para pagar con {{pay_name}}, por favor, descarga la aplicación.",
            FoodC_issue_MVgB_izew: "Ver otras tiendas",
            FoodC_Website_From_shop_Jatv: "Realiza un pedido a [shop name] | DiDi Food",
            FoodC_sales_Supplementary_information_ihyk: "Detalles adicionales",
            FoodC_202410_hAya_NcZF: "Confirmar ({{countdown}} s)",
            FoodC_education__2_uVUK: "(2) La tienda a la que le hiciste el pedido estaba cerrada, un producto estaba agotado, ocurrió un accidente o la tienda o el socio repartidor cancelaron el pedido por otro motivo. En ese caso, recibirás un reembolso completo.",
            FoodC_001_This_operation_Dwog: "Esto eliminará todos los productos del carrito. ¿Deseas continuar?",
            FoodC_all_No_reward_ocGJ: "Sin recompensas",
            FoodC_education_In_order_AZCw: "Esta reglas se crearon con el motivo de ayudar a que todos los usuarios tengan una buena experiencia con {{brand_name}}. En caso de que haya algún inconveniente relacionado con la entrega, aplicará lo siguiente.",
            FoodC_page_Your_invited_sPpR: "El amigo que invites debe ser un usuario nuevo de {{\t\nproductname_didi_food}}. Los cupones que son aplicables en la primera orden están limitados a uno por usuario (cada usuario debe tener un número de teléfono, un dispositivo y una cuenta de pago únicos)",
            FoodC_optimization_GUGp_fDxe: "Volver",
            FoodC_web_Only_1_ZddK: "Sólo 1",
            FoodC_progress_Order_completed_joIL: "Pedido completado",
            FoodC_page_Rewards_are_dWeY: "La recompensa aplica con base en la ciudad donde se encuentre la [persona referida]",
            FoodC_1_ScPa_MVPN: "Copiado",
            FoodC_education__2_KZTZ: "(2) El socio repartidor no pudo contactarte",
            FoodC_education_In_the_nIgD: "La cancelación se considerará responsabilidad tuya en las siguientes situaciones:",
            FoodC_education_Platform_Delivery_MJPQ: "Entrega coordinada a través de la plataforma",
            FoodC_dish_New_guest_bkGC: "Para primer pedido",
            "soda-c-i18n---将赔付给您%s张免配送费券": "Obtienes %s cupón para un envío gratis",
            FoodC_all_You_haven_lSmt: "Aún no invitas a tus amigos. Intenta enviar una invitación.",
            FoodC_dish_Look_again_fJrp: "Ahora no",
            FoodC_remark_Thank_you_ENoY: "¡Gracias por elegir {{brand_name}}!",
            FoodC_dish_Leaving_LwWJ: "Salir",
            FoodC_education__2_KHhl: "(2) Si no llegaste al lugar de la entrega a la hora especificada o si ingresaste la dirección o número de teléfono incorrectos, te negaste a aceptar una llamada del socio repartidor o te negaste a recibir parte del pedido o el pedido completo sin un motivo justificado, deberás pagar el pedido.",
            FoodC_education_Cancellation_Policy_fxrl: "Política de cancelación",
            FoodC_nonaffiliate_Courier_is_iunG: "El socio repartidor va en camino a la tienda para realizar tu pedido.",
            FoodC_dish_Current_activity_Iyrv: "Esta promoción termina en {{arrived_time}}. Los descuentos para nuevos usuarios ya no estarán disponibles después de esa fecha",
            FoodC_dish_You_will_AXAT: "Sólo puedes disfrutar de descuentos para nuevos usuarios en esta página.",
            FoodC_education_If_you_RTIV: "Si pagaste un pedido y necesitas cancelarlo, se aplicará lo siguiente:",
            FoodC_education_2_Receiving_gFZl: "2. Revisa que la dirección de entrega y el método de contacto que proporciones sean los correctos.",
            "soda-c-i18n---晚间：%s-%s": "Durante la noche: %s a %s",
            FoodC_page__iyoe: "Ver menos",
            FoodC_page_The_threshold_yZFq: "Los límites de uso y el periodo de vigencia de los cupones aparecen en el cupón. Los cupones sólo pueden usarse durante el periodo de vigencia indicado",
            FoodC_education__3_TDsa: "(3) Te negaste a recibir el pedido, ya sea una parte del mismo o completo",
            FoodC_education_2_If_SoSk: "2. Si un inconveniente relacionado con la entrega sucede porque el socio repartidor no siguió las reglas de la plataforma, se podría considerar que fue responsabilidad del socio repartidor.",
            FoodC_202410_FxEp_LCxL: "Procesando pago",
            Groceries_web__Ovnh: "¡Lo sentimos! Por el momento sólo se puede acceder a las tiendas en la aplicación móvil.",
            FoodC_education__unk_aOCD: "Reglas de la aplicación para el tipo de entrega: {{delivery_type}}",
            "soda-c-i18n---将赔付给您1张%s折扣券": "Obtienes un cupón del %s de descuento",
            FoodC_Maps_IpRR_NWPj: "Abrir",
            FoodC_education_1_If_iWDm: "1. Si no te es posible seguir las reglas anteriores para recibir un pedido, podría considerarse que el inconveniente relacionado con la entrega fue tu responsabilidad. Esto incluye, pero no se limita a, situaciones en donde:",
            "soda-c-i18n---送您%s张免配送费券；": "te daremos %s cupón para un envío gratis;",
            FoodB_supplement_Network_connection_RVcl: "Falló la conexión. comprueba tu configuración de red",
            FoodC_page_Rewards_will_NhMd: "Tu recompensa se agregará a tu cuenta dentro de las 48 horas de haber realizado una invitación exitosa. Para ver las recompensas, ve a {{\t\nproductname_didi_food}}  > Billetera > Cupones",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上，": "Si tu pedido llega %s minutos después del tiempo de entrega estimado,",
            FoodC_education_3_Customers_Zoec: "3. Para que el socio repartidor pueda contactarte si lo necesita, procura tener tu teléfono a la mano durante la entrega."
        }
    },
    25382: function(e) {
        e.exports = {
            OEbranch: "master",
            AIBase: "zh_cn",
            filePath: "/src/i18n",
            moduleName: "H5-soda-fe-b_c_i18n",
            version: 0,
            script: "//img0.didiglobal.com/static/copywriter_h5/H5-soda-fe-b_c_i18n/src/i18n/all.js",
            noParse: !0
        }
    },
    80910: function(e) {
        e.exports = {
            FoodC_page_This_special_fYuo: "本キャンペーン適用対象はDiDi Foodサービス開始済みエリアとなります。",
            FoodC_page_For_any_IWNZ: "本キャンペーンについてのお問い合わせは、{{contact_email}}カスタマーセンターまでお願いします。",
            FoodC_reasons_Enter_a_Pnzg: "具体的な理由を入力してください",
            FoodC_education__2_jwSo: "(2) 玄関先に置く（備考欄に記入）",
            FoodC_education_Basic_requirements_hIbv: "ご注文受取の基本要件",
            FoodC_web_Application_Progress_UYtG: "払い戻し申請状況",
            FoodC_001_The_WEB_Iizt: "Web版では現在PayPayはご利用いただけません。PayPayでお支払いの場合は{{download}}をダウンロードしてください",
            FoodC_page_Upon_discovery_baTq: "規約違反や不正行為が発覚された場合、割引は適用されず、アカウントのブロックや法的責任を追及される場合があります。",
            FoodC_homepage_Enter_delivery_IZAu: "お届け先住所を入力",
            FoodC_homepage_Now_place_Kmkm: "今すぐ注文してお家でグルメを楽しもう",
            FoodC_education_In_order_SRIb: "{{brand_name}}をご利用いただくお客様に、より良いご利用体験を提供するため、キャンセルに関するルールを設定させていただいております。",
            FoodC_dish_Are_you_TaUN: "このページを離れますか？",
            FoodC_Card2_When_the_sFOa: "受付開始時間",
            FoodC_education__4_QYXm: "(4) 現金支払い注文で、お客様が支払いを拒否した",
            FoodC_education__1_vwgm: "(1) 玄関先で受け取る",
            "soda-c-i18n---早间：%s-%s": "早朝：%s-%s",
            FoodC_education_In_the_MKeB: "以下のような注文キャンセルの場合は、お客様の責任になりません。",
            FoodC_education__3_ltNM: "（3） 配達員の手配ができないなどプラットフォーム側の原因、または外部の原因により注文がキャンセルされた場合",
            "soda-c-i18n---延迟送达%s分钟以上": "配達遅延%s分以上",
            FoodC_stores_All_stores_clRv: "すべての店舗",
            FoodC_education_4_Customers_laxR: "4. 配達員が到着してから10分以内にご注文をお受け取り下さい。",
            FoodC_supplement_Modify_Mobile_ZJkT: "携帯電話番号の変更/パスワードの変更/メールアドレスの登録/アカウントの削除を行うには",
            FoodC_dish_XX_YY_opCV: "終了まで",
            "soda-c-i18n---送您1张%s优惠券；": "%sのクーポンを1枚差し上げます。",
            FoodD_problem_I_see_NhGG: "了解しました",
            FoodC_education__1_qvVC: "(1) お客様が時間内に受け取らなかった",
            FoodC_sales_If_the_TsPm: "パッケージにテープや他の密封方法（ホチキスなど）がされていた場合、その止め具合を上記の選択肢から選択してください。この情報は店舗と配達員への事実確認にのみ使用されます。申立の結果には影響しません。",
            "soda-c-i18n---个人中心的“优惠券”": "DiDi Foodアカウントの「クーポン」。",
            FoodOpC_backend_Copy_HxOc: "コピー",
            FoodC_web_Feedback_on_ookM: "現在のところ、Web版では関連する問題のフィードバックに対応していません。携帯電話のアプリで操作してください。ご不便をおかけしまして大変申し訳ございません。ご不明点がございましたらカスタマーセンターにお問い合わせください。",
            FoodC_supplement_Return_wVpv: "戻る",
            "soda-c-i18n---1、超时赔付服务是%s为您免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在中查看。": "1、遅延補填は%sがお客様に提供しているサービスです。ご注文の商品（キャンセルした注文は除く）が予定配達時刻以内に配達されなかった場合、%sよりお詫びとしてクーポンを差し上げます。注文完了後×にてご確認できます。",
            FoodC_sales_Supplementary_information_ihyk: "追加情報",
            FoodC_homepage_Search_for_CiMZ: "お店を探す",
            FoodC_education__2_uVUK: "(2) 店舗の営業時間外、商品の在庫切れ、事故などの原因で店舗または配達員によって注文がキャンセルされた場合。ご注文代金はすべて払い戻しとなります。",
            FoodC_001_This_operation_Dwog: "この操作を行うとカートは削除されます。継続してよろしいですか？",
            FoodC_all_No_reward_ocGJ: "ボーナスはありません",
            FoodD_suspensionpage_In_the_zGEU: "以上",
            FoodC_education_In_order_AZCw: "{{brand_name}}をご利用いただくお客様に、より良いご利用体験を提供するため、受取に関するルールを設定させていただいております。ご注文の受取について問題が発生した場合は、以下のルールに従って対応いたします。",
            FoodC_page_Your_invited_sPpR: "招待されたお友達は{{\t\nproductname_didi_food}}の新規ユーザーであることが必要です。携帯電話番号、デバイス、クレジットカード番号などの決済情報のいずれかが重複している場合、同ーユーザーと見なされます。",
            FoodC_education_Meal_picking_ziun: "受取ルール",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，": "実際の配達時間が予定配達時刻を%sから%s分遅れた場合、",
            FoodC_web_Only_1_ZddK: "1点限り",
            FoodC_page_Rewards_are_dWeY: "ボーナスは【被紹介者】の所在都市に応じて発行されます。",
            FoodC_education_1_Customers_Gpbb: "1. ご注文確定前に受取方法を選択できます。配達員は、お客様が選択した受取方法に従ってお届けします。",
            FoodC_education__2_KZTZ: "(2) 配達員がお客様に連絡したが、連絡がつかなかった",
            FoodC_education_In_the_nIgD: "以下のような注文キャンセルの場合は、お客様の責任となります。",
            FoodC_sales_Condition_of_lnwg: "商品受取時の封の状態（選択してください）",
            FoodC_zhaopin_Recruitment_OZrZ: "採用情報",
            "soda-c-i18n---送您1张%s折扣券；": "%sの割引クーポンを1枚差し上げます。",
            productname_didi_food: "DiDi Food",
            FoodC_education_Platform_Delivery_MJPQ: "DiDi Food配達",
            FoodC_education__1_mJTG: "(1) 店舗がすでに注文受付を確定した場合、「注文キャンセル」機能でキャンセルについて店舗に相談できます。すでに注文引き渡し済みなどの理由で店舗がキャンセルに同意しなかった場合、無料で注文をキャンセルすることはできません。それでも注文をキャンセル、または商品の受取を拒否した場合は発生した費用はすべてお支払いいただきます。",
            FoodC_education_Principles_of_RKEk: "受取時の問題対応の原則",
            FoodC_dish_New_guest_bkGC: "初回注文限定",
            "soda-c-i18n---将赔付给您%s张免配送费券": "遅延補填として%s枚の配達料無料クーポンを差し上げます",
            FoodC_all_You_haven_lSmt: "まだお友達を紹介していません。今すぐ紹介しましょう",
            "soda-c-i18n---当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在": "注文商品（キャンセルした注文は除く）が予定配達時刻以内に配達されなかった場合、%sより一定額のクーポンを差し上げます。注文完了後に次の箇所で確認できます：",
            FoodC_dish_Look_again_fJrp: "いいえ",
            FoodC_remark_Thank_you_ENoY: "{{brand_name}}をご利用いただきありがとうございました",
            "soda-c-i18n---将赔付给您1张%s优惠券": "遅延補填として%sの配達料無料クーポンを1枚差し上げます",
            FoodC_dish_Leaving_LwWJ: "はい",
            FoodC_education__2_KHhl: "(2) プラットフォームの規定時間内に受取地点に到着しなかった、お届け先住所の入力が間違っていた、受取番号が間違っていた、配達員の電話に応答しなかった、正当な理由なく商品の受け取りを拒否した場合は、ご注文代金をお支払いいただきます。",
            FoodC_education_Cancellation_Policy_fxrl: "キャンセルルール",
            FoodC_nonaffiliate_Courier_is_iunG: "配達員がお店に向かっています",
            FoodC_dish_Current_activity_Iyrv: "こちらのキャンペーンはあと{{arrived_time}}で終了します。終了後、初回注文特典スペシャルディッシュはご注文いただけなくなります。",
            FoodC_dish_Purchase_NrCl: "注文",
            FoodC_page_Invite_friends_oGuj: "招待されたお友達が下記3点を満たした場合、 あなたは{{ productname_didi_food}}[クーポン]を獲得できます。 ・お友達が{{ productname_didi_food}}に新規ユーザー登録をする ・初回注文前にあなたが送ったクーポンコードを入力 ・キャンペーン期間内、かつ紹介された日より7日以内に注文を完了する（クーポン利用有無は関係ありません）",
            FoodC_dish_You_will_AXAT: "このページを離れると初回注文特典スペシャルディッシュはご注文いただけなくなります。",
            FoodC_popup_After_closing_ujoW: "ポップアップを閉じると、選択したオプションは保存されません。",
            FoodC_education_If_you_RTIV: "ご注文代金のお支払い完了後にキャンセルされる場合、以下のルールに従って対応いたします。",
            FoodC_education_2_Receiving_gFZl: "2. お届け先住所、連絡先情報を正確に入力してください。",
            "soda-c-i18n---晚间：%s-%s": "夜間：%s-%s",
            FoodC_remark_Enjoy_your_OvmD: "お食事をお楽しみください",
            FoodC_page_The_threshold_yZFq: "クーポンの使用条件および有効期限はクーポンの注意事項をご確認ください。",
            FoodC_education__3_TDsa: "(3) お客様が商品の受取を拒否した",
            FoodC_education_2_If_SoSk: "2. 配達員がプラットフォーム規定に従ってご注文のお届けを完了せず、それにより受取の問題が発生した場合は、まず配達員の責任として対応します。",
            "soda-c-i18n---超时赔付规则说明": "遅延補填規則の説明",
            FoodC_education_5_Cash_zBuY: "5. 現金支払いの場合は、十分な現金をご用意ください。",
            FoodC_referral_Copy_link_kCti: "リンクをコピー",
            FoodC_sidebar_Scan_QR_ONzJ: "携帯電話のカメラでQRコードをスキャンしてください",
            FoodC_education__unk_aOCD: "{{delivery_type}}プラットフォーム規則",
            "soda-c-i18n---将赔付给您1张%s折扣券": "遅延補填として%sの割引クーポンを1枚差し上げます",
            FoodC_sidebar_Use_the_huoZ: "アプリを使って、グルメを楽しもう",
            FoodC_education_1_If_iWDm: "1. お客様が上記のルールに沿ってご注文を受け取らなかったことによって、問題が発生した場合、まずお客様側の責任として対応します。具体的には、次のような場合があります（ただしこれらの例に限りません）。",
            "soda-c-i18n---送您%s张免配送费券；": "%s枚の配達料無料クーポンを差し上げます。",
            FoodC_education_3_If_wduh: "3. 商品の問題、天候の問題など人為的なもの以外の原因で受取の問題が発生した場合は、プラットフォームが責任を負います。",
            FoodC_web_Customer_Service_EBqf: "カスタマーセンター",
            FoodC_sidebar_Update_successfully_cuyI: "更新完了",
            FoodC_education__1_IIfh: "(1) 店舗の注文受付前に、注文詳細ページで「注文キャンセル」機能からキャンセルした場合",
            FoodB_supplement_Network_connection_RVcl: "ネットワークに接続されていません。ネットワークの設定を確認してください",
            FoodC_page_Rewards_will_NhMd: "クーポンは招待されたお友達が条件達成後、48時間以内にアカウントに付与いたします。{{\t\nproductname_didi_food}} → 「お友達紹介クーポン 」→ 「クーポン一覧」にて確認することができます。",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上，": "実際の配達時間が予定配達時刻より%s分以上遅れた場合、",
            FoodC_education_3_Customers_Zoec: "3. 配達員から連絡が取りやすいよう、常に電話がつながる状態にしておいてください。",
            FoodC_details_Refund_Details_sGIk: "払戻詳細"
        }
    },
    81981: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return M
            }
        });
        var n = a(45226)
          , t = a(27594)
          , r = a(33074)
          , i = a(97639)
          , s = a(55915)
          , d = a.n(s)
          , c = a(80381)
          , u = {
            "zh-CN": {
                FoodB_I_Loading_AAAA: "加载中...",
                "已选择": "已选择",
                FoodC_Website_DiDi_FoodDiDi_Search_AAAA: "KEYWORD cerca de mi | Ordena aquí para domicilio"
            },
            "en-US": {
                FoodB_I_Loading_AAAA: "Loading...",
                "您的个人信息": "Your Personal Information",
                "已选择": "Selected",
                FoodC_Website_DiDi_FoodDiDi_Search_AAAA: "KEYWORD cerca de mi | Ordena aquí para domicilio"
            },
            "ja-JP": {
                FoodB_I_Loading_AAAA: "読み込み中...",
                "您的个人信息": "アカウント情報",
                "电话": "携帯電話番号",
                "全部商家": "店舗一覧",
                "到底了": "以上です",
                "更新": "確定",
                "请输入内容": "クーポンコードの入力",
                "提示": "注意",
                "订单": "注文一覧",
                "收货地址": "お届け先",
                "暂停营业": "受付停止中",
                "给骑手小费": "配達員へのチップ",
                "下载滴滴外卖App": "DiDi Foodアプリをダウンロード",
                "关注我们": "フォローお願いします",
                "已选择": "選択済み",
                "选择送餐地址": "お届先を選択してください"
            },
            "es-MX": {
                FoodB_I_Loading_AAAA: "Cargando...",
                FoodC_Website_DiDi_FoodDiDi_Search_AAAA: "KEYWORD cerca de mi | Ordena aquí para domicilio"
            },
            "pt-BR": {
                FoodB_I_Loading_AAAA: "Carregando..."
            },
            "es-419": {
                FoodB_I_Loading_AAAA: "Cargando...",
                FoodC_Website_DiDi_FoodDiDi_Search_AAAA: "KEYWORD cerca de mi | Ordena aquí para domicilio"
            }
        }
          , l = a(36372)
          , p = a(56020)
          , _ = a.n(p)
          , m = a(15649)
          , f = a.n(m)
          , v = a(80910)
          , g = a.n(v)
          , h = a(81115)
          , C = a.n(h)
          , y = a(56594)
          , b = a.n(y)
          , A = a(19158)
          , F = a.n(A)
          , I = {
            "联系我们": "联系我们",
            "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。": "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。",
            "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。": "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。",
            "姓名": "姓名",
            "成为合作餐厅": "成为合作餐厅",
            "公司合作": "公司合作",
            "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。": "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。",
            "一键享美食": "一键享美食",
            "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。": "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。",
            "加入滴滴配送": "加入滴滴配送",
            "特定商取引法": "特定商取引法",
            "下载滴滴外卖App": "下载滴滴外卖App",
            "电话": "电话",
            "快捷订餐": "快捷订餐",
            "关注我们": "关注我们",
            "快速送达": "快速送达",
            "关于滴滴外卖": "关于滴滴外卖",
            "公司信息": "公司信息",
            "成为滴滴骑手": "成为滴滴骑手",
            "成为滴滴商户": "成为滴滴商户",
            "查看详情": "查看详情",
            "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。": "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。",
            "查看更多": "View",
            "更多美味": "更多美味",
            "最新消息": "最新消息",
            "3. 您下单时通过现金支付，如退款申请通过，退款金额将以优惠券的形式退还到您的钱包。": "3. If you paid for your order in cash and are eligible for a refund, your refund will be issued to you in the form of a coupon added to your Wallet.",
            "您的订单还未完成，您可以联系骑手确认当前的具体配送位置。": "You have an open order that hasn’t been delivered yet. If you need to check the current location of your order, please contact the courier.",
            "您所在的地区还未开通服务": "Service not yet available in your area",
            "取消订单进度": "Cancellation Status",
            "4、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "4. Orders that are delayed or cannot be delivered are not eligible for compensation under the following circumstances:",
            "跳过": "跳过",
            "个人中心的“优惠券”": "Account > Coupons.",
            "商家正在备餐": "Store Is Preparing Order",
            "再等等": "再等等",
            "申请信息": "Request Details",
            "骑手正在配送中": "Courier Is on the Way",
            "描述": "Description",
            "5、每位用户每天最多赔付6张优惠券；": "5. Compensation is limited to 6 coupons per customer per day;",
            "无效券": "Invalid Coupons",
            "不使用优惠券": "Don’t Use Coupon",
            "订单": "订单",
            "请上传商品和小票照片": "Please upload supporting photos",
            "订单取消成功": "Order cancelled!",
            "进度详情": "Request Status",
            "使用规则": "Terms of Use",
            "反馈超时": "Feedback Window Expired",
            "(1) 您要求更换收获地址、您提交的地址错误、联系不上您或无人收货、拒收等导致订单超时送达或无法送达的；": "(1) You request a delivery address change, the address you provide is incorrect, we are unable to reach you, no one is present to accept delivery, or you refuse delivery, and any of the above results in a delay or failure to deliver;",
            "暂无优惠券": "No coupons available",
            "联系骑手": "联系骑手",
            "关闭": "Closed",
            "提交": "提交",
            "订单尚未完成": "You Have an Open Order",
            "请选择有问题的商品": "Select an item to report",
            "提交申请": "Request Cancellation",
            "取消": "取消",
            "请选择取消原因以便商家更快帮您处理": "To help the store process your request faster, please select your reason for cancelling",
            "钱包": "钱包",
            "退款金额": "Refund Amount",
            "6、每位用户每天最多赔付6张优惠券；": "6. Compensation is limited to 6 coupons per customer per day;",
            "取消订单": "取消订单",
            "输入兑换码": "Enter promotion code",
            "展开": "Deploy",
            "请您上传所收到的全部商品照片、问题商品细节照片、商品小票照片，这将协助我们更快地处理您的问题。": "To help us process your request faster, please upload photos of the following: all item(s) you received; closeup of the item(s) having a problem; and receipt for the item(s).",
            "更多评价": "More ratings",
            "详细说明": "Details",
            "4、部分时间段下单暂不参加赔付；": "4.Orders placed during certain hours are not eligible for compensation;",
            "提交反馈": "Submit Feedback",
            "帮助中心": "Help",
            "7、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "7. Please note the delivery time reported by your courier. If a courier claims to have delivered an order before you actually receive it, please call %s Customer Service at %s to file a complaint.",
            "6、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "6. Please note the delivery time reported by your courier. If a courier claims to have delivered an order before you actually receive it, please call %s Customer Service at %s to file a complaint.",
            "对处理结果不满意？": "Not satisfied?",
            "2、超时赔付服务由平台为用户提供，用户没有支付任何费用，若订单取消则服务取消。": "2.Coupons are provided to you at no extra charge. However, if you cancel an order, you won’t be able eligible to receive any coupons.",
            "请告诉我们，帮助我们一起改善": "Let us know and help us improve",
            "申请取消原因": "Reason for Cancellation",
            "查看评价": "查看评价",
            "收起": "收起",
            "5、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "5.Orders that are delayed or cannot be delivered are not eligible for compensation under the following circumstances:",
            "优惠券": "Coupons",
            "退款渠道": "Refund Method",
            "(2) 因您的配送地址所在地不允许骑手入内，导致超时送达或无法送达的；": "(2) The address you provide doesn’t permit couriers to enter, and this results in a delay or failure to deliver;",
            "配送费": "配送费",
            "联系客服": "联系客服",
            "联系客服进行申诉": "Contact Customer Service and submit an appeal",
            "确认": "确认",
            "超时赔付规则说明": "Compensation for Late Delivery",
            "已发起取消，等待商家确认": "Cancellation request submitted. Waiting for store to confirm",
            "3、恶劣天气（雨、雪等）暂不参加赔付；": "3. Delays caused by severe weather (rain, snow, etc.) are not eligible for compensation;",
            "兑换优惠": "Redeem Coupon",
            "您为什么取消？": "Why did you cancel?",
            "(3) 其他因您的原因导致骑手超时送达或无法送达的。": "(3) Any other factors attributable to you directly cause a delay or prevent delivery by the courier.",
            "（必填）请填写您的申诉原因": "(Required) Specify your reason to submit appeal",
            "2、部分时间段下单暂不参加赔付；": "2. Orders placed during certain hours are not eligible for compensation;",
            "骑手没有配送我的订单": "Courier didn’t deliver my order",
            "3、您因超时赔付服务获得的优惠券，将发放至您的%s账户，请在": "3.Coupons for late deliveries will be added to your %s account after your order is completed. You can view your coupons by going to ",
            "骑手已到达": "Courier Has Arrived",
            "等待商家接单": "Waiting for Store to Accept",
            "1、超时赔付服务是%s为您免费提供的服务，延迟送达时间及赔付优惠券金额如下：": "1.Compensating you for a late delivery is our way of making things right. Depending on how long the delay is, we’ll issue one or more free coupons to you:",
            "您的订单完成已经超过24小时，无法自助申请，如您有问题可联系客服，给您带来不便深表歉意。": "Since your order was completed more than 24 hours ago, you can no longer make a direct refund request. If you have any questions, please contact Customer Service. We apologize for any inconvenience.",
            "商家拒绝取消申请": "Cancellation request declined by store",
            "联系商家": "联系商家",
            "1. 部分商品退款时，该金额为您申请的商品分摊优惠后总金额，配送费不退还。 2. 全部退款时，您的付款金额将全部退还。如您下单时使用过优惠券，优惠券将退还到您的钱包。": "1. For partial refunds, the refund amount is the total amount for items in your order that you requested a refund for, minus any prorated coupon discounts. Delivery Fee is nonrefundable. 2. For full refund, your entire payment will be refunded in full. If you used any coupons on your order, they will be returned to your Wallet.",
            "中查看": " ",
            "正在寻找骑手": "正在寻找骑手",
            "网络异常，请稍后再试": "Network error, try again later",
            "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用": "Coupon usage and validity period details are displayed on the coupon. Coupons cannot be used after the period of validity ",
            "将优惠分享到": "Share Promotion to",
            "单笔订单金额满足优惠券使用门槛金额时方可使用，单笔订单只能使用一张优惠券，使用优惠后，如订单金额超出部分需用户自行支付": "A coupon can be used when an order meets the coupon's usage threshold amount. Only one coupon can be used per order. Any amount in excess of the coupon's value must be paid by the customer",
            "规则详情": "Detailed Rules",
            "您邀请的好友需通过%s下单，通过其他渠道下单不发放邀请奖励": "The friend you invite must make an order via the %s. Orders made through other channels will not fulfill the requirement to receive an invite reward",
            "待入账": "Pending",
            "活动时间": "Promotion Time",
            "添加信用卡/借记卡": "添加信用卡/借记卡",
            "券包": "Coupon Package",
            "兑换成功": "兑换成功",
            "支付方式": "支付方式",
            "奖励会在邀请成功后的48小时内发放入您的账号，您可在%s-钱包-券中查看": "Rewards will be sent to your account within 48 hours after a successful invite. To view them, open your %s > Wallet > Coupons",
            "复制成功": "Copied",
            "免配送费": "免配送费",
            "支付": "支付",
            "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任": "Any rules violation or attempt to cash in a coupon may result in a deduction of the amount in question or account suspension. Those in violation may also be held legally accountable",
            "重试": "重试",
            "本优惠活动仅限%s[在线支付]的订单享受，不可提现转赠": "This promotion is only available for %s [online payment] orders. It cannot be transferred or redeemed for cash",
            "通过SNS邀请": "Share via Social Media",
            "分钟": "Min",
            "请选择支付方式": "请选择支付方式",
            "我的奖励": "My Rewards",
            "待入账奖励": "Pending Rewards",
            "卡类型": "Card Type",
            "您邀请的好友必须是%s新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户": "The friend you invite must be a new %s customer. Each person can only get a “New Customer First Order Discount” one time. The same phone number, same device, and same payment account are all considered to be the same customer",
            "收餐人手机号与领取券时输入的手机号和账号注册手机号必须为同一号码": "The phone number of the order recipient, the number entered upon claiming the coupon, and the number used to register the account must be the same ",
            "已过期": "已过期",
            "本优惠活动仅限[%s]开通%s区域": "This promotion is only available in areas in [%s] where %s is available",
            "确定": "确定",
            "已获得奖励": "Earned Rewards",
            "条款和条件": "Terms & Conditions",
            "关于本活动的任何问题，请联系%s客服": "For any questions regarding this promotion, contact %s customer service at ",
            "邀请好友成为%s新用户，好友领取您送出的红包，并在活动时间截止前完成订单且无退款，无论是否使用领取的红包下单，您均可获得%s[优惠券]奖励": "Invite a friend to become a new %s customer so they can claim a coupon sent from you. If the friend makes an order before the promotion deadline and does not refund the order, no matter if they use your coupon to place the order, you may receive %s [Coupons] Rewards",
            "登录": "登录",
            "随时随地\\n享受\\n美好食物": "随时随地\\n享受\\n美好食物",
            "未找到匹配地址，请尝试搜索。": "未找到匹配地址，请尝试搜索。",
            "网络异常": "网络异常",
            "请检查网络连接": "请检查网络连接",
            "试试减少筛选条件": "试试减少筛选条件",
            "下单": "下单",
            "更新": "更新",
            "退出登录": "退出登录",
            "提示": "提示",
            "确定要清除缓存吗？": "确定要清除缓存吗？",
            "确认退出吗？": "确认退出吗？",
            "注销": "注销",
            "收货地址": "收货地址",
            "更多": "更多",
            "查看全部": "查看全部",
            "寻找餐厅和美食": "寻找餐厅和美食",
            "小费": "小费",
            "券": "券",
            "商家券": "商家券",
            "地址": "地址",
            "查看订单详情": "查看订单详情",
            "您有一个相同的订单正在处理中，请避免重复下单。": "您有一个相同的订单正在处理中，请避免重复下单。",
            "查看当前订单": "查看当前订单",
            "您对商家满意吗？": "您对商家满意吗？",
            "您对骑手满意吗？": "您对骑手满意吗？",
            "商家评价": "商家评价",
            "骑手评价": "骑手评价",
            "未评价": "未评价",
            "退出页面后，当前评价会全部丢失，确认退出吗？": "退出页面后，当前评价会全部丢失，确认退出吗？",
            "输入地址": "输入地址",
            "家": "家",
            "公司": "公司",
            "设为常用地点": "设为常用地点",
            "名字": "名字",
            "姓氏": "姓氏",
            "电话号码": "电话号码",
            "请输入名字": "请输入名字",
            "请输入姓氏": "请输入姓氏",
            "请输入电话号码": "请输入电话号码",
            "已售罄": "已售罄",
            "添加": "添加",
            "必选": "必选",
            "休息中": "休息中",
            "开始营业%s": "开始营业%s",
            "超出配送范围": "超出配送范围",
            "营业中": "营业中",
            "活动": "活动",
            "营业时间": "营业时间",
            "商家联系方式": "商家联系方式",
            "法规": "法规",
            "暂停配送": "暂停配送",
            "配送方式": "配送方式",
            "商家自配送": "商家自配送",
            "输入备注信息": "输入备注信息",
            "我的订单": "我的订单",
            "暂无订单": "暂无订单",
            "查看购物车": "查看购物车",
            "修改取餐人": "修改取餐人",
            "已购菜品": "已购菜品",
            "总计": "总计",
            "支付方式选择": "支付方式选择",
            "公司/公寓名称": "公司/公寓名称",
            "楼层/门牌号": "楼层/门牌号",
            "选择送餐地址": "选择送餐地址",
            "热门搜索": "热门搜索",
            "最近搜过": "最近搜过",
            "抱歉，未找到任何结果": "抱歉，未找到任何结果",
            "个人资料": "个人资料",
            "编辑": "编辑",
            "帮助": "帮助",
            "邀请好友": "邀请好友",
            "我的收藏": "我的收藏",
            "使用条款及隐私政策": "使用条款及隐私政策",
            "网络或系统错误，请稍后重试。": "网络或系统错误，请稍后重试。",
            "为保护隐私，他人无法看到您的真实电话号码": "为保护隐私，他人无法看到您的真实电话号码",
            "将使用以下号码加密呼出": "将使用以下号码加密呼出",
            "呼叫": "呼叫",
            "订单跟踪": "订单跟踪",
            "重置": "重置",
            "进行中的订单": "进行中的订单",
            "确定删除地址吗？": "确定删除地址吗？",
            "不能删除这个地址": "不能删除这个地址",
            "请重试": "请重试",
            "多买多赠": "多买多赠",
            "礼物": "礼物",
            "您收到了订单了吗？": "您收到了订单了吗？",
            "每份": "每份",
            "可定制": "可定制",
            "操作太快啦，请稍后尝试": "操作太快啦，请稍后尝试",
            "请添加地址": "请添加地址",
            "补充详细地址信息": "补充详细地址信息",
            "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置": "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置",
            "去添加": "去添加",
            "忽略": "忽略",
            "给骑手小费%s": "给骑手小费%s",
            "购物车": "购物车",
            "去结算": "去结算",
            "抱歉，您最多可加购15个菜品": "抱歉，您最多可加购15个菜品",
            "给配送员的备注": "给配送员的备注",
            "最多选择%d个": "最多选择%d个",
            "选择%d个": "选择%d个",
            "已获得%d个赠品": "已获得%d个赠品"
        }
          , E = {
            "联系我们": "Contact us",
            "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。": "Simple to use interface making ordering easy and quick. DiDi Food supports multiple payment methods for convenient purchases. Have your next meal delivered straight to your door.",
            "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。": "DiDi Food offers a wide variety of restaurants and food options. Order your next meal from familiar favorites or discover new dishes. The city is your menu.",
            "姓名": "Name",
            "成为合作餐厅": "Open a store on DiDi Food",
            "公司合作": "Partner with Us",
            "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。": "Partner with DiDi Food to easily attract more customers and take your business to the next level.",
            "一键享美食": "The food you crave is just one click away.",
            "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。": "Join DiDi Food’s Delivery Team and deliver orders with your scooter or bike. Freely choose your own hours and earn a variety of rewards and benefits. High earnings and returns!",
            "加入滴滴配送": "Join DiDi Food’s Delivery Team",
            "特定商取引法": "Notification",
            "下载滴滴外卖App": "Download the DiDi Food App.",
            "电话": "Phone",
            "快捷订餐": "Hassle-Free Ordering",
            "关注我们": "Follow DiDi Food",
            "快速送达": "Express Delivery",
            "关于滴滴外卖": "About DiDi Food",
            "公司信息": "Company Information",
            "成为滴滴骑手": "Become a DiDi Food Courier",
            "成为滴滴商户": "Become a DiDi Store",
            "查看详情": "View details",
            "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。": "Professional delivery teams and equipment ensure that every order is delivered quickly and in tip-top shape.",
            "查看更多": "View",
            "更多美味": "Extensive Selection",
            "最新消息": "Press",
            "3. 您下单时通过现金支付，如退款申请通过，退款金额将以优惠券的形式退还到您的钱包。": "3. If you paid for your order in cash and are eligible for a refund, your refund will be issued to you in the form of a coupon added to your Wallet.",
            "您的订单还未完成，您可以联系骑手确认当前的具体配送位置。": "You have an open order that hasn’t been delivered yet. If you need to check the current location of your order, please contact the courier.",
            "您所在的地区还未开通服务": "Service not yet available in your area",
            "取消订单进度": "Cancellation Status",
            "4、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "4. Orders that are delayed or cannot be delivered are not eligible for compensation under the following circumstances:",
            "跳过": "Skip",
            "个人中心的“优惠券”": "Account > Coupons.",
            "商家正在备餐": "Store Is Preparing Order",
            "再等等": "Not Now",
            "申请信息": "Request Details",
            "骑手正在配送中": "Courier Is on the Way",
            "描述": "Description",
            "5、每位用户每天最多赔付6张优惠券；": "5. Compensation is limited to 6 coupons per customer per day;",
            "无效券": "Invalid Coupons",
            "不使用优惠券": "Don’t Use Coupon",
            "订单": "Orders",
            "请上传商品和小票照片": "Please upload supporting photos",
            "订单取消成功": "Order cancelled!",
            "进度详情": "Request Status",
            "使用规则": "Terms of Use",
            "反馈超时": "Feedback Window Expired",
            "(1) 您要求更换收获地址、您提交的地址错误、联系不上您或无人收货、拒收等导致订单超时送达或无法送达的；": "(1) You request a delivery address change, the address you provide is incorrect, we are unable to reach you, no one is present to accept delivery, or you refuse delivery, and any of the above results in a delay or failure to deliver;",
            "暂无优惠券": "No coupons available",
            "联系骑手": "Contact Courier",
            "关闭": "Closed",
            "提交": "SUBMIT",
            "订单尚未完成": "You Have an Open Order",
            "请选择有问题的商品": "Select an item to report",
            "提交申请": "Request Cancellation",
            "取消": "Cancel",
            "请选择取消原因以便商家更快帮您处理": "To help the store process your request faster, please select your reason for cancelling",
            "钱包": "Wallet",
            "退款金额": "Refund Amount",
            "6、每位用户每天最多赔付6张优惠券；": "6. Compensation is limited to 6 coupons per customer per day;",
            "取消订单": "Cancel Order",
            "输入兑换码": "Enter promotion code",
            "展开": "Deploy",
            "请您上传所收到的全部商品照片、问题商品细节照片、商品小票照片，这将协助我们更快地处理您的问题。": "To help us process your request faster, please upload photos of the following: all item(s) you received; closeup of the item(s) having a problem; and receipt for the item(s).",
            "更多评价": "More ratings",
            "详细说明": "Details",
            "4、部分时间段下单暂不参加赔付；": "4.Orders placed during certain hours are not eligible for compensation;",
            "提交反馈": "Submit Feedback",
            "帮助中心": "Help",
            "7、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "7. Please note the delivery time reported by your courier. If a courier claims to have delivered an order before you actually receive it, please call %s Customer Service at %s to file a complaint.",
            "6、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "6. Please note the delivery time reported by your courier. If a courier claims to have delivered an order before you actually receive it, please call %s Customer Service at %s to file a complaint.",
            "对处理结果不满意？": "Not satisfied?",
            "2、超时赔付服务由平台为用户提供，用户没有支付任何费用，若订单取消则服务取消。": "2.Coupons are provided to you at no extra charge. However, if you cancel an order, you won’t be able eligible to receive any coupons.",
            "请告诉我们，帮助我们一起改善": "Let us know and help us improve",
            "申请取消原因": "Reason for Cancellation",
            "查看评价": "View ratings",
            "收起": "Collapse",
            "5、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "5.Orders that are delayed or cannot be delivered are not eligible for compensation under the following circumstances:",
            "优惠券": "Coupons",
            "退款渠道": "Refund Method",
            "(2) 因您的配送地址所在地不允许骑手入内，导致超时送达或无法送达的；": "(2) The address you provide doesn’t permit couriers to enter, and this results in a delay or failure to deliver;",
            "配送费": "Delivery Fee",
            "联系客服": "Contact Customer Service",
            "联系客服进行申诉": "Contact Customer Service and submit an appeal",
            "确认": "Confirm",
            "超时赔付规则说明": "Compensation for Late Delivery",
            "已发起取消，等待商家确认": "Cancellation request submitted. Waiting for store to confirm",
            "3、恶劣天气（雨、雪等）暂不参加赔付；": "3. Delays caused by severe weather (rain, snow, etc.) are not eligible for compensation;",
            "兑换优惠": "Redeem Coupon",
            "您为什么取消？": "Why did you cancel?",
            "(3) 其他因您的原因导致骑手超时送达或无法送达的。": "(3) Any other factors attributable to you directly cause a delay or prevent delivery by the courier.",
            "（必填）请填写您的申诉原因": "(Required) Specify your reason to submit appeal",
            "2、部分时间段下单暂不参加赔付；": "2. Orders placed during certain hours are not eligible for compensation;",
            "骑手没有配送我的订单": "Courier didn’t deliver my order",
            "3、您因超时赔付服务获得的优惠券，将发放至您的%s账户，请在": "3.Coupons for late deliveries will be added to your %s account after your order is completed. You can view your coupons by going to ",
            "骑手已到达": "Courier Has Arrived",
            "等待商家接单": "Waiting for Store to Accept",
            "1、超时赔付服务是%s为您免费提供的服务，延迟送达时间及赔付优惠券金额如下：": "1.Compensating you for a late delivery is our way of making things right. Depending on how long the delay is, we’ll issue one or more free coupons to you:",
            "您的订单完成已经超过24小时，无法自助申请，如您有问题可联系客服，给您带来不便深表歉意。": "Since your order was completed more than 24 hours ago, you can no longer make a direct refund request. If you have any questions, please contact Customer Service. We apologize for any inconvenience.",
            "商家拒绝取消申请": "Cancellation request declined by store",
            "联系商家": "Contact Store",
            "1. 部分商品退款时，该金额为您申请的商品分摊优惠后总金额，配送费不退还。 2. 全部退款时，您的付款金额将全部退还。如您下单时使用过优惠券，优惠券将退还到您的钱包。": "1. For partial refunds, the refund amount is the total amount for items in your order that you requested a refund for, minus any prorated coupon discounts. Delivery Fee is nonrefundable. 2. For full refund, your entire payment will be refunded in full. If you used any coupons on your order, they will be returned to your Wallet.",
            "中查看": " ",
            "正在寻找骑手": "Finding a courier",
            "网络异常，请稍后再试": "Network error, try again later",
            "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用": "Coupon usage and validity period details are displayed on the coupon. Coupons cannot be used after the period of validity ",
            "将优惠分享到": "Share Promotion to",
            "登录": "Sign In",
            "单笔订单金额满足优惠券使用门槛金额时方可使用，单笔订单只能使用一张优惠券，使用优惠后，如订单金额超出部分需用户自行支付": "A coupon can be used when an order meets the coupon's usage threshold amount. Only one coupon can be used per order. Any amount in excess of the coupon's value must be paid by the customer",
            "规则详情": "Detailed Rules",
            "您邀请的好友需通过%s下单，通过其他渠道下单不发放邀请奖励": "The friend you invite must make an order via the %s. Orders made through other channels will not fulfill the requirement to receive an invite reward",
            "待入账": "Pending",
            "活动时间": "Promotion Time",
            "添加信用卡/借记卡": "Add Credit/Debit Card",
            "券包": "Coupon Package",
            "兑换成功": "Coupon redeemed",
            "支付方式": "Payment Method",
            "奖励会在邀请成功后的48小时内发放入您的账号，您可在%s-钱包-券中查看": "Rewards will be sent to your account within 48 hours after a successful invite. To view them, open your %s > Wallet > Coupons",
            "复制成功": "Copied",
            "免配送费": "Free Delivery",
            "支付": "Pay",
            "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任": "Any rules violation or attempt to cash in a coupon may result in a deduction of the amount in question or account suspension. Those in violation may also be held legally accountable",
            "重试": "Try Again",
            "本优惠活动仅限%s[在线支付]的订单享受，不可提现转赠": "This promotion is only available for %s [online payment] orders. It cannot be transferred or redeemed for cash",
            "通过SNS邀请": "Share via Social Media",
            "分钟": "Min",
            "请选择支付方式": "Select a payment method",
            "我的奖励": "My Rewards",
            "待入账奖励": "Pending Rewards",
            "卡类型": "Card Type",
            "您邀请的好友必须是%s新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户": "The friend you invite must be a new %s customer. Each person can only get a “New Customer First Order Discount” one time. The same phone number, same device, and same payment account are all considered to be the same customer",
            "收餐人手机号与领取券时输入的手机号和账号注册手机号必须为同一号码": "The phone number of the order recipient, the number entered upon claiming the coupon, and the number used to register the account must be the same ",
            "已过期": "Expired",
            "本优惠活动仅限[%s]开通%s区域": "This promotion is only available in areas in [%s] where %s is available",
            "确定": "Confirm",
            "已获得奖励": "Earned Rewards",
            "条款和条件": "Terms & Conditions",
            "关于本活动的任何问题，请联系%s客服": "For any questions regarding this promotion, contact %s customer service at ",
            "邀请好友成为%s新用户，好友领取您送出的红包，并在活动时间截止前完成订单且无退款，无论是否使用领取的红包下单，您均可获得%s[优惠券]奖励": "Invite a friend to become a new %s customer so they can claim a coupon sent from you. If the friend makes an order before the promotion deadline and does not refund the order, no matter if they use your coupon to place the order, you may receive %s [Coupons] Rewards",
            "随时随地\\n享受\\n美好食物": "Enjoy\\ndelicious food\\nanytime\\nanywhere",
            "未找到匹配地址，请尝试搜索。": "No matching addresses found, try search function!",
            "网络异常": "Network Error",
            "请检查网络连接": "Please check your network connection",
            "试试减少筛选条件": "Try using fewer filters",
            "下单": "Place this order",
            "更新": "Update",
            "退出登录": "Sign Out",
            "提示": "Tip",
            "确定要清除缓存吗？": "Clear cache?",
            "确认退出吗？": "Are you sure you want to sign out?",
            "注销": "Delete",
            "收货地址": "Delivery Address",
            "更多": "More",
            "查看全部": "View All",
            "寻找餐厅和美食": "Find restaurants and food",
            "小费": "Tip",
            "券": "Coupons",
            "商家券": "Store Coupons",
            "地址": "Address",
            "查看订单详情": "Order Details",
            "您有一个相同的订单正在处理中，请避免重复下单。": "You already have an identical order in progress, please avoid placing duplicate orders.",
            "查看当前订单": "View the existing order",
            "您对商家满意吗？": "How did this store do?",
            "您对骑手满意吗？": "Were you satisfied with your courier?",
            "商家评价": "Store Rating",
            "骑手评价": "Courier Rating",
            "未评价": "Not rated",
            "退出页面后，当前评价会全部丢失，确认退出吗？": "Are you sure? If you exit now, your rating won’t be saved.",
            "您收到了订单了吗？": "Did you receive your order?",
            "请重试": "Please try again",
            "确定删除地址吗？": "Delete address?",
            "不能删除这个地址": "Unable to Delete",
            "编辑": "Edit",
            "输入地址": "Enter an address",
            "家": "Home",
            "公司": "Office",
            "设为常用地点": "Set as a Favorite Location",
            "名字": "First Name",
            "姓氏": "Last Name(s)",
            "电话号码": "Phone No.",
            "请输入名字": "Enter first name",
            "请输入姓氏": "Enter last name(s)",
            "请输入电话号码": "Enter a phone number",
            "已售罄": "SOLD OUT",
            "添加": "Add",
            "必选": "Required",
            "休息中": "CLOSED",
            "开始营业%s": "Opens at\\n%s",
            "超出配送范围": "Outside delivery range",
            "营业中": "Open",
            "活动": "Promotions",
            "营业时间": "Business Hours",
            "商家联系方式": "Contact Info",
            "法规": "Notification",
            "暂停配送": "Temporarily Unavailable",
            "配送方式": "Delivery Option",
            "商家自配送": "Store Delivery",
            "输入备注信息": "Add Remarks",
            "我的订单": "My Orders",
            "暂无订单": "No orders yet",
            "查看购物车": "View Cart",
            "修改取餐人": "Change recipient",
            "已购菜品": "Items Selected",
            "总计": "Total",
            "支付方式选择": "Select Payment Method",
            "公司/公寓名称": "Company / Apartment Name",
            "楼层/门牌号": "Floor / Apartment No.",
            "选择送餐地址": "Select delivery address",
            "热门搜索": "Popular searches",
            "最近搜过": "Recently searched",
            "抱歉，未找到任何结果": "Sorry, no results found",
            "个人资料": "My profile",
            "帮助": "Help",
            "邀请好友": "Invite Friends",
            "我的收藏": "Favorites",
            "使用条款及隐私政策": "Terms of Use and Privacy Policy",
            "网络或系统错误，请稍后重试。": "Network or system error, please try again later.",
            "为保护隐私，他人无法看到您的真实电话号码": "To protect your privacy, your real phone number will not be visible to others",
            "将使用以下号码加密呼出": "This private number will be used to make your call",
            "呼叫": "Call",
            "进行中的订单": "Ongoing order",
            "订单跟踪": "Order Tracking",
            "重置": "Reset",
            "多买多赠": "Buy More, Get More",
            "礼物": "Freebie",
            "每份": "Each",
            "操作太快啦，请稍后尝试": "Too many attempts. Please try again later",
            "可定制": "Customize",
            "请添加地址": "Add your address",
            "补充详细地址信息": "Add Address Details",
            "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置": "To help the courier find you faster, please specify your building and apartment number.",
            "去添加": "Add Now",
            "忽略": "Skip",
            "购物车": "Cart",
            "去结算": "Check Out",
            "抱歉，您最多可加购15个菜品": "Sorry, you can only add up to 15 items to your cart",
            "给骑手小费%s": "Tip the Courier %s",
            "给配送员的备注": "Notes for the Courier",
            "最多选择%d个": "Limit %d",
            "选择%d个": "Select %d",
            "已获得%d个赠品": "Got %d free items",
            undefined: "(%d)"
        }
          , D = {
            "联系我们": "お問い合わせ",
            "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。": "アプリから、数タップで注文完了。決済もスマホで完結するので、慌てて現金を用意する必要はありません。注文はカンタンに、手軽に。誰にとっても使いやすいアプリを目指しています。",
            "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。": "さまざまなジャンルの飲食店から「今、食べたい料理」をいつでも、どこでも注文。もちろん、おいしいと評判のお店ばかりです。",
            "姓名": "氏名",
            "成为合作餐厅": "加盟店になるには",
            "公司合作": "パートナー向け情報",
            "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。": "DiDi Foodの加盟店になれば、カンタンにオンライン店舗をオープンできます。今までの方法に加えて、新しい収益が見込めます。",
            "一键享美食": "“おいしい”をすぐにお手元へ",
            "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。": "好きな時間に、自転車やバイクで料理を配達するだけ。勤務時間は自由に決められるので、働き方はあなた次第。サポート体制も万全です。",
            "加入滴滴配送": "配達パートナーになるには",
            "特定商取引法": "特定商取引法に基づく表示",
            "下载滴滴外卖App": "DiDi Foodアプリをダウンロードして",
            "电话": "电话",
            "快捷订餐": "マホでカンタン注文",
            "关注我们": "詳細はこちら",
            "快速送达": "スピーディーかつ安全な配達",
            "关于滴滴外卖": "DiDi Foodについて",
            "公司信息": "会社概要",
            "成为滴滴骑手": "配達パートナーになるには",
            "成为滴滴商户": "DiDi Foodに加盟するには",
            "查看详情": "詳細を確認",
            "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。": "DiDi Foodの配達パートナーは、スピードだけでなく「美味しい料理を届けること」を何より大事にしています。レストランで出された料理を、きれいな状態のまま、あなたの元へお届けします。",
            "查看更多": "詳細を見る",
            "更多美味": "バラエティ豊かなフードメニュー",
            "最新消息": "新着情報",
            "3. 您下单时通过现金支付，如退款申请通过，退款金额将以优惠券的形式退还到您的钱包。": "3. 現金・その他決済の場合は払い戻し金額分のクーポンをアカウントに付与いたします。現金での払い戻いはできません。",
            "您的订单还未完成，您可以联系骑手确认当前的具体配送位置。": "ご注文はまだ完了していません。配達員に連絡し現在置を確認してください。",
            "您所在的地区还未开通服务": "お客様の地域では現在ご利用いただけません",
            "取消订单进度": "キャンセル申請状況",
            "4、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "4、以下のお客様都合によって発生した配達遅延や配達不能に関しては補填が適用されません。",
            "跳过": "スキップ",
            "个人中心的“优惠券”": "DiDi Foodアカウントの「クーポン」",
            "商家正在备餐": "調理中です",
            "再等等": "もう少し待つ",
            "申请信息": "申請情報",
            "骑手正在配送中": "配達中です",
            "描述": "詳細",
            "5、每位用户每天最多赔付6张优惠券；": "5、本補填は一日につき最大6枚まで適用いたします。",
            "无效券": "過去のクーポン",
            "不使用优惠券": "クーポンを使用しない",
            "订单": "注文",
            "请上传商品和小票照片": "商品の写真をアップロードしてください",
            "订单取消成功": "注文はキャンセルされました",
            "进度详情": "申請状況の詳細",
            "使用规则": "注意事項",
            "反馈超时": "申請期限が過ぎました",
            "(1) 您要求更换收获地址、您提交的地址错误、联系不上您或无人收货、拒收等导致订单超时送达或无法送达的；": "(1) お届先変更、お届先誤入力、連絡不通、受取人不在、受取拒否などの原因で配達遅延/配達不可となった場合",
            "暂无优惠券": "クーポンはありません",
            "联系骑手": "配達員へ連絡",
            "关闭": "閉じる",
            "提交": "送信",
            "订单尚未完成": "ご注文は完了していません",
            "请选择有问题的商品": "問題のある商品を選択",
            "提交申请": "注文をキャンセル",
            "取消": "キャンセル",
            "请选择取消原因以便商家更快帮您处理": "キャンセル理由を選択すると、店舗がより早く状況確認の上、処理することができます",
            "钱包": "お支払い方法",
            "退款金额": "払い戻し金額",
            "6、每位用户每天最多赔付6张优惠券；": "6、本補填は一日につき最大6枚まで適用いたします。",
            "取消订单": "注文キャンセル",
            "输入兑换码": "クーポンコードの入力",
            "展开": "開く",
            "请您上传所收到的全部商品照片、问题商品细节照片、商品小票照片，这将协助我们更快地处理您的问题。": "受取った全商品の画像、問題のある商品の画像、レシートの画像をアップロードしてください。迅速に対応させていただきます。",
            "更多评价": "ここに記入してください",
            "详细说明": "詳細説明",
            "4、部分时间段下单暂不参加赔付；": "4、一部時間帯においては本補填は適用されません。",
            "提交反馈": "フィードバックを送信",
            "帮助中心": "ヘルプセンター",
            "7、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "7、配達完了時間をご確認いただき、実際は予定時間内に配達が完了していないにも関わらず、予定時間内に配達完了となっていた場合、%sのカスタマーセンター%sまでご連絡ください。",
            "6、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "6、配達完了時間をご確認いただき、実際は予定時間内に配達が完了していないにも関わらず、予定時間内に配達完了となっていた場合、%sのカスタマーセンター%sまでご連絡ください。",
            "对处理结果不满意？": "申し立てをしたい場合?",
            "2、超时赔付服务由平台为用户提供，用户没有支付任何费用，若订单取消则服务取消。": "2、遅延補填はDiDi Foodが提供している無料のサービスです。お客様の注文がキャンセルされた場合、遅延補填もキャンセルされます。",
            "请告诉我们，帮助我们一起改善": "お客様よりいただいたフィードバックは、今後のサービス向上のために役立ててまいります。",
            "申请取消原因": "キャンセル理由",
            "查看评价": "評価を見る",
            "收起": "閉じる",
            "5、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "5、以下のお客様のご都合による配達遅延や配達不能に関しては補填が適用されません。",
            "优惠券": "クーポン",
            "退款渠道": "払い戻し方法",
            "(2) 因您的配送地址所在地不允许骑手入内，导致超时送达或无法送达的；": "(2) お届先住所に配達員が立ち入り不可のため、配達遅延/配達不可となった場合",
            "配送费": "配達料金（税込）",
            "联系客服": "お問い合わせ",
            "联系客服进行申诉": "カスタマーセンターにご連絡ください",
            "确认": "確定",
            "超时赔付规则说明": "遅延補填規則の説明",
            "已发起取消，等待商家确认": "キャンセル申請をしました。店舗にて確認中",
            "3、恶劣天气（雨、雪等）暂不参加赔付；": "3、悪天候時（雨や雪など）においては本補填は適用されません。",
            "兑换优惠": "クーポン引換",
            "您为什么取消？": "キャンセル理由はなんですか",
            "(3) 其他因您的原因导致骑手超时送达或无法送达的。": "(3) その他お客様の都合によって、配達遅延/配達不可となった場合",
            "（必填）请填写您的申诉原因": "申立て理由を入力してください（必須）",
            "2、部分时间段下单暂不参加赔付；": "2、一部時間帯においては本補填は適用されません。",
            "骑手没有配送我的订单": "注文は完了しているが、商品を受け取っていない",
            "3、您因超时赔付服务获得的优惠券，将发放至您的%s账户，请在": "3、本補填が発生した場合、お客様の%sアカウントにクーポンを支給いたします。",
            "骑手已到达": "配達員が到着しました",
            "等待商家接单": "お店の注文受付待ちです",
            "1、超时赔付服务是%s为您免费提供的服务，延迟送达时间及赔付优惠券金额如下：": "1、遅延補填は%sがお客様に提供しているサービスです。詳細は以下の通りです。",
            "您的订单完成已经超过24小时，无法自助申请，如您有问题可联系客服，给您带来不便深表歉意。": "注文完了してから24時間を過ぎた場合、払い戻しの申請はできません。ご不明点がございましたらカスタマーセンターまでご連絡ください。",
            "商家拒绝取消申请": "店舗がキャンセル申請を承認しませんでした",
            "联系商家": "店舗へ連絡",
            "1. 部分商品退款时，该金额为您申请的商品分摊优惠后总金额，配送费不退还。 2. 全部退款时，您的付款金额将全部退还。如您下单时使用过优惠券，优惠券将退还到您的钱包。": "1. 注文の一部が払い戻し対象の場合、対象商品に対して割引適用後の実際に支払った金額を払い戻しいたします。配達料金は払い戻し対象外になります。 2. 注文の全てが払い戻し対象の場合、お支払いした金額は全額払い戻しとなります。ご利用したクーポンはアカウントに返還いたします。 ",
            "中查看": "にて確認できます。",
            "正在寻找骑手": "配達員を手配しています",
            "网络异常，请稍后再试": "ネットワークエラー。しばらくしてからもう一度お試しください",
            "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用": "クーポンの使用条件および有効期限はクーポンの注意事項をご確認ください。期限切れのクーポンはご利用できません",
            "将优惠分享到": "クーポンコードをシェア",
            "登录": "ログインする",
            "单笔订单金额满足优惠券使用门槛金额时方可使用，单笔订单只能使用一张优惠券，使用优惠后，如订单金额超出部分需用户自行支付": "一回の注文金額がクーポンの使用条件金額を満たした場合に限りご使用出来ます。一回の注文でご使用できるクーポンは一枚までとなります。なお注文金額がクーポン額より高い場合は差額をお支払い頂く必要があります",
            "规则详情": "規制の詳細",
            "您邀请的好友需通过%s下单，通过其他渠道下单不发放邀请奖励": "招待されたお友達は%sアプリまたはDiDiタクシーアプリのフードタブから注文する必要があります",
            "待入账": "獲得予定",
            "活动时间": "キャンペーン期間",
            "添加信用卡/借记卡": "クレジットカード/デビットカードを追加",
            "券包": "クーポンパック",
            "兑换成功": "引き換えに成功しました",
            "支付方式": "支払方法",
            "奖励会在邀请成功后的48小时内发放入您的账号，您可在%s-钱包-券中查看": "クーポンは招待したお友達が条件達成後、48時間以内にアカウントにお贈りいたします。 %sアプリ → お友達紹介クーポン → クーポン一覧にて確認することができます",
            "复制成功": "コピーしました",
            "免配送费": "配達料金割引",
            "支付": "注文を確定する",
            "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任": "規約違反や不正行為が発見された場合、割引は適用されず、アカウントの閉鎖や法的責任を追及される場合がございます",
            "重试": "再試行",
            "本优惠活动仅限%s[在线支付]的订单享受，不可提现转赠": "本クーポンは%sの[オンライン決済］注文にのみ適用されます。現金への交換および他人への譲渡はできません",
            "通过SNS邀请": "SNSで招待",
            "分钟": "分",
            "请选择支付方式": "支払方法を選択してください",
            "我的奖励": "ボーナス一覧",
            "待入账奖励": "獲得予定",
            "卡类型": "カードタイプ",
            "您邀请的好友必须是%s新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户": "招待されたお友達は%sの新規ユーザーであることが必要です。携帯電話番号、デバイス、クレジットカード番号などの決済情報のいずれかが重複している場合、同ーユーザーと見なされます",
            "收餐人手机号与领取券时输入的手机号和账号注册手机号必须为同一号码": "商品受取人の携帯電話番号、クーポン受け取り時に入力した携帯電話番号、アカウントの登録携帯電話番号が同一の番号である必要があります",
            "已过期": "失効",
            "本优惠活动仅限[%s]开通%s区域": "本キャンペーン適用対象は%sの%sサービスエリアとなります",
            "确定": "確定",
            "已获得奖励": "獲得済み",
            "条款和条件": "利用規約",
            "关于本活动的任何问题，请联系%s客服": "本キャンペーンについては、 %sカスタマーセンターにお問い合わせください。メールアドレス：",
            "邀请好友成为%s新用户，好友领取您送出的红包，并在活动时间截止前完成订单且无退款，无论是否使用领取的红包下单，您均可获得%s[优惠券]奖励": "あなたが招待したお友達が下記3点を満たし場合、 あなたは%s［クーポン］を獲得できます。%s新規ユーザー登録 あなたが送ったクーポン受け取る キャンペーン締め切り前に注文完了（クーポン利用有無は関係ありません）",
            "随时随地\\n享受\\n美好食物": "食べたいもの\\nいつだって",
            "下单": "注文します",
            "个人资料": "アカウント情報",
            "休息中": "受付時間外",
            "券": "クーポン",
            "商家券": "店舗クーポン",
            "修改取餐人": "受取人を選択",
            "已购菜品": "選択済みの商品",
            "公司": "勤務先",
            "名字": "名",
            "呼叫": "発信",
            "已售罄": "完売",
            "地址": "住所",
            "收货地址": "受取住所",
            "姓氏": "姓",
            "帮助": "お問い合わせ",
            "家": "自宅",
            "将使用以下号码加密呼出": "発信電話番号が下記と異なる場合：↓の番号を編集して発信してください",
            "小费": "チップ",
            "必选": "必須",
            "总计": "合計金額（税込）",
            "使用条款及隐私政策": "利用規約とプライバシーポリシー",
            "网络或系统错误，请稍后重试。": "ネットワークエラーもしくはシステムエラーです。しばらくしてからもう一度お試しください",
            "我的订单": "注文一覧",
            "抱歉，未找到任何结果": "申し訳ありません。検索結果はありません",
            "提示": "ヒント",
            "您对商家满意吗？": "お店にはご満足いただけましたか？",
            "您对骑手满意吗？": "配達員にはご満足いただけましたか？",
            "商家评价": "お店への評価",
            "骑手评价": "配達員への評価",
            "未评价": "未評価",
            "退出页面后，当前评价会全部丢失，确认退出吗？": "このページを離れると、入力したデータは保存されません。本当にページを離れますか？",
            "未找到匹配地址，请尝试搜索。": "該当する住所がありません。再度検索してください！",
            "暂无订单": "注文がありません",
            "更多": "もっと見る",
            "更新": "バージョン更新",
            "最近搜过": "検索履歴",
            "寻找餐厅和美食": "お店や料理を検索",
            "查看全部": "すべて見る",
            "查看购物车": "カートを見る",
            "为保护隐私，他人无法看到您的真实电话号码": "ダミー電話番号を適用しました。相手にはあなたの実際の電話番号は表示されません。",
            "注销": "削除",
            "添加": "カートに入れる",
            "输入备注信息": "お店／配達員へのリクエスト",
            "热门搜索": "検索上位",
            "确定要清除缓存吗？": "アプリ内のキャッシュが削除されます。",
            "确认退出吗？": "本当にログアウトしますか？",
            "编辑": "編集",
            "网络异常": "ネットワーク接続エラー",
            "电话号码": "携帯電話番号",
            "商家自配送": "店舗配達",
            "查看订单详情": "注文詳細",
            "订单跟踪": "注文ステータス",
            "设为常用地点": "よく使う住所に設定する",
            "公司/公寓名称": "マンション名・ビル名・表札",
            "楼层/门牌号": "例：101号室／赤い屋根の一軒家です",
            "请输入名字": "名を入力してください",
            "请输入姓氏": "姓を入力してください",
            "请输入电话号码": "電話番号を入力してください",
            "选择送餐地址": "お届先住所を選択してください",
            "超出配送范围": "配達エリア外",
            "输入地址": "住所を入力する",
            "退出登录": "ログアウト",
            "支付方式选择": "支払い方法を選択",
            "邀请好友": "お友達紹介クーポン",
            "我的收藏": "お気に入り",
            "配送方式": "受取方法",
            "开始营业%s": "受付開始\\n%s",
            "营业中": "注文受付中",
            "活动": "イベント",
            "营业时间": "注文受付時間",
            "商家联系方式": "店舗電話番号",
            "法规": "特定商取引法",
            "暂停配送": "配達員が不足中",
            "重置": "クリア",
            "查看当前订单": "既存注文を確認します",
            "您有一个相同的订单正在处理中，请避免重复下单。": "同じ注文が既に進行中ですので、重複注文しないように注意してください。",
            "进行中的订单": '"進行中の注文 "',
            "试试减少筛选条件": "違うフィルターで試してください",
            "请检查网络连接": '"ネットワーク状態を確認してください "',
            "确定删除地址吗？": "住所情報を削除しますか？",
            "不能删除这个地址": "住所情報は削除できません",
            "请重试": "再試行してください",
            "多买多赠": "買えば買うほどお得",
            "礼物": "無料",
            "您收到了订单了吗？": "商品を受け取りましたか？",
            "每份": "1点",
            "操作太快啦，请稍后尝试": "操作が早すぎます。しばらくしてからお試しください",
            "可定制": "カスタマイズ可",
            "请添加地址": "お届け先住所を入力してください",
            "补充详细地址信息": "住所の詳細情報を追加",
            "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置": "建物名や部屋番号などを追加すると、よりスムーズにお届けすることができます。",
            "去添加": "追加する",
            "忽略": "スキップ",
            "抱歉，您最多可加购15个菜品": "大変申し訳ありませんが、追加できる商品は15点までです",
            "购物车": "カート",
            "去结算": "決済へ進む",
            "给骑手小费%s": "配達員へのチップ%s",
            "给配送员的备注": "配達員へのリクエスト",
            "最多选择%d个": "最大%d個まで選択",
            "选择%d个": "%d点選択する",
            "已获得%d个赠品": "無料で%d個追加されます"
        }
          , S = {
            "联系我们": "Entre em contato conosco",
            "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。": "Com nossa interface simples, é fácil e rápido fazer um pedido. A 99Food aceita vários métodos de pagamento para a facilitar as compras. Receba sua próxima refeição diretamente em sua casa.",
            "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。": "A 99Food oferece uma ampla variedade de estabelecimentos e muitas opções de pratos. Peça sua próxima refeição em um de seus restaurantes preferidos ou conheça novos. Todas as opções da cidade em seu cardápio.",
            "姓名": "姓名",
            "成为合作餐厅": "Abrir uma loja na 99Food",
            "公司合作": "Seja nosso parceiro",
            "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。": "Seja um parceiro da DiDi Food para atrair mais clientes e ampliar seus negócios.",
            "一键享美食": "Seu prato predileto a apenas um toque de distância.",
            "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。": "Faça parte da equipe de entrega da 99Food e entregue pedidos com seu patinete ou bicicleta. Você pode escolher seus próprios horários e ter várias recompensas e vantagens, além de ganhos e rendimentos altos.",
            "加入滴滴配送": "Faça parte da equipe de entrega da 99Food",
            "特定商取引法": "特定商取引法",
            "下载滴滴外卖App": "Baixe o aplicativo DiDi Food.",
            "电话": "Telefone",
            "快捷订餐": "Pedidos sem complicação",
            "关注我们": "Siga a DiDi Food",
            "快速送达": "Entrega rápida",
            "关于滴滴外卖": "Sobre a 99Food",
            "公司信息": "Informações da empresa",
            "成为滴滴骑手": "Seja um entregador parceiro 99Food",
            "成为滴滴商户": "Seja uma DiDi Store",
            "查看详情": "Saiba mais",
            "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。": "Equipamentos e equipes de entrega profissionais garantem que todos os pedidos sejam entregues rapidamente e cheguem sempre intactos.",
            "查看更多": "Ver",
            "更多美味": "Variedade de opções",
            "最新消息": "最新消息",
            "3. 您下单时通过现金支付，如退款申请通过，退款金额将以优惠券的形式退还到您的钱包。": "3. Se você pagou seu pedido em dinheiro e está qualificado para receber o reembolso, ele será emitido para você na forma de um cupom adicionado à sua Carteira.",
            "您的订单还未完成，您可以联系骑手确认当前的具体配送位置。": "Você tem um pedido em aberto que ainda não foi entregue. Caso precise verificar a localização atual do pedido, entre em contato com o entregador parceiro.",
            "您所在的地区还未开通服务": "O serviço ainda não está disponível na sua região",
            "取消订单进度": "Status do cancelamento",
            "4、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "4. Os pedidos atrasados ou não entregues não darão direito a compensação nos seguintes casos:",
            "跳过": "Ignorar",
            "个人中心的“优惠券”": "“Conta > Cupons”.",
            "商家正在备餐": "A loja está preparando o pedido",
            "再等等": "Agora não",
            "申请信息": "Detalhes da solicitação",
            "骑手正在配送中": "Entregador parceiro a caminho",
            "描述": "Descrição",
            "5、每位用户每天最多赔付6张优惠券；": "5. A compensação é limitada a 6 cupons por cliente, por dia.",
            "无效券": "Cupons inválidos",
            "不使用优惠券": "Não usar o cupom",
            "订单": "Pedidos",
            "请上传商品和小票照片": "Envie fotos dos itens e o recibo do pedido",
            "订单取消成功": "Pedido cancelado.",
            "进度详情": "Status da solicitação",
            "使用规则": "Termos de uso",
            "反馈超时": "Espaço para solicitação expirado",
            "(1) 您要求更换收获地址、您提交的地址错误、联系不上您或无人收货、拒收等导致订单超时送达或无法送达的；": "(1) Se você solicitar uma mudança no endereço de entrega, se o endereço fornecido estiver incorreto, se não conseguirmos encontrar você, se não houver ninguém para receber o pedido ou se você recusar o recebimento, e qualquer uma dessas situações resultar em atraso ou impossibilidade de entrega.",
            "暂无优惠券": "Nenhum cupom",
            "联系骑手": "Entrar em contato com o entregador",
            "关闭": "Encerrado",
            "提交": "Enviar",
            "订单尚未完成": "Há um pedido em aberto",
            "请选择有问题的商品": "Qual item veio errado?",
            "提交申请": "Solicitar cancelamento",
            "取消": "Cancelar",
            "请选择取消原因以便商家更快帮您处理": "Para que a loja processe sua solicitação mais rápido, selecione o motivo do cancelamento.",
            "钱包": "Carteira",
            "退款金额": "Valor do reembolso",
            "6、每位用户每天最多赔付6张优惠券；": "6. A compensação é limitada a 6 cupons por cliente, por dia.",
            "取消订单": "Cancelar pedido",
            "输入兑换码": "Insira o código promocional",
            "展开": "Ver mais",
            "请您上传所收到的全部商品照片、问题商品细节照片、商品小票照片，这将协助我们更快地处理您的问题。": "Para nos ajudar a processar sua solicitação mais rapidamente, envie fotos de: todos os itens que você recebeu; fotos com foco nos itens com problema; recibo dos itens.",
            "更多评价": "Mais avaliações",
            "详细说明": "Detalhes",
            "4、部分时间段下单暂不参加赔付；": "4. Pedidos realizados durante determinados horários não dão direito a compensação;",
            "提交反馈": "Enviar comentários",
            "帮助中心": "Ajuda",
            "7、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "7. Atente-se ao prazo indicado pelo entregador parceiro. Se um entregador parceiro alegar ter entregue um pedido antes de você recebê-lo, ligue para o Atendimento ao Cliente da %s (%s) para registrar uma reclamação.",
            "6、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "6. Atente-se ao prazo indicado pelo entregador parceiro. Se um entregador parceiro alegar ter entregue um pedido antes de você recebê-lo, ligue para o Atendimento ao Cliente da %s (%s) para registrar uma reclamação",
            "对处理结果不满意？": "Insatisfeito?",
            "2、超时赔付服务由平台为用户提供，用户没有支付任何费用，若订单取消则服务取消。": "2. Os cupons são oferecidos sem custo adicional. Entretanto, se você cancelar um pedido, não terá direito a recebê-los.",
            "请告诉我们，帮助我们一起改善": "Entre em contato e ajude-nos a melhorar",
            "申请取消原因": "Motivo do cancelamento",
            "查看评价": "Ver avaliações",
            "收起": "Ver menos",
            "5、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "5. Os pedidos atrasados ou não entregues não darão direito a compensação nos seguintes casos:",
            "优惠券": "Cupons",
            "退款渠道": "Forma de reembolso",
            "(2) 因您的配送地址所在地不允许骑手入内，导致超时送达或无法送达的；": "(2) Se o endereço que você fornecer não permitir a entrada de entregadores-parceiros e isso resultar em atraso ou impossibilidade de entrega.",
            "配送费": "Taxa de entrega",
            "联系客服": "Entre em contato conosco",
            "联系客服进行申诉": "Contate o Atendimento ao Cliente",
            "确认": "Aprovar",
            "超时赔付规则说明": "Compensação por atraso na entrega",
            "已发起取消，等待商家确认": "Solicitação de cancelamento enviada. Aguardando confirmação da loja.",
            "3、恶劣天气（雨、雪等）暂不参加赔付；": "3. Atrasos causados por mau tempo (chuva, etc.) não dão direito a compensação.",
            "兑换优惠": "Resgatar cupom",
            "您为什么取消？": "Por que você cancelou?",
            "(3) 其他因您的原因导致骑手超时送达或无法送达的。": "(3) Se quaisquer outros fatores atribuíveis diretamente a você causarem um atraso ou impedirem que o entregador parceiro faça a entrega.",
            "（必填）请填写您的申诉原因": "(Obrigatório) Especifique o motivo da reclamação",
            "2、部分时间段下单暂不参加赔付；": "2. Pedidos realizados durante determinados horários não dão direito a compensação;",
            "骑手没有配送我的订单": "O entregador parceiro não entregou meu pedido",
            "3、您因超时赔付服务获得的优惠券，将发放至您的%s账户，请在": "3. Os cupons por entrega atrasada serão adicionados à sua conta da %s após a conclusão do pedido. Você pode vê-los acessando ",
            "骑手已到达": "O entregador parceiro chegou",
            "等待商家接单": "Aguardando confirmação do estabelecimento",
            "1、超时赔付服务是%s为您免费提供的服务，延迟送达时间及赔付优惠券金额如下：": "1. Compensar você por uma entrega atrasada é a nossa maneira de pedir desculpas. Dependendo do tempo de atraso, emitiremos um ou mais cupons gratuitos para você:",
            "您的订单完成已经超过24小时，无法自助申请，如您有问题可联系客服，给您带来不便深表歉意。": "Como seu pedido foi concluído há mais de 24 horas, você não pode mais fazer uma solicitação de reembolso direto. Se houver dúvidas, entre em contato com o Atendimento ao Cliente. Pedimos desculpas por qualquer inconveniente.",
            "商家拒绝取消申请": "Solicitação de cancelamento recusada pela loja",
            "联系商家": "Entrar em contato com o estabelecimento",
            "1. 部分商品退款时，该金额为您申请的商品分摊优惠后总金额，配送费不退还。 2. 全部退款时，您的付款金额将全部退还。如您下单时使用过优惠券，优惠券将退还到您的钱包。": "1. Para reembolsos parciais, o valor será igual ao total dos itens do seu pedido para os quais você solicitou reembolso, menos os descontos de cupom proporcionais. A taxa de entrega não é reembolsável. 2. Para reembolso total, seu pagamento será reembolsado integralmente. Se você usou cupons no seu pedido, eles serão devolvidos à sua Carteira. ",
            "中查看": " ",
            "正在寻找骑手": "Encontrando um entregador",
            "网络异常，请稍后再试": "Erro de conexão, tente novamente mais tarde",
            "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用": "O uso do cupom e os detalhes do período de validade são exibidos no próprio cupom. Não é possível usar cupons após o período de validade ",
            "将优惠分享到": "Compartilhar promoção com",
            "登录": "Entrar",
            "单笔订单金额满足优惠券使用门槛金额时方可使用，单笔订单只能使用一张优惠券，使用优惠后，如订单金额超出部分需用户自行支付": "É possível usar um cupom quando um pedido estiver dentro de seu valor limite. Só é possível usar um cupom por pedido. Qualquer quantia que ultrapasse o valor do cupom deverá ser paga pelo cliente",
            "规则详情": "Regras detalhadas",
            "您邀请的好友需通过%s下单，通过其他渠道下单不发放邀请奖励": "O amigo que você convidar precisa fazer um pedido pelo aplicativo %s. Pedidos feitos por outros canais não atenderão ao requisito para o recebimento de uma recompensa por convite",
            "待入账": "Pendente",
            "活动时间": "Hora da promoção",
            "添加信用卡/借记卡": "Adicionar cartão de débito/crédito",
            "券包": "cupom",
            "兑换成功": "Cupom resgatado",
            "支付方式": "Forma de pagamento",
            "奖励会在邀请成功后的48小时内发放入您的账号，您可在%s-钱包-券中查看": "As recompensas serão enviadas à sua conta em até 48 horas após um convite bem-sucedido. Para vê-las, abra seu aplicativo %s e acesse “Carteira > Cupons”",
            "复制成功": "Copiado",
            "免配送费": "Grátis",
            "支付": "Pagar",
            "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任": "Qualquer violação das regras ou tentativa de descontar um cupom pode resultar na dedução da quantia em questão ou na suspensão da conta. Os responsáveis pela violação também podem ser implicados juridicamente",
            "重试": "Tentar novamente",
            "本优惠活动仅限%s[在线支付]的订单享受，不可提现转赠": "Esta promoção só está disponível para pedidos da %s [pagamento online]. Não é possível transferi-la ou trocá-la por dinheiro",
            "通过SNS邀请": "Compartilhar nas redes sociais",
            "分钟": "Min",
            "请选择支付方式": "Selecione um método de pagamento",
            "我的奖励": "Minhas recompensas",
            "待入账奖励": "Recompensas pendentes",
            "卡类型": "Tipo de cartão",
            "您邀请的好友必须是%s新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户": "O amigo que você convidar precisa ser um cliente novo da %s. Cada pessoa só pode receber um “Desconto de primeiro pedido para cliente novo”. O mesmo número de telefone, o mesmo dispositivo e a mesma conta para pagamento são considerados como o mesmo cliente",
            "收餐人手机号与领取券时输入的手机号和账号注册手机号必须为同一号码": "O número de telefone do destinatário do pedido, o número inserido após a reivindicação do cupom e o número usado para registrar a conta devem ser iguais",
            "已过期": "Expirado",
            "本优惠活动仅限[%s]开通%s区域": "Esta promoção só está disponível em áreas em [%s] onde a %s estiver disponível",
            "确定": "Confirmar",
            "已获得奖励": "Recompensas ganhas",
            "条款和条件": "termos e Condições",
            "关于本活动的任何问题，请联系%s客服": "Se você tiver dúvidas sobre esta promoção, entre em contato com o serviço de Atendimento ao Cliente da %s no número ",
            "邀请好友成为%s新用户，好友领取您送出的红包，并在活动时间截止前完成订单且无退款，无论是否使用领取的红包下单，您均可获得%s[优惠券]奖励": "Convide um amigo para que ele se torne um novo cliente %s e possa resgatar um cupom enviado por você. Se ele fizer um pedido antes do término da promoção e não pedir o reembolso (ele pode usar seu cupom ao fazer o pedido ou não), você pode receber %s [Cupons] Recompensas",
            "随时随地\\n享受\\n美好食物": "Aprecie pratos deliciosos\\na qualquer momento\\ne em qualquer lugar",
            "公司": "Escritório",
            "家": "Casa",
            "设为常用地点": "Definir como uma localização favorita",
            "输入地址": "Insira um endereço",
            "输入备注信息": "Adicionar observações",
            "配送方式": "Opção de entrega",
            "商家自配送": "Entrega da loja",
            "休息中": "FECHADO",
            "开始营业%s": "Abre às \\n%s",
            "营业中": "Aberto",
            "活动": "Promoções",
            "地址": "Endereço",
            "营业时间": "Horário de funcionamento",
            "商家联系方式": "Informações de contato",
            "法规": "Notificação",
            "暂停配送": "Indispon. no momento.",
            "呼叫": "Ligar",
            "将使用以下号码加密呼出": "Este número anônimo será usado para fazer sua ligação",
            "修改取餐人": "Alterar",
            "已购菜品": "Itens Selecionados",
            "名字": "Nome",
            "请输入名字": "Insira o nome",
            "姓氏": "Sobrenome",
            "请输入姓氏": "Insira o sobrenome",
            "电话号码": "Nº de telefone",
            "请输入电话号码": "Insira um nº de telefone",
            "使用条款及隐私政策": "Termos de Uso e Política de Privacidade",
            "下单": "Fazer este pedido",
            "收货地址": "Endereço de entrega",
            "未找到匹配地址，请尝试搜索。": "Nenhum endereço correspondente encontrado. Use a função de pesquisa.",
            "添加": "Adicionar",
            "更多": "Mais",
            "寻找餐厅和美食": "Encontre restaurantes e pratos",
            "查看全部": "Ver tudo",
            "必选": "Obrigatório",
            "已售罄": "ESGOTADO",
            "更新": "Avalie nosso serviço",
            "暂无订单": "Ainda não há nenhum pedido",
            "我的订单": "Meus pedidos",
            "超出配送范围": "Fora da área de entrega",
            "公司/公寓名称": "Número da casa/prédio",
            "楼层/门牌号": "Complemento",
            "选择送餐地址": "Endereço de entrega",
            "支付方式选择": "Selecione a forma de pagamento",
            "总计": "Total",
            "网络异常": "Erro de rede",
            "请检查网络连接": "Verifique sua conexão de rede",
            "试试减少筛选条件": "Tente usar menos filtros",
            "查看订单详情": "Detalhes do pedido",
            "券": "Cupons",
            "商家券": "Coupons da Loja",
            "订单跟踪": "Rastreamento do pedido",
            "小费": "Gorjeta",
            "您有一个相同的订单正在处理中，请避免重复下单。": "Você já tem um pedido exatamente igual em andamento! Tem certeza que você quer duplicar o pedido?",
            "查看当前订单": "Exibir o pedido existente",
            "网络或系统错误，请稍后重试。": "Erro de sistema ou rede. Tente novamente mais tarde.",
            "为保护隐私，他人无法看到您的真实电话号码": "Para proteger sua privacidade, seu número de telefone real não pode ser visto por outras pessoas",
            "编辑": "Editar",
            "个人资料": "Meu perfil",
            "您对商家满意吗？": "Como este estabelecimento se saiu?",
            "您对骑手满意吗？": "Você ficou satisfeito com o entregador parceiro?",
            "商家评价": "Avaliação do estabelecimento",
            "骑手评价": "Avaliação do entregador parceiro",
            "未评价": "Não avaliado",
            "退出页面后，当前评价会全部丢失，确认退出吗？": "Tem certeza? Se sair agora, sua avaliação não será salva.",
            "最近搜过": "Pesquisado recentemente",
            "抱歉，未找到任何结果": "Nenhum resultado encontrado",
            "热门搜索": "Buscas frequentes",
            "退出登录": "Sair",
            "帮助": "Ajuda",
            "邀请好友": "Indique amigos",
            "我的收藏": "Favoritos",
            "查看购物车": "Ver carrinho",
            "确定要清除缓存吗？": "Limpar cache?",
            "提示": "Notificação",
            "确认退出吗？": "Tem certeza de que deseja sair?",
            "注销": "Excluir",
            "重置": "Redefinir",
            "进行中的订单": "Ordens em curso",
            "确定删除地址吗？": "Deletar endereço?",
            "不能删除这个地址": "Impossível deletar",
            "请重试": "Tente de novo",
            "多买多赠": "Compre mais, ganhe mais",
            "礼物": "Brinde",
            "您收到了订单了吗？": "Você recebeu seu pedido?",
            "每份": "cada",
            "操作太快啦，请稍后尝试": "Muitas tentativas. Tente novamente mais tarde.",
            "可定制": "Personalizar",
            "请添加地址": "Adicione seu endereço",
            "补充详细地址信息": "Adicionar detalhes do endereço",
            "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置": "Para que o entregador parceiro encontre você mais rápido, especifique o número do seu prédio e apartamento.",
            "去添加": "Adicionar",
            "忽略": "Pular",
            "给骑手小费%s": "Dar %s de gorjeta ao entregador parceiro",
            "抱歉，您最多可加购15个菜品": "Você só pode adicionar até 15 itens ao seu carrinho",
            "购物车": "Carrinho",
            "去结算": "Ver sacola",
            "给配送员的备注": "Observações para o(a) entregador(a) parceiro(a)",
            "最多选择%d个": "Limite: %d",
            "选择%d个": "Selecionar %d",
            "已获得%d个赠品": "Ganhou %d item(ns) gratuito(s)"
        }
          , w = {
            "联系我们": "Contáctanos",
            "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。": "¿Quieres sushi, una hamburguesa o una pizza? Con DiDi Food pedir es fácil y rápido. ¿No tienes efectivo? No te preocupes, también puedes pagar con tarjeta de crédito. Nuestra prioridad es que recibas la comida directamente en tu puerta.",
            "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。": "En DiDi Food podrás encontrar una gran variedad de restaurantes y tipos de comidas. Tu restaurante favorito está a un clic de distancia.",
            "姓名": "姓名",
            "成为合作餐厅": "Abre una tienda en DiDi Food",
            "公司合作": "Asóciate con nosotros",
            "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。": "Asóciate con DiDi Food para atraer más clientes con facilidad y llevar tu negocio al siguiente nivel.",
            "一键享美食": "La comida que deseas está a unos clics de distancia.",
            "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。": "Únete al equipo de entregas de DiDi Food y entrega pedidos con tu scooter, bici o motocicleta. Puedes elegir libremente las horas, ganar dinero y recompensas.",
            "加入滴滴配送": "Únete al equipo de entregas de DiDi Food",
            "特定商取引法": "特定商取引法",
            "下载滴滴外卖App": "Descarga la app de DiDi Food.",
            "电话": "Enviar",
            "快捷订餐": "Pide sin complicaciones",
            "关注我们": "Sigue a DiDi Food",
            "快速送达": "Entrega express",
            "关于滴滴外卖": "Acerca de DiDi Food",
            "公司信息": "Información de la empresa",
            "成为滴滴骑手": "Hazte repartidor de DiDi Food",
            "成为滴滴商户": "Conviértete en una Tienda DiDi",
            "查看详情": "Conoce más",
            "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。": "Los socios repartidores expertos de DiDi Food garantizan que los pedidos se entreguen rápidamente y en perfectas condiciones.",
            "查看更多": "Ver",
            "更多美味": "Pide de tus restaurantes favoritos",
            "最新消息": "最新消息",
            "3. 您下单时通过现金支付，如退款申请通过，退款金额将以优惠券的形式退还到您的钱包。": "3. Si pagaste en efectivo tu pedido y eres elegible para un reembolso, tu reembolso se enviará en forma de cupón y se agregará a tu Billetera.",
            "您的订单还未完成，您可以联系骑手确认当前的具体配送位置。": "Tienes un pedido abierto que aún no ha sido entregado. Si necesitas conocer la ubicación actual de tu pedido, por favor ponte en contacto con el socio repartidor.",
            "您所在的地区还未开通服务": "Servicio aún no disponible en tu área",
            "取消订单进度": "Estado de la cancelación",
            "4、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "4. Los pedidos demorados o que no puedan entregarse no recibirán compensación en los siguientes casos:",
            "跳过": "Saltar",
            "个人中心的“优惠券”": "Mi Perfil > Cupones",
            "商家正在备餐": "La tienda está preparando el pedido",
            "再等等": "Más tarde",
            "申请信息": "Detalles de la solicitud",
            "骑手正在配送中": "El repartidor está en camino",
            "描述": "Descripción",
            "5、每位用户每天最多赔付6张优惠券；": "5. La compensación se limita a 6 cupones por cliente por día;",
            "无效券": "Cupones vencidos",
            "不使用优惠券": "No usar cupón",
            "订单": "Pedidos",
            "请上传商品和小票照片": "Sube fotos del producto y el recibo del pedido",
            "订单取消成功": "Pedido cancelado",
            "进度详情": "Estado de la solicitud",
            "使用规则": "Términos de uso",
            "反馈超时": "Caducó tiempo de comentarios",
            "(1) 您要求更换收获地址、您提交的地址错误、联系不上您或无人收货、拒收等导致订单超时送达或无法送达的；": "(1) Si has solicitado un cambio de dirección de entrega, la dirección que has proporcionado es incorrecta, no podemos contactarte, no hay nadie para recibir la entrega, o si rechazas la entrega, y cualquiera de los casos anteriores resulta en una demora o imposibilidad de realizar la entrega;",
            "暂无优惠券": "No hay cupones disponibles",
            "联系骑手": "Contactar al repartidor",
            "关闭": "Cerrada",
            "提交": "Enviar",
            "订单尚未完成": "Tienes un pedido pendiente",
            "请选择有问题的商品": "Selecciona el producto",
            "提交申请": "Solicitar cancelación",
            "取消": "Cancelar",
            "请选择取消原因以便商家更快帮您处理": "Para ayudar a la tienda a procesar tu solicitud más rápido, selecciona el motivo de la cancelación",
            "钱包": "Monedero",
            "退款金额": "Monto del reembolso",
            "6、每位用户每天最多赔付6张优惠券；": "6. La compensación se limita a 6 cupones por cliente por día;",
            "取消订单": "Cancelar pedido",
            "输入兑换码": "Ingrese un código promocional",
            "展开": "Ver más (and) Ver menos",
            "请您上传所收到的全部商品照片、问题商品细节照片、商品小票照片，这将协助我们更快地处理您的问题。": "Para ayudarnos a procesar tu solicitud más rápido, sube fotos de lo siguiente: todos los productos recibidos; una foto de cerca del producto con problemas; y recibo del producto.",
            "更多评价": "Más calificaciones",
            "详细说明": "Detalles",
            "4、部分时间段下单暂不参加赔付；": "4.Los pedidos realizados durante determinadas horas no recibirán compensación;",
            "提交反馈": "Enviar comentarios",
            "帮助中心": "Ayuda",
            "7、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "7. Anota el tiempo de entrega informado por tu socio repartidor. Si un socio repartidor reclama que entregó un pedido antes de que lo hayas recibido, llama a Soporte DiDi de %s al %s para presentar un reclamo.",
            "6、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "6. Anota el tiempo de entrega reportado por el socio repartidor. Si un socio repartidor dice que entregó un pedido antes de que lo hayas recibido, por favor llama a Soporte DiDi de %s al %s para presentar una queja.",
            "对处理结果不满意？": "¿Insatisfecho?",
            "2、超时赔付服务由平台为用户提供，用户没有支付任何费用，若订单取消则服务取消。": "2. Te brindamos los cupones sin costo alguno. Sin embargo, si cancelas un pedido, ya no podrás recibir más cupones.",
            "请告诉我们，帮助我们一起改善": "Envíenos sus comentarios y ayúdenos a mejorar",
            "申请取消原因": "Motivo de cancelación",
            "查看评价": "Ver calificaciones",
            "收起": "Reducir",
            "5、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "5.Los pedidos demorados o que no puedan entregarse no recibirán compensación en los siguientes casos:",
            "优惠券": "Cupones",
            "退款渠道": "Método de reembolso",
            "(2) 因您的配送地址所在地不允许骑手入内，导致超时送达或无法送达的；": "(2) La dirección que has proporcionado no permite el ingreso de los repartidores y esto ocasiona una demora o la imposibilidad de realizar la entrega;",
            "配送费": "Tarifa de entrega",
            "联系客服": "Contactar a Servicio a Clientes",
            "联系客服进行申诉": "Contacta a Servicio al Cliente",
            "确认": "Confirmar",
            "超时赔付规则说明": "Compensación por entrega con demora",
            "已发起取消，等待商家确认": "Solicitud de cancelación enviada. Esperando confirmación de la tienda.",
            "3、恶劣天气（雨、雪等）暂不参加赔付；": "3. Las demoras ocasionadas por el mal clima (lluvia, nieve, etc.) no recibirán compensación;",
            "兑换优惠": "Canjear cupón",
            "您为什么取消？": "¿Por qué canceló?",
            "(3) 其他因您的原因导致骑手超时送达或无法送达的。": "(3) Cualquier otro factor atribuible directamente a ti que ocasione una demora o impida la entrega por el repartidor.",
            "（必填）请填写您的申诉原因": "(Obligatorio) Especifica el motivo para solicitar una revisión",
            "2、部分时间段下单暂不参加赔付；": "2. Los pedidos realizados durante determinadas horas no recibirán compensación;",
            "骑手没有配送我的订单": "El socio repartidor no entregó mi pedido",
            "3、您因超时赔付服务获得的优惠券，将发放至您的%s账户，请在": "3. Los cupones por entregas demoradas se agregarán a tu perfil de %s una vez que se complete el pedido. Puedes ver tus cupones en",
            "骑手已到达": "El repartidor llegó",
            "等待商家接单": "En espera que la tienda acepte",
            "1、超时赔付服务是%s为您免费提供的服务，延迟送达时间及赔付优惠券金额如下：": "1.Nuestra manera de remediar las cosas es compensarte por la entrega tardía. Según el tiempo de la demora, te daremos uno o más cupones gratis:",
            "您的订单完成已经超过24小时，无法自助申请，如您有问题可联系客服，给您带来不便深表歉意。": "Como tu pedido finalizó hace más de 24 horas, ya no puedes hacer una solicitud de reembolso directo. Si tienes alguna pregunta, ponte en contacto con Soporte DiDi. Nos disculpamos por cualquier inconveniente.",
            "商家拒绝取消申请": "La tienda rechazó tu solicitud de cancelación",
            "联系商家": "Contactar a la tienda",
            "1. 部分商品退款时，该金额为您申请的商品分摊优惠后总金额，配送费不退还。 2. 全部退款时，您的付款金额将全部退还。如您下单时使用过优惠券，优惠券将退还到您的钱包。": "1. Para los reembolsos parciales, el monto del reembolso corresponde al monto total de los productos de tu pedido para los que solicitaste un reembolso, menos cualquier descuento de cupón prorrateado. La tarifa de entrega no se reembolsa. 2. Para los reembolsos totales, se reembolsará el monto total del pago. Si usaste cupones en tu pedido, éstos regresarán a tu Billetera.",
            "中查看": " ",
            "正在寻找骑手": "Buscando un repartidor",
            "网络异常，请稍后再试": "Error de red; intenta de nuevo más tarde",
            "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用": "Los detalles del uso del cupón y el período de validez se muestran en el cupón. Los cupones no se pueden usar después del período de validez",
            "将优惠分享到": "Compartir promoción a",
            "登录": "Iniciar sesión",
            "单笔订单金额满足优惠券使用门槛金额时方可使用，单笔订单只能使用一张优惠券，使用优惠后，如订单金额超出部分需用户自行支付": "Se puede usar un cupón cuando un pedido alcanza el monto mínimo del cupón. Sólo se puede usar un cupón por pedido. El usuario debe pagar cualquier diferencia del valor del cupón.",
            "规则详情": "Reglas detalladas",
            "您邀请的好友需通过%s下单，通过其他渠道下单不发放邀请奖励": "El amigo que invites debe realizar un pedido mediante %s. Los pedidos realizados por otros canales no cumplirán el requisito para recibir una recompensa por referir.",
            "待入账": "Pendiente",
            "活动时间": "Tiempo de promoción",
            "添加信用卡/借记卡": "Agregar una tarjeta de crédito/débito",
            "券包": "Cupón",
            "兑换成功": "Cupón canjeado",
            "支付方式": "Método de pago",
            "奖励会在邀请成功后的48小时内发放入您的账号，您可在%s-钱包-券中查看": "Las recompensas se enviarán a tu cuenta dentro de las 48 horas siguientes a la invitación. Para visualizarlas, abre la aplicación %s > Monedero > Cupones",
            "复制成功": "Copiado",
            "免配送费": "Entrega gratuita",
            "支付": "Pedir",
            "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任": "Cualquier violación de las reglas o intento de cobro de un cupón puede resultar en la deducción de dicha cantidad o la suspensión de la cuenta. Aquellos que violen las reglas pueden también ser responsables legalmente",
            "重试": "Intentar de nuevo",
            "本优惠活动仅限%s[在线支付]的订单享受，不可提现转赠": "Esta promoción sólo está disponible para pedidos [pago en línea] de %s. No se puede transferir o canjear por efectivo",
            "通过SNS邀请": "Compartir en redes sociales",
            "分钟": "Min",
            "请选择支付方式": "Selecciona un método de pago",
            "我的奖励": "Mis recompensas",
            "待入账奖励": "Recompensas pendientes",
            "卡类型": "Tipo de tarjeta",
            "您邀请的好友必须是%s新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户": "El amigo que invites debe ser un nuevo usuario de %s. Cada persona sólo puede obtener un descuento por primer pedido de usuario nuevo una sola vez. El mismo número de teléfono, el mismo dispositivo y la misma cuenta de pago se consideran un mismo usuario.",
            "收餐人手机号与领取券时输入的手机号和账号注册手机号必须为同一号码": "El número de teléfono del destinatario del pedido, el número ingresado al canjear el cupón y el número utilizado para registrar la cuenta deben ser el mismo",
            "已过期": "Expirado",
            "本优惠活动仅限[%s]开通%s区域": "Esta promoción sólo está disponible en las zonas en [%s] donde %s está disponible",
            "确定": "Confirmar",
            "已获得奖励": "Recompensas ganadas",
            "条款和条件": "Términos y Condiciones",
            "关于本活动的任何问题，请联系%s客服": "Para cualquier pregunta respecto a esta promoción, ponte en contacto con Servicio a Clientes de %s al ",
            "邀请好友成为%s新用户，好友领取您送出的红包，并在活动时间截止前完成订单且无退款，无论是否使用领取的红包下单，您均可获得%s[优惠券]奖励": "Invita a un amigo a ser un nuevo usuario de %s para que utilice un cupón enviado por ti. Si tu amigo realiza un pedido antes del plazo de la promoción y no devuelve el pedido, no importa si usa el cupón para realizar el pedido, podrás recibir %s [Cupones] recompensas",
            "随时随地\\n享受\\n美好食物": "Tus\\nrestaurantes\\nfavoritos\\ndirecto\\na tu puerta",
            "未找到匹配地址，请尝试搜索。": "No se encontraron direcciones que coincidan, prueba la función de búsqueda",
            "网络异常": "Error de red",
            "请检查网络连接": "Comprueba tu conexión a Internet",
            "试试减少筛选条件": "Intenta usar menos filtros",
            "下单": "Hacer este pedido",
            "更新": "Actualizar",
            "退出登录": "Cerrar sesión",
            "提示": "Notificación",
            "确定要清除缓存吗？": "¿Deseas borrar el caché?",
            "确认退出吗？": "¿Estás seguro de que deseas cerrar sesión?",
            "注销": "Eliminar",
            "收货地址": "Dirección de entrega",
            "更多": "Más",
            "查看全部": "Ver todos",
            "寻找餐厅和美食": "Buscar restaurantes o comida",
            "小费": "Agradecimiento",
            "券": "Cupones",
            "商家券": "Cupones de Tienda",
            "地址": "Dirección",
            "查看订单详情": "Detalles del pedido",
            "您有一个相同的订单正在处理中，请避免重复下单。": "Ya tienes un pedido idéntico en curso, evita realizar pedidos repetidos por favor.",
            "查看当前订单": "Ver el pedido existente",
            "您对商家满意吗？": "¿Qué te pareció la tienda?",
            "您对骑手满意吗？": "¿Cómo fue tu experiencia con el repartidor?",
            "商家评价": "Calificación de la tienda",
            "骑手评价": "Calificación del repartidor",
            "未评价": "Sin calificar",
            "退出页面后，当前评价会全部丢失，确认退出吗？": "¿Estás seguro? Si sales ahora, tu calificación no se guardará.",
            "输入地址": "Ingresa una dirección",
            "家": "Casa",
            "公司": "Oficina",
            "设为常用地点": "Marcar como ubicación frecuente",
            "名字": "Nombre",
            "姓氏": "Apellido(s)",
            "电话号码": "Nº de teléfono",
            "请输入名字": "Ingresa nombre",
            "请输入姓氏": "Ingresa apellido(s)",
            "请输入电话号码": "Ingresa el número de teléfono",
            "已售罄": "Agotado",
            "添加": "Agregar",
            "必选": "Obligatorio",
            "休息中": "CERRADA",
            "开始营业%s": "Abre\\n%s",
            "超出配送范围": "Fuera del rango de entrega",
            "营业中": "Abierto",
            "活动": "Promociones",
            "营业时间": "Horario de operación",
            "商家联系方式": "Información de contacto",
            "法规": "Notificación",
            "暂停配送": "No disponible ahora",
            "配送方式": "Opción de entrega",
            "商家自配送": "Entrega de tienda",
            "输入备注信息": "Agregar comentarios",
            "我的订单": "Mis pedidos",
            "暂无订单": "Todavía no hay órdenes",
            "查看购物车": "Ver carrito",
            "修改取餐人": "Cambiar destinatario",
            "已购菜品": "Ítems Seleccionados",
            "总计": "Total",
            "支付方式选择": "Selecciona el método de pago",
            "公司/公寓名称": "Nombre del empresa / departamento",
            "楼层/门牌号": "Piso / Número de la calle",
            "选择送餐地址": "Selecciona una dirección",
            "热门搜索": "Búsquedas populares",
            "最近搜过": "Búsquedas recientes",
            "抱歉，未找到任何结果": "No se encontraron resultados",
            "个人资料": "Mi perfil",
            "编辑": "Editar",
            "帮助": "Ayuda",
            "邀请好友": "Invitar amigos",
            "我的收藏": "Favoritos",
            "使用条款及隐私政策": "Términos de uso y política de privacidad",
            "网络或系统错误，请稍后重试。": "Error de red o del sistema, inténtalo de nuevo más tarde.",
            "为保护隐私，他人无法看到您的真实电话号码": "Por motivos de privacidad, tu número real de teléfono no será visible para otros usuarios",
            "将使用以下号码加密呼出": "Se utilizará este número privado para realizar la llamada",
            "呼叫": "Llamar",
            "订单跟踪": "Seguimiento del pedido",
            "重置": "Restablecer",
            "进行中的订单": "Pedidos en curso",
            "确定删除地址吗？": "¿Eliminar dirección?",
            "不能删除这个地址": "No se puede eliminar.",
            "请重试": "Intenta de nuevo",
            "多买多赠": "Compra más, recibe más",
            "礼物": "Regalo",
            "您收到了订单了吗？": "¿Recibiste tu pedido?",
            "每份": "c/u",
            "操作太快啦，请稍后尝试": "Demasiados intentos. Intenta de nuevo más tarde.",
            "可定制": "Personalizar",
            "请添加地址": "Agrega tu dirección",
            "补充详细地址信息": "Agrega detalles de tu dirección",
            "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置": "Para ayudar a que el repartidor pueda encontrarte más rápido, especifica el número de edificio y apartamento.",
            "去添加": "Agregar ahora",
            "忽略": "Omitir",
            "抱歉，您最多可加购15个菜品": "Lo sentimos, solo puedes agregar hasta 15 productos en tu carro",
            "购物车": "Carrito",
            "去结算": "Pagar",
            "给骑手小费%s": "Darle un agradecimiento al socio repartidor de %s",
            "给配送员的备注": "Notas para el socio repartidor",
            "最多选择%d个": "Límite %d",
            "选择%d个": "Seleccionar %d",
            "已获得%d个赠品": "Recibiste %d productos gratis"
        }
          , P = {
            "联系我们": "Contáctanos",
            "简单操作，快速下单，支付便捷，支持多种方式支付，足不出户享受美食。": "¿Quieres sushi, una hamburguesa o una pizza? Con DiDi Food pedir es fácil y rápido. ¿No tienes efectivo? No te preocupes, también puedes pagar con tarjeta de crédito. Nuestra prioridad es que recibas la comida directamente en tu puerta.",
            "海量餐厅，多样菜品。你可以在熟悉的餐厅订餐，也能在新餐厅发现新美食，探索更多美味。": "En DiDi Food podrás encontrar una gran variedad de restaurantes y tipos de comidas. Tu restaurante favorito está a un clic de distancia.",
            "姓名": "姓名",
            "成为合作餐厅": "Abre una tienda en DiDi Food.",
            "公司合作": "Asóciate con nosotros",
            "成为滴滴外卖合作餐厅，轻松获得更多订单，更多顾客，让生意赚更多。": "Asóciate con DiDi Food para atraer más clientes con facilidad y llevar tu negocio al siguiente nivel.",
            "一键享美食": "La comida que deseas está a unos clics de distancia.",
            "加入滴滴配送团队，大量订单，多种补贴奖励，自由选择上线时间，电动车、自行车都能配送，高收入高回报。": "Únete al equipo de entregas de DiDi Food y entrega pedidos con tu scooter, bici o motocicleta. Puedes elegir libremente las horas, ganar dinero y premios.",
            "加入滴滴配送": "Únete al equipo de entregas de DiDi Food.",
            "特定商取引法": "特定商取引法",
            "下载滴滴外卖App": "Descarga la aplicación de DiDi Food.",
            "电话": "Enviar",
            "快捷订餐": "Pide sin complicaciones",
            "关注我们": "Sigue a DiDi Food.",
            "快速送达": "Entrega rápida",
            "关于滴滴外卖": "Acerca de DiDi Food",
            "公司信息": "Información de la empresa",
            "成为滴滴骑手": "Hazte socio repartidor de DiDi Food",
            "成为滴滴商户": "Conviértete en una tienda DiDi.",
            "查看详情": "Ver detalles",
            "专业的配送团队和配送设备，确保每一份美食以最快的速度完好送达。": "Los socios repartidores expertos de DiDi Food garantizan que los pedidos se entreguen rápidamente y en perfectas condiciones.",
            "查看更多": "Ver",
            "更多美味": "Pide de tus restaurantes favoritos.",
            "最新消息": "最新消息",
            "3. 您下单时通过现金支付，如退款申请通过，退款金额将以优惠券的形式退还到您的钱包。": "3. Si pagaste en efectivo por tu pedido y eres elegible para un reembolso, tu reembolso se enviará en forma de cupón y se agregará a tu Billetera.",
            "您的订单还未完成，您可以联系骑手确认当前的具体配送位置。": "Tienes un pedido abierto que aún no ha sido entregado. Si necesitas conocer la ubicación actual de tu pedido, por favor ponte en contacto con el socio repartidor.",
            "您所在的地区还未开通服务": "Servicio aún no disponible en tu área",
            "取消订单进度": "Estado de la cancelación",
            "4、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "4. Los pedidos con demora o que no puedan ser entregados no recibirán compensación en los siguientes casos:",
            "跳过": "Saltar",
            "个人中心的“优惠券”": "Mi Perfil > Cupones",
            "商家正在备餐": "La tienda está preparando el pedido.",
            "再等等": "Más tarde",
            "申请信息": "Detalles de la solicitud",
            "骑手正在配送中": "El socio repartidor está en camino.",
            "描述": "Descripción",
            "5、每位用户每天最多赔付6张优惠券；": "5. La compensación se limita a 6 cupones por usuario al día;",
            "无效券": "Cupones inválidos",
            "不使用优惠券": "No usar cupón",
            "订单": "Pedidos",
            "请上传商品和小票照片": "Sube fotos del artículo y el recibo del pedido.",
            "订单取消成功": "Pedido cancelado",
            "进度详情": "Estado de la solicitud",
            "使用规则": "Términos de uso",
            "反馈超时": "Venció el tiempo para comentarios.",
            "(1) 您要求更换收获地址、您提交的地址错误、联系不上您或无人收货、拒收等导致订单超时送达或无法送达的；": "(1) Si has solicitado un cambio de dirección de entrega, la dirección que has proporcionado es incorrecta, no podemos contactarte, no hay nadie para recibir la entrega o si rechazas la entrega y cualquiera de los casos anteriores resulta en una demora o imposibilidad de realizar la entrega;",
            "暂无优惠券": "No hay cupones disponibles.",
            "联系骑手": "Contactar al repartidor",
            "关闭": "Cerrada",
            "提交": "Enviar",
            "订单尚未完成": "Tienes un pedido abierto.",
            "请选择有问题的商品": "Seleccionar el artículo",
            "提交申请": "Solicitar cancelación",
            "取消": "Cancelar",
            "请选择取消原因以便商家更快帮您处理": "Para ayudar a la tienda a procesar tu solicitud más rápido, por favor, selecciona el motivo de la cancelación.",
            "钱包": "Monedero",
            "退款金额": "Monto del reembolso",
            "6、每位用户每天最多赔付6张优惠券；": "6. La compensación se limita a 6 cupones por usuario al día;",
            "取消订单": "Cancelar pedido",
            "输入兑换码": "Ingresa un código promocional.",
            "展开": "Ver más (y) ver menos",
            "请您上传所收到的全部商品照片、问题商品细节照片、商品小票照片，这将协助我们更快地处理您的问题。": "Para ayudarnos a procesar tu solicitud más rápido, sube fotos de lo siguiente: todos los artículos recibidos; una foto de cerca del artículo con daños; y recibo del artículo.",
            "更多评价": "Más calificaciones",
            "详细说明": "Detalles",
            "4、部分时间段下单暂不参加赔付；": "4. Los pedidos realizados durante determinadas horas no recibirán compensación;",
            "提交反馈": "Enviar comentarios",
            "帮助中心": "Ayuda",
            "7、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "7. Anota el tiempo de entrega informado por tu socio repartidor. Si un socio repartidor reclama que entregó un pedido antes de que lo hayas recibido, llama al Soporte DiDi de %s al %s para presentar un reclamo.",
            "6、请您对骑手的送达时间进行监督，如遇骑手提前点击送达而实际未能按照约定时间送达的，请您拨打%s客服电话%s进行投诉。": "6. Anota el tiempo de entrega informado por tu socio repartidor. Si un socio repartidor reclama que entregó un pedido antes de que lo hayas recibido, llama al Soporte DiDi de %s al %s para presentar un reclamo.",
            "对处理结果不满意？": "¿Insatisfecho?",
            "2、超时赔付服务由平台为用户提供，用户没有支付任何费用，若订单取消则服务取消。": "2. Te brindamos los cupones sin costo alguno. Sin embargo, si cancelas un pedido, ya no podrás recibir más cupones.",
            "请告诉我们，帮助我们一起改善": "Por favor, envíanos tus comentarios y ayúdanos a mejorar.",
            "申请取消原因": "Motivo de la cancelación",
            "查看评价": "Ver calificaciones",
            "收起": "Collapse",
            "5、以下您方原因导致订单超时送达或无法送达的，将不会获得赔付：": "5. Los pedidos con demora o que no puedan ser entregados no recibirán compensación en los siguientes casos:",
            "优惠券": "Cupones",
            "退款渠道": "Método de reembolso",
            "(2) 因您的配送地址所在地不允许骑手入内，导致超时送达或无法送达的；": "(2) La dirección que has proporcionado no permite el ingreso de los socios repartidores y esto ocasiona una demora o la imposibilidad de realizar la entrega;",
            "配送费": "Tarifa de entrega",
            "联系客服": "Contáctanos",
            "联系客服进行申诉": "Contacta a Soporte DiDi",
            "确认": "Confirmar",
            "超时赔付规则说明": "Compensación por entrega con demora",
            "已发起取消，等待商家确认": "Solicitud de cancelación enviada. Esperando confirmación de la tienda.",
            "3、恶劣天气（雨、雪等）暂不参加赔付；": "3. Las demoras ocasionadas por el mal clima (lluvia, nieve, etc.) no recibirán compensación;",
            "兑换优惠": "Canjear cupón",
            "您为什么取消？": "¿Por qué cancelaste?",
            "(3) 其他因您的原因导致骑手超时送达或无法送达的。": "(3) Cualquier otro factor atribuible directamente a ti que ocasione una demora o impida la entrega por el socio repartidor.",
            "（必填）请填写您的申诉原因": "Por favor, especifica el motivo para solicitar una revisión (obligatorio).",
            "2、部分时间段下单暂不参加赔付；": "2. Los pedidos realizados durante determinadas horas no recibirán compensación;",
            "骑手没有配送我的订单": "El socio repartidor no entregó mi pedido",
            "3、您因超时赔付服务获得的优惠券，将发放至您的%s账户，请在": "3. Los cupones por entregas demoradas se agregarán a tu perfil de %s una vez que se complete el pedido. Puedes ver tus cupones en ",
            "骑手已到达": "El socio repartidor llegó.",
            "等待商家接单": "En espera de que la tienda acepte.",
            "1、超时赔付服务是%s为您免费提供的服务，延迟送达时间及赔付优惠券金额如下：": "1. Nuestra manera de remediar las cosas es compensarte por la entrega demorada. Según el tiempo de la demora, te daremos uno o más cupones gratis:",
            "您的订单完成已经超过24小时，无法自助申请，如您有问题可联系客服，给您带来不便深表歉意。": "Como tu pedido finalizó hace más de 24 horas, ya no puedes hacer una solicitud de reembolso directo. Si tienes alguna pregunta, ponte en contacto con Soporte DiDi. Nos disculpamos por cualquier inconveniente.",
            "商家拒绝取消申请": "La tienda rechazó tu solicitud de cancelación.",
            "联系商家": "Comunícate con la tienda",
            "1. 部分商品退款时，该金额为您申请的商品分摊优惠后总金额，配送费不退还。 2. 全部退款时，您的付款金额将全部退还。如您下单时使用过优惠券，优惠券将退还到您的钱包。": "1. Para los reembolsos parciales, el monto del reembolso corresponde al monto total de los artículos de tu pedido para los que solicitaste un reembolso, menos cualquier descuento de cupón prorrateado. La tarifa de entrega no se reembolsa. 2. Para los reembolsos totales, se reembolsará el monto total del pago. Si usaste cupones en tu pedido, estos serán devueltos a tu Billetera.",
            "正在寻找骑手": "Buscando un repartidor",
            "中查看": " ",
            "网络异常，请稍后再试": "Error de red. Inténtalo más tarde.",
            "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用": "Los detalles del uso del cupón y el periodo de validez se muestran en el cupón. Los cupones no se pueden usar después del periodo de validez.",
            "将优惠分享到": "Compartir promoción a",
            "登录": "Iniciar sesión",
            "单笔订单金额满足优惠券使用门槛金额时方可使用，单笔订单只能使用一张优惠券，使用优惠后，如订单金额超出部分需用户自行支付": "Se puede usar un cupón cuando un pedido alcanza el monto mínimo del cupón. Sólo se puede usar un cupón por pedido. El usuario debe pagar cualquier diferencia del valor del cupón.",
            "规则详情": "Reglas detalladas",
            "您邀请的好友需通过%s下单，通过其他渠道下单不发放邀请奖励": "El amigo que invites debe realizar un pedido mediante %s. Los pedidos realizados por otros canales no cumplirán el requisito para recibir un premio por invitación.",
            "待入账": "Pendiente",
            "活动时间": "Tiempo de promoción",
            "添加信用卡/借记卡": "Agregar una tarjeta de crédito/débito",
            "券包": "Cupón",
            "兑换成功": "Cupón canjeado",
            "支付方式": "Método de pago",
            "奖励会在邀请成功后的48小时内发放入您的账号，您可在%s-钱包-券中查看": "Los premios se enviarán a tu cuenta dentro de las 48 horas siguientes a la invitación. Para visualizarlas, abre la aplicación %s > Billetera > Cupones",
            "复制成功": "Copiado",
            "免配送费": "Entrega gratuita",
            "支付": "Pedir",
            "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任": "Cualquier violación de las reglas o intento de cobro de un cupón puede resultar en la deducción de dicha cantidad o la suspensión de la cuenta. Aquellos que violen las reglas pueden también ser responsables legalmente.",
            "重试": "Intentar de nuevo",
            "本优惠活动仅限%s[在线支付]的订单享受，不可提现转赠": "Esta promoción sólo está disponible para pedidos [con pago en línea] de %s. No se puede transferir o canjear por efectivo.",
            "通过SNS邀请": "Compartir en redes sociales",
            "分钟": "Min",
            "请选择支付方式": "Selecciona un método de pago",
            "我的奖励": "Mis premios",
            "待入账奖励": "Premios pendientes",
            "卡类型": "Tipo de tarjeta",
            "您邀请的好友必须是%s新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户": "El amigo que invites debe ser un nuevo usuario de %s. Cada persona sólo puede obtener un descuento por primer pedido de usuario nuevo una sola vez. El mismo número de teléfono, el mismo dispositivo y la misma cuenta de pago se consideran un mismo usuario.",
            "收餐人手机号与领取券时输入的手机号和账号注册手机号必须为同一号码": "El número de teléfono del destinatario del pedido, el número ingresado al canjear el cupón y el número utilizado para registrar la cuenta deben ser el mismo.",
            "已过期": "Expirado",
            "本优惠活动仅限[%s]开通%s区域": "Esta promoción sólo está disponible en las zonas en [%s] donde %s está disponible.",
            "确定": "Confirmar",
            "已获得奖励": "Premios obtenidos",
            "条款和条件": "Términos y condiciones",
            "关于本活动的任何问题，请联系%s客服": "Para cualquier pregunta respecto a esta promoción, ponte en contacto con Soporte DiDi de %s al ",
            "邀请好友成为%s新用户，好友领取您送出的红包，并在活动时间截止前完成订单且无退款，无论是否使用领取的红包下单，您均可获得%s[优惠券]奖励": "Invita a un amigo a ser un nuevo usuario de %s para que utilice un cupón enviado por ti. Si tu amigo realiza un pedido antes del plazo de la promoción y no devuelve el pedido, no importa si usa el cupón para realizar el pedido, podrás recibir %s [Cupones] premios",
            "试试减少筛选条件": "Intenta usar menos filtros",
            "确定删除地址吗？": "¿Eliminar dirección?",
            "公司": "Oficina",
            "家": "Casa",
            "设为常用地点": "Marcar como ubicación frecuente",
            "编辑": "Editar",
            "输入地址": "Ingresa una dirección",
            "请重试": "Intenta de nuevo",
            "不能删除这个地址": "No se puede eliminar.",
            "给骑手小费%s": "Darle una propina al repartidor de %s",
            "输入备注信息": "Agregar comentarios",
            "配送方式": "Opción de entrega",
            "地址": "Dirección",
            "营业时间": "Horario de operación",
            "商家联系方式": "Información de contacto",
            "法规": "Notificación",
            "活动": "Promociones",
            "营业中": "Abierto",
            "暂停配送": "No disponible ahora",
            "商家自配送": "Entrega de tienda",
            "休息中": "CERRADA",
            "开始营业%s": "Abre\\n%s",
            "超出配送范围": "Fuera del rango de entrega",
            "礼物": "Regalo",
            "呼叫": "Llamar",
            "将使用以下号码加密呼出": "Se utilizará este número privado para realizar la llamada",
            "去添加": "Agregar ahora",
            "添加大楼名称以及门牌号，可以帮助配送员更快找你的送餐位置": "Para ayudar a que el repartidor pueda encontrarte más rápido, especifica el número de edificio y apartamento.",
            "忽略": "Omitir",
            "补充详细地址信息": "Agrega detalles de tu dirección",
            "请添加地址": "Agrega tu dirección",
            "抱歉，您最多可加购15个菜品": "Lo sentimos, solo puedes agregar hasta 15 productos en tu carro",
            "修改取餐人": "Cambiar destinatario",
            "名字": "Nombre",
            "请输入名字": "Ingresa nombre",
            "姓氏": "Apellido(s)",
            "请输入姓氏": "Ingresa apellido(s)",
            "电话号码": "Nº de teléfono",
            "请输入电话号码": "Ingresa el número de teléfono",
            "使用条款及隐私政策": "Términos de uso y política de privacidad",
            "下单": "Hacer este pedido",
            "收货地址": "Dirección de entrega",
            "操作太快啦，请稍后尝试": "Demasiados intentos. Intenta de nuevo más tarde.",
            "已购菜品": "Ítems Seleccionados",
            "未找到匹配地址，请尝试搜索。": "No se encontraron direcciones que coincidan, prueba la función de búsqueda",
            "添加": "Agregar",
            "去结算": "Pagar",
            "每份": "c/u",
            "更多": "Más",
            "寻找餐厅和美食": "Buscar restaurantes o comida",
            "查看全部": "Ver todos",
            "必选": "Obligatorio",
            "已售罄": "Agotado",
            "多买多赠": "Compra más, recibe más",
            "可定制": "Personalizar",
            "更新": "Actualizar",
            "暂无订单": "Todavía no hay pedidos",
            "我的订单": "Mis pedidos",
            "重置": "Restablecer",
            "进行中的订单": "Pedidos en curso",
            "楼层/门牌号": "Piso / Número de la calle",
            "公司/公寓名称": "Nombre del empresa / departamento",
            "选择送餐地址": "Selecciona una dirección",
            "支付方式选择": "Selecciona el método de pago",
            "总计": "Total",
            "网络异常": "Error de red",
            "请检查网络连接": "Comprueba tu conexión a Internet",
            "您有一个相同的订单正在处理中，请避免重复下单。": "Ya tienes un pedido idéntico en curso, evita realizar pedidos repetidos por favor.",
            "查看订单详情": "Detalles de la orden",
            "券": "Cupones",
            "您收到了订单了吗？": "¿Recibiste tu orden?",
            "商家评价": "Calificación de la tienda",
            "退出页面后，当前评价会全部丢失，确认退出吗？": "¿Estás seguro? Si sales ahora, tu calificación no se guardará.",
            "骑手评价": "Calificación del repartidor",
            "未评价": "Sin calificar",
            "您对商家满意吗？": "¿Qué te pareció la tienda?",
            "您对骑手满意吗？": "¿Cómo fue tu experiencia con el repartidor?",
            "订单跟踪": "Seguimiento del pedido",
            "商家券": "Cupones de Tienda",
            "小费": "Propina",
            "查看当前订单": "Ver el pedido existente",
            "网络或系统错误，请稍后重试。": "Error de red o del sistema, inténtalo de nuevo más tarde.",
            "为保护隐私，他人无法看到您的真实电话号码": "Por motivos de privacidad, tu número real de teléfono no será visible para otros usuarios",
            "个人资料": "Mi perfil",
            "最近搜过": "Búsquedas recientes",
            "抱歉，未找到任何结果": "No se encontraron resultados",
            "热门搜索": "Búsquedas populares",
            "退出登录": "Cerrar sesión",
            "我的收藏": "Favoritos",
            "帮助": "Ayuda",
            "邀请好友": "Invitar amigos",
            "随时随地\\n享受\\n美好食物": "Tus\\nrestaurantes\\nfavoritos\\ndirecto\\na tu puerta",
            "购物车": "Carrito",
            "查看购物车": "Ver carrito",
            "确定要清除缓存吗？": "¿Deseas borrar el caché?",
            "提示": "Notificación",
            "确认退出吗？": "¿Estás seguro de que deseas cerrar sesión?",
            "注销": "Eliminar",
            "给配送员的备注": "Notas para el socio repartidor",
            "已获得%d个赠品": "Recibiste %d productos gratis",
            "选择%d个": "Seleccionar %d",
            "最多选择%d个": "Límite %d"
        }
          , L = {
            zhCNExternal: I,
            enUSExternal: E,
            jaJPExternal: D,
            ptBRExternal: S,
            esMXExternal: w,
            es419External: P
        };
        (0,
        c.i18nInit)(a(25382));
        var R = L.zhCNExternal
          , O = L.enUSExternal
          , T = L.jaJPExternal
          , Z = L.ptBRExternal
          , k = L.esMXExternal
          , N = L.es419External;
        Object.assign(_(), R, u["zh-CN"]),
        Object.assign(f(), O, u["en-US"]),
        Object.assign(g(), T, u["ja-JP"]),
        Object.assign(C(), Z, u["pt-BR"]),
        Object.assign(b(), k, u["es-MX"]),
        Object.assign(F(), N, u["es-419"]),
        r["default"].use(i["default"]),
        d().escape = function(e) {
            return e
        }
        ;
        var x = function() {
            function e() {
                (0,
                n.Z)(this, e)
            }
            return (0,
            t.Z)(e, [{
                key: "interpolate",
                value: function(e, o) {
                    return d().render(e, o)
                }
            }]),
            e
        }()
          , M = new i["default"]({
            locale: (0,
            l.o)(),
            formatter: new x,
            messages: {
                "en-US": (0,
                c.i18nGet)(f(), "en-us"),
                "zh-CN": (0,
                c.i18nGet)(_(), "zh-cn"),
                "ja-JP": (0,
                c.i18nGet)(g(), "ja-jp"),
                "pt-BR": (0,
                c.i18nGet)(C(), "pt-br"),
                "es-MX": (0,
                c.i18nGet)(b(), "es-mx"),
                "es-419": (0,
                c.i18nGet)(F(), "es-419")
            }
        })
    },
    81115: function(e) {
        e.exports = {
            "已选择": "Selected",
            FoodC_check_HTib_sWqA: "Enviando pedido",
            FoodC_update_The_expected_ZzFg: "O horário estimado da entrega tem como base o último horário estimado de entrega.",
            FoodC_education__2_jwSo: "(2) Deixar na porta (com uma mensagem)",
            CS_page_Courier_Phone_ghUr: "Nº de telefone do entregador",
            FoodC_Website_At_present_XpFw: "Não foi possível resgatar via web neste momento. Resgate o código da oferta no aplicativo",
            FoodC_web_Application_Progress_UYtG: "Status da solicitação",
            FoodC_001_The_WEB_Iizt: "Não há suporte para pagamentos pelo PayPay pela versão web no momento. Para usar o PayPay, baixe o {{download}}",
            FoodC_page_Upon_discovery_baTq: "O cupom não pode ser trocado ou resgatado em dinheiro. A violação das regras do cupons pode resultar na recuperação do valor e na suspensão do perfil",
            FoodC_homepage_Enter_delivery_IZAu: "Insira o endereço de entrega",
            FoodC_dish_Are_you_TaUN: "Deseja deixar a página da promoção?",
            FoodC_Card2_When_the_sFOa: "Abre às",
            FoodC_education__1_vwgm: "(1) Entregar na porta",
            "soda-c-i18n---早间：%s-%s": "Manhã: %s-%s",
            FoodC_Storefront_iOFy_aaef: "Este estabelecimento não está participando desta oferta",
            "soda-c-i18n---延迟送达%s分钟以上": "Atraso superior a %s minutos",
            FoodC_stores_All_stores_clRv: "Todos os estabelecimentos",
            FoodC_education_4_Customers_laxR: "4. Retire seu pedido em até 10 minutos após a chegada do(a) entregador(a) parceiro(a) ao local de entrega.",
            FoodC_dish_XX_YY_opCV: "Termina em",
            FoodC_education__1_qvVC: "(1) Você não retira seu pedido dentro do prazo",
            "soda-c-i18n---个人中心的“优惠券”": " Conta > Cupons.",
            FoodC_web_Feedback_on_ookM: "O feedback não pode ser enviado usando a versão web neste momento. Para enviar feedback, use o aplicativo. Se tiver alguma dúvida, entre em contato com o Atendimento ao Cliente.",
            FoodC_supplement_Return_wVpv: "Voltar",
            FoodC_optimization_rmLx_bSmk: "Pesquise o endereço de encontro para adicioná-lo",
            "soda-c-i18n---1、超时赔付服务是%s为您免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在中查看。": "1. A compensação por uma entrega atrasada é nossa maneira de pedir desculpas. Caso seu pedido não seja entregue até o horário estimado (exceto por pedidos cancelados), a %s dará a você um ou mais cupons gratuitos. Você pode vê-los após a conclusão do pedido, acessando",
            FoodC_homepage_Search_for_CiMZ: "Encontrar refeições",
            FoodD_suspensionpage_In_the_zGEU: "Sem mais resultados",
            FoodC_progress_Order_canceled_KDSH: "Pedido cancelado",
            FoodC_optimization_RLDn_cLAQ: "Adicionar o endereço de encontro",
            FoodC_optimization_hksX_yevn: "Adicione o endereço de encontro para que possamos entregar seu pedido",
            FoodC_education_Meal_picking_ziun: "Regras de entrega",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，": "Se o seu pedido for entregue de %s a %s minutos após o horário estimado,",
            FoodC_education_1_Customers_Gpbb: "1. O(a) entregador(a) parceiro(a) entregará seu pedido com base na opção selecionada:",
            FoodC_sales_Condition_of_lnwg: "A embalagem estava lacrada? (opcional)",
            "soda-c-i18n---送您1张%s折扣券；": "daremos a você 1 cupom de %s de desconto.",
            productname_didi_food: "99Food",
            FoodC_education__1_mJTG: "(1) Se o estabelecimento já tiver confirmado e aceitado o pedido, você poderá usar o recurso “Cancelar pedido” para entrar em contato com o estabelecimento e solicitar o cancelamento. Se a loja não aceitar a solicitação porque já preparou o pedido ou por outro motivo razoável, você não poderá cancelar o pedido gratuitamente. Caso insista em cancelar ou se recuse a aceitar o pedido, no todo ou em parte, você deverá pagar todas as taxas pertinentes ao pedido.",
            FoodC_Page_tjhz_MdCn: "OK ({{time}})",
            FoodC_education_Principles_of_RKEk: "Regras para resolver conflitos relacionados à entrega",
            "soda-c-i18n---当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在": "Se um pedido não for entregue até o horário estimado (exceto por pedidos cancelados), a %s dará a você um ou mais cupons como pedido de desculpas. Após a conclusão do pedido, você pode vê-los acessando ",
            FoodC_Website_DiDi_FoodDiDi_wtqn: "99Food. Coma bem a qualquer hora, em qualquer lugar",
            "soda-c-i18n---将赔付给您1张%s优惠券": "Você recebe um cupom de %s de desconto",
            FoodC_Storefront_bIgB_uLGp: "Todos os descontos foram resgatados. Tente novamente na próxima vez",
            FoodC_improvement_Rgol_abYw: "Sua solicitação de cancelamento foi enviada e será processada pelo estabelecimento em {{XminYs}}. Agradecemos sua paciência.",
            FoodC_dish_Purchase_NrCl: "Pedir",
            FoodC_page_Invite_friends_oGuj: "Convide um amigo para experimentar a {{\t\nproductname_didi_food}}. Você também receberá um [cupom] de{{\t\nproductname_didi_food}} caso seu amigo faça um pedido completo, sem pedido de reembolso, no prazo de até 14 dias após o recebimento do convite e antes do cupom expirar, mesmo se o cupom não for utilizado no pedido",
            FoodC_popup_After_closing_ujoW: "Se você sair desta página, os itens selecionados não serão salvos",
            FoodC_page__KWIm: "Entendi",
            FoodC_remark_Enjoy_your_OvmD: "Bom apetite!",
            FoodC_optimization_knQx_VpIr: "Adicionar",
            "soda-c-i18n---超时赔付规则说明": "Compensação por atraso na entrega",
            FoodC_education_5_Cash_zBuY: "5. Ao fazer um pedido pago em dinheiro, verifique se você tem a quantia necessária para fazer o pagamento.",
            FoodC_referral_Copy_link_kCti: "Copiar",
            FoodC_sidebar_Scan_QR_ONzJ: "Digitalize com a câmera",
            FoodC_sidebar_Use_the_huoZ: "Instale o app para pedir quando quiser",
            FoodC_education_3_If_wduh: "3. Se um conflito relacionado à entrega não for causado pelo(a) entregador(a) parceiro(a), como um problema do produto ou o mau tempo, assumiremos a responsabilidade",
            FoodC_web_Customer_Service_EBqf: "Atendimento ao Cliente",
            FoodC_sidebar_Update_successfully_cuyI: "Atualizado com sucesso",
            FoodC_education__1_IIfh: "(1) Você cancela antes de o estabelecimento ter aceitado o pedido usando o recurso “Cancelar pedido”, na página Detalhes do pedido.",
            FoodC_details_Refund_Details_sGIk: "Detalhes do reembolso",
            FoodC_page_This_special_fYuo: "Essa promoção é oferecida somente em áreas de {{\t\nactivity_city}} onde {{\t\nproductname_didi_food}} está disponível.",
            FoodC_page_For_any_IWNZ: "Para esclarecer dúvidas sobre essa promoção, entre em contato com o Atendimento ao Cliente em {{contact_email}}",
            FoodC_reasons_Enter_a_Pnzg: "Descreva o problema em detalhes",
            Groceries_1_MhVY_Etfm: "Item alterado",
            Entrega_name_99_Flash_maAd: "99Entrega",
            FoodC_education_Basic_requirements_hIbv: "Regras básicas de entrega para clientes",
            FoodC_202410_ZHQi_kNsP: "Editar",
            FoodC_homepage_Now_place_Kmkm: "Receba refeições diretamente na sua casa",
            FoodC_education_In_order_SRIb: "Esta política de cancelamento foi elaborada para ajudar todos os usuários a terem uma experiência justa e confiável ao usarem o aplicativo {{brand_name}}.",
            FoodC_1_mnqk_AcOb: "Não foi possível copiar",
            FoodC_education__4_QYXm: "(4) Você optou por dinheiro como forma de pagamento e se recusa a pagar na hora de retirar o pedido",
            FoodC_Storefront_Fzba_uHgH: "Não é possível participar",
            FoodC_education_In_the_MKeB: "Você não será responsabilizado por um cancelamento nas seguintes situações:",
            FoodC_education__3_ltNM: "(3) Outros fatores fora do seu controle que causam o cancelamento do pedido, como quando não conseguimos encontrar um(a) entregador(a) parceiro(a) para entregá-lo ou outro problema da nossa parte.",
            FoodC_presentation_DiDi_Delivery_vrwd: "99Entrega",
            FoodC_supplement_Modify_Mobile_ZJkT: "Para modificar seu número de telefone ou senha, adicione um endereço de e-mail ou remova sua conta",
            FoodC_1_dXUH_ThDd: "Ver mais",
            "soda-c-i18n---送您1张%s优惠券；": "daremos a você 1 cupom de %s de desconto.",
            FoodD_problem_I_see_NhGG: "OK",
            FoodC_sales_If_the_TsPm: "Para nos ajudar a verificar o problema com a loja ou com quem fez a entrega, verifique se o pedido estava lacrado adequadamente.",
            FoodOpC_backend_Copy_HxOc: "Copiar",
            FoodC_Website_The_WEB_pBbW: "Não é possível realizar pagamentos com {{pay_name}} na versão web. Para pagar com {{pay_name}}, baixe nosso aplicativo",
            FoodC_Website_From_shop_Jatv: "Faça um pedido no [nome do estabelecimento] | 99Food",
            FoodC_sales_Supplementary_information_ihyk: "Detalhes adicionais",
            FoodC_202410_hAya_NcZF: "Confirmar ({{countdown}}s)",
            FoodC_education__2_uVUK: "(2) O estabelecimento ao qual você fez o pedido está fechado, um item está esgotado, ocorreu um acidente ou o pedido foi cancelado pelo estabelecimento ou pelo(a) entregador(a) parceiro(a) por outro motivo. Nesse caso, você receberá um reembolso total.",
            FoodC_001_This_operation_Dwog: "Isso removerá todos os itens do seu carrinho. Deseja continuar?",
            FoodC_all_No_reward_ocGJ: "Não há recompensas",
            FoodC_education_In_order_AZCw: "Estas regras de entrega foram elaboradas para ajudar todos os usuários a terem uma experiência justa e confiável ao usarem o aplicativo {{brand_name}}. No caso de um conflito relacionado à entrega, serão aplicadas as regras a seguir",
            FoodC_page_Your_invited_sPpR: "O amigo que você convidou deve ser um cliente novo da {{\t\nproductname_didi_food}}. Descontos no primeiro pedido são limitados a um por cliente (cada cliente deve ter um único número de telefone, dispositivo e conta para pagamento)",
            FoodC_optimization_GUGp_fDxe: "Voltar à página anterior",
            FoodC_web_Only_1_ZddK: "Limite de 1 item",
            FoodC_progress_Order_completed_joIL: "Pedido finalizado",
            FoodC_page_Rewards_are_dWeY: "A recompensa é emitida com base na cidade em que a [pessoa indicada] está localizada",
            FoodC_1_ScPa_MVPN: "Copiado",
            FoodC_education__2_KZTZ: "(2) O(A) entregador(a) parceiro(a) não consegue entrar em contato com você",
            FoodC_education_In_the_nIgD: "Você será responsabilizado por um cancelamento nas seguintes situações:",
            FoodC_zhaopin_Recruitment_OZrZ: "Trabalhe conosco",
            FoodC_education_Platform_Delivery_MJPQ: "Entrega da plataforma",
            FoodC_dish_New_guest_bkGC: "No primeiro pedido",
            "soda-c-i18n---将赔付给您%s张免配送费券": "Você recebe %s cupom de entrega gratuita",
            FoodC_all_You_haven_lSmt: "Você ainda não convidou nenhum amigo. Convide alguém",
            FoodC_dish_Look_again_fJrp: "Agora não",
            FoodC_remark_Thank_you_ENoY: "Obrigada por escolher a {{brand_name}}",
            FoodC_dish_Leaving_LwWJ: "Sair",
            FoodC_rule_14_Up_dovx: "Limite de dois cupons por cliente por dia",
            FoodC_education__2_KHhl: "(2) Se você não chegar ao local da entrega dentro do prazo especificado, informar incorretamente o endereço de entrega ou o número de telefone, recusar uma ligação do(a) entregador(a) parceiro(a) ou, ainda, recusar a entrega, no todo ou em parte, sem um motivo válido, será necessário pagar o pedido.",
            FoodC_education_Cancellation_Policy_fxrl: "Política de cancelamento",
            FoodC_nonaffiliate_Courier_is_iunG: "O entregador parceiro está a caminho do estabelecimento para atender seu pedido",
            FoodC_dish_Current_activity_Iyrv: "Esta promoção termina em {{arrived_time}}. Depois disso, as ofertas para novos usuários estarão indisponíveis",
            FoodC_dish_You_will_AXAT: "Você só receberá ofertas dos restaurantes indicados abaixo.",
            FoodC_education_If_you_RTIV: "Se você pagar por um pedido e depois tiver que cancelar, serão aplicadas as regras a seguir:",
            FoodC_education_2_Receiving_gFZl: "2. Verifique se o endereço de entrega e a forma de contato fornecidos estão corretos.",
            "soda-c-i18n---晚间：%s-%s": "Noite: %s-%s",
            FoodC_page__iyoe: "Mostrar menos",
            FoodC_page_The_threshold_yZFq: "Os limites de uso e os períodos de validade são exibidos nos cupons. Os cupons só podem ser usados durante o período de validade",
            FoodC_education__3_TDsa: "(3) Você se recusa a aceitar o pedido, no todo ou em parte, sem uma justificativa",
            FoodC_education_2_If_SoSk: "2. Se um conflito relacionado à entrega ocorrer porque o(a) entregador(a) parceiro(a) não seguiu nossas regras, poderemos responsabilizá-lo(a)",
            FoodC_202410_FxEp_LCxL: "Pagando",
            Groceries_web__Ovnh: "No momento, os mercados só aparecem no app para celular",
            FoodC_education__unk_aOCD: "{{delivery_type}} Regras do aplicativo",
            "soda-c-i18n---将赔付给您1张%s折扣券": "Você recebe um cupom de %s de desconto",
            FoodC_education_1_If_iWDm: "1. Se você não conseguir cumprir os requisitos acima, poderá ser responsabilizado no caso de um problema relacionado à entrega. Isso inclui, entre outras, as situações em que:",
            "soda-c-i18n---送您%s张免配送费券；": "daremos a você %s cupom de entrega gratuita.",
            FoodB_supplement_Network_connection_RVcl: "Falha na conexão. Verifique suas configurações de rede",
            FoodC_page_Rewards_will_NhMd: "Sua recompensa será adicionada ao seu perfil até 48 horas após uma indicação bem-sucedida. Para ver as recompensas, acesse {{\t\nproductname_didi_food}} > Carteira > Cupons",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上，": "Se o seu pedido for entregue mais de %s minutos após o horário estimado,",
            FoodC_education_3_Customers_Zoec: "3. Mantenha seu telefone acessível durante a entrega para garantir que o(a) entregador(a) parceiro(a) consiga entrar em contato se necessário."
        }
    },
    56020: function(e) {
        e.exports = {
            "已选择": "已选择",
            FoodC_check_HTib_sWqA: "准备下单",
            FoodC_update_The_expected_ZzFg: "预计送达时间以平台预估的最晚预计送达时间为准。",
            FoodC_education__2_jwSo: "（2）放在门口（文字备注）",
            CS_page_Courier_Phone_ghUr: "骑手电话",
            FoodC_issue_zZta_faNi: "当前地址不支持配送，你可以查看其他商家或尝试更新地址",
            FoodC_issue_CGsu_ZmTj: "查看当前商家",
            FoodC_Website_At_present_XpFw: "目前Web站暂未上线兑换功能，请前往App端进行兑换码兑换",
            FoodC_web_Application_Progress_UYtG: "申请进度",
            FoodC_001_The_WEB_Iizt: "WEB版本暂不支持paypay支付，使用paypay支付请下载{{download}} ",
            FoodC_page_Upon_discovery_baTq: "一经发现任何违规、套现行为，将追回相关金额或者封停账号，且依法追究其法律责任",
            FoodC_homepage_Enter_delivery_IZAu: "输入配送地址",
            FoodC_dish_Are_you_TaUN: "确认离开吗？",
            FoodC_Card2_When_the_sFOa: "开店时间",
            FoodC_education__1_vwgm: "（1）送货上门",
            "soda-c-i18n---早间：%s-%s": "早间：%s-%s",
            FoodC_Storefront_iOFy_aaef: "商家暂未参与活动",
            FoodC_location_HkTz_DUJq: "请添加配送地址",
            "soda-c-i18n---延迟送达%s分钟以上": "延迟送达%s分钟以上",
            FoodC_stores_All_stores_clRv: "全部商家",
            FoodC_location_pqYN_uWxV: "刷新",
            FoodC_education_4_Customers_laxR: "4. 顾客需要骑手到户后10分钟内及时取餐；",
            FoodC_dish_XX_YY_opCV: "仅剩",
            FoodC_location_Eiuc_DQbC: "定位失败",
            FoodC_education__1_qvVC: "（1）顾客取餐超时",
            "soda-c-i18n---个人中心的“优惠券”": "个人中心的“优惠券”",
            FoodC_web_Feedback_on_ookM: "网页版暂不支持相关问题的反馈，请您前往手机应用中进行操作。抱歉给您造成了不好的体验，如您仍有疑问，请联系客服帮您解决。",
            FoodC_supplement_Return_wVpv: "返回",
            FoodC_optimization_rmLx_bSmk: "请搜索并添加您的见面地址",
            "soda-c-i18n---1、超时赔付服务是%s为您免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在中查看。": "1. 超时赔付服务是%s为你免费提供的服务，当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给你一定金额的优惠券，订单完成后可以在中查看。",
            FoodC_homepage_Search_for_CiMZ: "搜索美食",
            FoodC_location_tCeb_YIsM: "定位地址",
            FoodD_suspensionpage_In_the_zGEU: "到底了",
            FoodC_progress_Order_canceled_KDSH: "订单已取消",
            FoodC_optimization_RLDn_cLAQ: "请添加见面地址",
            FoodC_optimization_hksX_yevn: "请添加您的见面地址，否则将无法为您正常配送",
            FoodC_education_Meal_picking_ziun: "取餐规则",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，": "订单实际送达时间晚于预计送达时间%s分钟以上、%s分钟以下，",
            Entrega_order__YnnH: "DiDi Entrega Business",
            FoodC_education_1_Customers_Gpbb: "1. 顾客可在下单前选择交餐方式，平台会要求骑手按照顾客所选择的方式进行处理：",
            FoodC_sales_Condition_of_lnwg: "收餐时外包装密封品状态（必填）",
            "soda-c-i18n---送您1张%s折扣券；": "送你1张%s折扣券；",
            productname_didi_food: "滴滴外卖",
            FoodC_education__1_mJTG: "（1）如果商家已确认接单，您可通过‘取消订单‘功能与商家协商申请取消订单；如商家因已出餐等合理理由不同意取消订单，您将不能免费取消订单；如您坚持取消订单或者拒收餐品，则订单相关费用将由您全部承担；",
            FoodC_Page_tjhz_MdCn: "很好（{{time}})",
            FoodC_education_Principles_of_RKEk: "取餐纠纷处理原则",
            FoodC_location_nMly_xmiQ: "无法找到您的位置",
            "soda-c-i18n---当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给您一定金额的优惠券，订单完成后可以在": "当前订单（不含已取消订单）未在预计送达时间内送达，%s将赔付给你一定金额的优惠券，订单完成后可以在",
            FoodC_Website_DiDi_FoodDiDi_wtqn: "DiDi Food|滴滴外卖，随时随地享受美食！",
            "soda-c-i18n---将赔付给您1张%s优惠券": "将赔付给你1张%s优惠券",
            FoodC_Storefront_bIgB_uLGp: "本次优惠已抢光，欢迎下次再来",
            FoodC_improvement_Rgol_abYw: "您已提交取消申请，商家最晚将在{{XminYs}}内处理，请您耐心等待。",
            FoodC_dish_Purchase_NrCl: "购买",
            FoodC_page_Invite_friends_oGuj: "邀请好友成为{{\t\nproductname_didi_food}}新用户，好友领取您送出的红包，并在被介绍后14天内及活动时间截止前，完成订单且无退款，无论是否使用领取的红包下单，您均可获得{{\t\nproductname_didi_food}}[优惠券]奖励",
            FoodC_popup_After_closing_ujoW: "关闭后您将无法保存已选择的菜品和规格",
            FoodC_page__KWIm: "知道了",
            FoodC_remark_Enjoy_your_OvmD: "祝您用餐愉快",
            FoodC_optimization_knQx_VpIr: "添加",
            FoodC_issue_zMeL_jfvb: "地址超出配送距离",
            "soda-c-i18n---超时赔付规则说明": "超时赔付规则说明",
            FoodC_education_5_Cash_zBuY: "5. 如下现金支付订单，顾客需准备充足的现金，现金付款后取餐；",
            FoodC_referral_Copy_link_kCti: "复制链接",
            FoodC_sidebar_Scan_QR_ONzJ: "扫描二维码",
            FoodC_sidebar_Use_the_huoZ: "使用APP，随时随地享有美食",
            FoodC_education_3_If_wduh: "3. 若因产品问题、天气问题等非人为因素导致交餐纠纷，平台承担责任",
            FoodC_web_Customer_Service_EBqf: "客服",
            FoodC_sidebar_Update_successfully_cuyI: "更新成功",
            FoodC_education__1_IIfh: "（1）在商家接单前，您可以在订单详情页通过‘取消订单’功能进行取消",
            FoodC_details_Refund_Details_sGIk: "退款详情",
            FoodC_page_This_special_fYuo: "本优惠活动仅限{{\t\nactivity_city}}开通{{\t\nproductname_didi_food}}区域",
            FoodC_page_For_any_IWNZ: "关于本活动的任何问题，请联系{{contact_email}}客服",
            FoodC_reasons_Enter_a_Pnzg: "请输入具体原因",
            Groceries_1_MhVY_Etfm: "换货新商品",
            Entrega_name_99_Flash_maAd: "99闪送",
            FoodC_education_Basic_requirements_hIbv: "顾客取餐基本要求",
            FoodC_202410_ZHQi_kNsP: "修改",
            FoodC_issue_sYks_gRbX: "添加配送地址",
            FoodC_homepage_Now_place_Kmkm: "现在下单享用送到门口的美食吧",
            FoodC_education_In_order_SRIb: "为了使您在{{brand_name}}服务中有更好的体验，平台特制订取消规则，以供各方遵守。",
            FoodC_1_mnqk_AcOb: "复制失败",
            FoodC_education__4_QYXm: "（4）顾客拒绝支付现金单",
            FoodC_location_uDVY_hiEf: "添加配送地址",
            FoodC_Storefront_Fzba_uHgH: "无法参与",
            FoodC_education_In_the_MKeB: "下列取消订单的情形下，您无需承担责任：",
            FoodC_Maps_ntji_abnD: "在{{DIDI}}中打开",
            FoodC_education__3_ltNM: "（3）因分配不到骑手等平台原因或外部原因导致订单取消的情形",
            FoodC_presentation_DiDi_Delivery_vrwd: "滴滴闪送",
            FoodC_supplement_Modify_Mobile_ZJkT: "修改手机号/修改密码/绑定邮箱/注销账户请",
            FoodC_1_dXUH_ThDd: "查看更多",
            "soda-c-i18n---送您1张%s优惠券；": "送你1张%s优惠券；",
            FoodD_problem_I_see_NhGG: "我知道了",
            FoodC_sales_If_the_TsPm: "如果外包装有封条或其他密封工具（如装订针等），请您告诉我们收餐时它们是否完好。信息仅用于平台更准确地与商家和骑手核实您的问题，信息不会影响对您的处理结果",
            FoodOpC_backend_Copy_HxOc: "复制",
            FoodC_Website_The_WEB_pBbW: "WEB版本暂不支持{{pay_name}}支付，使用{{pay_name}}支付请下载",
            FoodC_issue_MVgB_izew: "查看其他的商家",
            FoodC_Website_From_shop_Jatv: "从【shop name】点外卖，立刻下单|DiDi Food",
            FoodC_sales_Supplementary_information_ihyk: "补充信息",
            FoodC_202410_hAya_NcZF: "确认({{countdown}}秒)",
            FoodC_education__2_uVUK: "（2）因商家未营业、商品售罄、发生意外等原因订单被商家或骑手取消，订单费用将全部退回；",
            FoodC_001_This_operation_Dwog: "此操作将删除购物车，是否继续？",
            FoodC_all_No_reward_ocGJ: "没有奖励",
            FoodC_education_In_order_AZCw: "为了使您在{{brand_name}}服务中有更好的体验，平台特制订取餐规则，以供各方遵守。涉及顾客取餐纠纷的场景，将按照如下规则处理",
            FoodC_page_Your_invited_sPpR: "您邀请的好友必须是{{\t\nproductname_didi_food}}新用户，每人仅限享受1次新用户首单优惠，同一手机号、同一设备、同一支付账号视为同一用户",
            FoodC_optimization_GUGp_fDxe: "返回上个页面",
            FoodC_web_Only_1_ZddK: "仅限1件",
            FoodC_progress_Order_completed_joIL: "订单已完成",
            FoodC_page_Rewards_are_dWeY: "奖励按照【被推荐人】定位所在城市发放",
            FoodC_1_ScPa_MVPN: "复制成功",
            FoodC_education__2_KZTZ: "（2）骑手联系不上顾客",
            FoodC_education_In_the_nIgD: "下列取消订单的情形下，您需承担责任：",
            FoodC_zhaopin_Recruitment_OZrZ: "招聘",
            FoodC_education_Platform_Delivery_MJPQ: "平台配送",
            FoodC_dish_New_guest_bkGC: "新客专享",
            "soda-c-i18n---将赔付给您%s张免配送费券": "将赔付给你%s张免配送费券",
            FoodC_all_You_haven_lSmt: "你还没有邀请你的朋友，快去邀请他们吧",
            FoodC_dish_Look_again_fJrp: "再看看",
            FoodC_remark_Thank_you_ENoY: "感谢您使用{{brand_name}}服务",
            FoodC_dish_Leaving_LwWJ: "离开",
            FoodC_rule_14_Up_dovx: "每个用户每天最多用券2张",
            FoodC_education__2_KHhl: "（2）如您超过平台规定的时间未到达交餐点、订单地址填写错误、收餐号码错误、拒接送餐人员电话、无正当理由拒收餐品，您需要支付订单费用",
            FoodC_education_Cancellation_Policy_fxrl: "取消规则",
            FoodC_nonaffiliate_Courier_is_iunG: "骑手正前往商家为您下单",
            FoodC_dish_Current_activity_Iyrv: "当前活动将在{{arrived_time}}后结束，结束后您将无法购买新人专享特价菜品",
            FoodC_dish_You_will_AXAT: "离开您将无法购买新人专享特价菜品",
            FoodC_education_If_you_RTIV: "您成功支付外卖价款后，如需要取消订单的，将按照如下规则进行：",
            FoodC_education_2_Receiving_gFZl: "2. 收餐地址、联系方式填写正确；",
            "soda-c-i18n---晚间：%s-%s": "晚间：%s-%s",
            FoodC_page__iyoe: "收起",
            FoodC_page_The_threshold_yZFq: "优惠券使用门槛及有效期详见券面提示，未在券有效期限内使用完毕的，不可继续使用",
            FoodC_education__3_TDsa: "（3）顾客拒收餐品",
            FoodC_education_2_If_SoSk: "2. 若骑手未按照平台规范完成交餐，导致交餐纠纷，优先骑手承担责任",
            FoodC_202410_FxEp_LCxL: "支付中",
            Groceries_web__Ovnh: "抱歉，商超店铺目前只支持在app端查看",
            FoodC_education__unk_aOCD: "{{delivery_type}}平台规则",
            "soda-c-i18n---将赔付给您1张%s折扣券": "将赔付给你1张%s折扣券",
            FoodC_Maps_IpRR_NWPj: "打开",
            FoodC_education_1_If_iWDm: "1. 如顾客未按照上述要求取餐，导致交餐纠纷，优先顾客承担责任，具体场景包括且不限于：",
            "soda-c-i18n---送您%s张免配送费券；": "送你%s张免配送费券；",
            FoodB_supplement_Network_connection_RVcl: "网络连接失败，请检查网络设置",
            FoodC_page_Rewards_will_NhMd: "奖励会在邀请成功后的48小时内发放入您的账号，您可在{{\t\nproductname_didi_food}}-钱包-券中查看",
            "soda-c-i18n---订单实际送达时间晚于预计送达时间%s分钟以上，": "订单实际送达时间晚于预计送达时间%s分钟以上，",
            FoodC_education_3_Customers_Zoec: "3. 顾客需要保持手机畅通，便于骑手联系取餐；"
        }
    },
    14630: function(e, o, a) {
        "use strict";
        a.d(o, {
            r: function() {
                return p
            }
        });
        var n = a(51907)
          , t = a(85617)
          , r = (a(41539),
        a(78783),
        a(33948),
        a(26699),
        a(32023),
        a(60285),
        a(41637),
        a(69826),
        a(25079))
          , i = a.n(r)
          , s = a(93497)
          , d = a(89898)
          , c = i().getLocale
          , u = i().getRegion
          , l = i().CountryMap;
        function p() {
            return _.apply(this, arguments)
        }
        function _() {
            return _ = (0,
            t.Z)((0,
            n.Z)().mark((function e() {
                return (0,
                n.Z)().wrap((function(e) {
                    while (1)
                        switch (e.prev = e.next) {
                        case 0:
                            return e.next = 2,
                            Promise.all([s.Z.dispatch("common/getUserPosition")])["catch"]((function(e) {
                                console.error("openInit Promise All Error:", e)
                            }
                            ));
                        case 2:
                            return e.abrupt("return", new Promise((function(e) {
                                if (s.Z.commit("common/setLocale", c()),
                                l.includes(u()))
                                    s.Z.commit("common/setCountry", u()),
                                    (0,
                                    d.qQ)("countryCode", u());
                                else {
                                    var o = (0,
                                    d.$o)("countryCode") || "MX";
                                    s.Z.commit("common/setCountry", o),
                                    (0,
                                    d.qQ)("countryCode", o)
                                }
                                var a = new URL(window.location.href)
                                  , n = a.pathname
                                  , t = n.split("/")
                                  , r = t[1]
                                  , i = ["en-US", "es-419", "es-MX", "ja-JP", "pt-BR", "zh-CN", "es-CR", "es-CO", "es-DO", "es_PE"]
                                  , p = i.find((function(e) {
                                    return e.toLowerCase() === r.toLowerCase()
                                }
                                ))
                                  , _ = p || c() || "es-MX";
                                console.log("匹配到的语言或默认 es-MX", _),
                                (0,
                                d.qQ)("finalLocale", _),
                                e()
                            }
                            )));
                        case 3:
                        case "end":
                            return e.stop()
                        }
                }
                ), e)
            }
            ))),
            _.apply(this, arguments)
        }
    },
    7218: function(e, o, a) {
        "use strict";
        a.d(o, {
            U2: function() {
                return oe
            },
            R7: function() {
                return N
            },
            sW: function() {
                return k
            },
            v_: function() {
                return ae
            }
        });
        a(69600),
        a(21249),
        a(47941),
        a(85827),
        a(41539),
        a(9653),
        a(26699),
        a(32023),
        a(92222);
        var n = a(33074)
          , t = a(81981)
          , r = a(4224)
          , i = a(51907)
          , s = a(85617)
          , d = a(45226)
          , c = a(27594)
          , u = (a(74916),
        a(64765),
        a(15306),
        a(82772),
        a(66173))
          , l = a.n(u)
          , p = a(86095)
          , _ = a(89898)
          , m = function() {
            return (0,
            p.Z)(document, "body.clientWidth", 1156) > 768
        }
          , f = null
          , v = function() {
            if (f)
                return f;
            var e = {
                appid: r.Z.passport.appId,
                role: r.Z.passport.role,
                city_id: r.Z.passport.city_id,
                lang: r.Z.passport.lang,
                country_calling_code: r.Z.passport.country_calling_code,
                country_id: r.Z.passport.country_id,
                ticket: (0,
                _.$o)("ticket"),
                canonical_country_code: r.Z.passport.canonical_country_code,
                extra_info: r.Z.passport.extra_info,
                styleObj: {
                    btn: {
                        disableColor: "#999999",
                        activeColor: "#fff",
                        bgColor: "#ff7a45"
                    },
                    law: {
                        color: "#ff7a45",
                        iconBlue: !0,
                        marginRight: "12px"
                    }
                }
            };
            return f = new Promise((function(o) {
                window.login.setConfig(e),
                o(window.login)
            }
            )),
            f
        }
          , g = a(21189)
          , h = a(94842)
          , C = a(85444)
          , y = function() {
            function e(o) {
                var a = o.passportUrl
                  , n = o.setCookieUrl
                  , t = o.appId
                  , r = o.role
                  , i = o.source
                  , s = o.countryId
                  , c = o.lang
                  , u = o.theme;
                (0,
                d.Z)(this, e),
                this.config = {
                    passportUrl: a,
                    setCookieUrl: n,
                    appId: t,
                    role: r,
                    source: i,
                    countryId: s,
                    lang: c,
                    theme: u
                }
            }
            return (0,
            c.Z)(e, [{
                key: "getHref",
                value: function(e, o) {
                    var a = this.config
                      , n = a.passportUrl
                      , t = a.appId
                      , r = a.role
                      , i = a.source
                      , s = a.setCookieUrl
                      , d = a.countryId
                      , c = a.lang
                      , u = a.theme
                      , p = window.location.search
                      , _ = p ? "&fromLogin=1" : "?fromLogin=1"
                      , m = p ? "&fromLogin=2" : "?fromLogin=2"
                      , f = e.replace(_, "").replace(m, "")
                      , v = o ? _ : m
                      , g = l().stringify({
                        redirectUrl: encodeURI(decodeURI(f + v))
                    })
                      , h = l().stringify({
                        appid: t,
                        role: r,
                        source: i,
                        country_id: d,
                        redirectUrl: encodeURI(decodeURI(s + "?" + g)),
                        lang: c,
                        theme: u
                    });
                    return n + "?" + h
                }
            }, {
                key: "currentHref",
                get: function() {
                    return this.getHref(location.href, !0)
                }
            }, {
                key: "currentHrefOut",
                get: function() {
                    return this.getHref(location.href, !1)
                }
            }, {
                key: "homeHref",
                get: function() {
                    return this.getHref(location.protocol + "//" + location.host)
                }
            }, {
                key: "login",
                value: function() {
                    var e = (0,
                    s.Z)((0,
                    i.Z)().mark((function e() {
                        return (0,
                        i.Z)().wrap((function(e) {
                            while (1)
                                switch (e.prev = e.next) {
                                case 0:
                                    return (0,
                                    h.hd)(),
                                    e.next = 3,
                                    (0,
                                    C._v)(50);
                                case 3:
                                    m() ? ((0,
                                    _.qQ)("lastPoiAid", ""),
                                    (0,
                                    _._T)("userInfo"),
                                    location.href = this.currentHref) : v().then((function(e) {
                                        e.login(function() {
                                            var e = (0,
                                            s.Z)((0,
                                            i.Z)().mark((function e(o) {
                                                var a, n, t, r;
                                                return (0,
                                                i.Z)().wrap((function(e) {
                                                    while (1)
                                                        switch (e.prev = e.next) {
                                                        case 0:
                                                            return t = o.ticket,
                                                            o.cell,
                                                            r = o.uid,
                                                            o.userType,
                                                            (0,
                                                            _.qQ)("lastPoiAid", ""),
                                                            (0,
                                                            _.qQ)("ticket", t),
                                                            (0,
                                                            _._T)("userInfo"),
                                                            (0,
                                                            _.qQ)("uid", r),
                                                            null !== (a = window.location) && void 0 !== a && null !== (n = a.pathname) && void 0 !== n && n.includes("/food/feed") && (0,
                                                            g.t_)("H5LoginReturnUrl", "feed"),
                                                            (0,
                                                            h.RM)(),
                                                            e.next = 9,
                                                            (0,
                                                            C._v)(50);
                                                        case 9:
                                                            location.reload();
                                                        case 10:
                                                        case "end":
                                                            return e.stop()
                                                        }
                                                }
                                                ), e)
                                            }
                                            )));
                                            return function(o) {
                                                return e.apply(this, arguments)
                                            }
                                        }(), (function(e) {
                                            console.log(e)
                                        }
                                        ))
                                    }
                                    ));
                                case 4:
                                case "end":
                                    return e.stop()
                                }
                        }
                        ), e, this)
                    }
                    )));
                    function o() {
                        return e.apply(this, arguments)
                    }
                    return o
                }()
            }, {
                key: "logout",
                value: function(e) {
                    var o = this.currentHrefOut;
                    if (!e) {
                        var a = window.location
                          , n = a.pathname.indexOf("/food/");
                        o = "".concat(a.origin).concat(a.pathname.substring(0, n), "/food/feed")
                    }
                    (0,
                    _.qQ)("lastPoiAid", ""),
                    m() ? (location.href = o + "#/logout",
                    (0,
                    _._T)("ticket"),
                    (0,
                    _._T)("uid")) : v().then((function(a) {
                        a.logout((function() {
                            (0,
                            _._T)("ticket"),
                            (0,
                            _._T)("uid"),
                            e ? location.reload() : location.href = o
                        }
                        ), (function(e) {
                            console.log(e)
                        }
                        ))
                    }
                    ))
                }
            }, {
                key: "register",
                value: function() {
                    location.href = this.currentHref + "#/register"
                }
            }, {
                key: "forget",
                value: function() {
                    location.href = this.currentHref + "#/forget"
                }
            }]),
            e
        }()
          , b = (new y(r.Z.passport),
        a(18918))
          , A = a(49977)
          , F = A.TK.NA_POP_DIALOG
          , I = [5e4, 50001, 50002, 50003, 50004]
          , E = [F];
        function D(e) {
            var o = "";
            switch (e) {
            case 400:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 401:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 403:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 404:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 408:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 500:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 501:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 502:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 503:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 504:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            case 505:
                o = t.Z.t("网络异常，请稍后再试");
                break;
            default:
                o = t.Z.t("网络异常，请稍后再试")
            }
            return o
        }
        var S = a(51980)
          , w = a(57090)
          , P = A.TK.FEED_EFO_MORE;
        function L(e, o) {
            return new Promise((function(a, n) {
                o.then((function(o) {
                    if (0 !== Number(o.errno)) {
                        var t = e.params
                          , r = void 0 === t ? [] : t
                          , i = r[0] || ""
                          , s = I.includes(o.errno) && !E.includes(i);
                        (0,
                        h.TK)(o, i),
                        s ? ((0,
                        _._T)("ticket"),
                        (0,
                        _._T)("uid"),
                        b.Z.login(),
                        n(o)) : n(o)
                    } else {
                        var d = o.data;
                        (0,
                        w.Kn)(d) ? (d._meta = o,
                        delete d._meta.data,
                        a(d)) : a(d)
                    }
                }
                ))["catch"]((function(e) {
                    n(e)
                }
                ))
            }
            ))
        }
        function R(e, o) {
            return new Promise((function(e, a) {
                o.then((function(o) {
                    e("undefined" === typeof o ? {
                        errno: r.Z.constants.NETWORK_ERROR,
                        errmsg: t.Z.t("FoodB_supplement_Network_connection_RVcl")
                    } : o)
                }
                ))["catch"]((function(o) {
                    console.warn(o),
                    o.response ? e({
                        errno: o.response.status,
                        errmsg: " ".concat(o.response.status, " ").concat(o.response.statusText)
                    }) : e({
                        errno: r.Z.constants.NETWORK_ERROR,
                        errmsg: t.Z.t("FoodB_supplement_Network_connection_RVcl")
                    })
                }
                ))
            }
            ))
        }
        function O(e, o) {
            return new Promise((function(a, n) {
                o.then((function(o) {
                    var n = e.params
                      , t = void 0 === n ? [] : n
                      , r = t[0] || ""
                      , i = o || {}
                      , s = i.recId
                      , d = void 0 === s ? "" : s;
                    if (r && d)
                        S.p[r] = d;
                    else if (r && r === P) {
                        var c;
                        S.p[r] = (null === o || void 0 === o || null === (c = o.extra) || void 0 === c ? void 0 : c.recId) || ""
                    }
                    a(o)
                }
                ))["catch"]((function(e) {
                    console.warn(e),
                    n(e)
                }
                ))
            }
            ))
        }
        function T() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
            return function(o) {
                for (var a = arguments.length, n = new Array(a > 1 ? a - 1 : 0), t = 1; t < a; t++)
                    n[t - 1] = arguments[t];
                return e.reduce((function(e, a) {
                    return a({
                        method: o,
                        params: n
                    }, e)
                }
                ), o.apply(null, n))
            }
        }
        var Z = T([R, L, O]);
        function k(e) {
            return void 0 !== e.errno
        }
        function N(e) {
            return null === e || void 0 === e ? void 0 : e._meta
        }
        var x = a(86080)
          , M = (a(40561),
        a(38862),
        a(57658),
        a(24136))
          , q = a.n(M)
          , U = a(98723)
          , B = a(74246)
          , V = a(77370)
          , z = []
          , j = q().CancelToken
          , G = function(e) {
            for (var o in z)
                z[o].conf === e.url + "&" + e.method && (z[o].func(),
                z.splice(o, 1))
        };
        q().interceptors.request.use((function(e) {
            var o = JSON.parse(JSON.stringify(e))
              , a = (null === o || void 0 === o ? void 0 : o.headers[null === o || void 0 === o ? void 0 : o.method]["Content-Type"]) || ""
              , n = null === e || void 0 === e ? void 0 : e.data
              , t = (0,
            V.TC)({
                bodyString: n,
                contentType: a,
                noDomainCheck: !0
            });
            return e.params.wsgsig = t,
            e
        }
        ), (function(e) {
            return Promise.reject(e)
        }
        )),
        q().interceptors.request.use((function(e) {
            return G(e),
            e.cancelToken = new j((function(o) {
                z.push({
                    conf: e.url + "&" + e.method,
                    func: o
                })
            }
            )),
            e
        }
        ), (function(e) {
            return Promise.reject(e)
        }
        )),
        q().interceptors.response.use((function(e) {
            var o = e.status
              , a = "";
            return (o < 200 || o >= 300) && (a = D(o),
            "string" === typeof e.data ? e.data = {} : e.data.errmsg = a,
            n["default"].prototype.$message({
                message: a
            })),
            G(e.config),
            e.data
        }
        ), (function(e) {
            return e = {},
            e.errno = -1,
            e.errmsg = t.Z.t("网络异常，请稍后再试"),
            Promise.resolve(e)
        }
        )),
        q().interceptors.request.use(function() {
            var e = (0,
            s.Z)((0,
            i.Z)().mark((function e(o) {
                return (0,
                i.Z)().wrap((function(e) {
                    while (1)
                        switch (e.prev = e.next) {
                        case 0:
                            return e.abrupt("return", B.Z.wsgEnvToServer(o));
                        case 1:
                        case "end":
                            return e.stop()
                        }
                }
                ), e)
            }
            )));
            return function(o) {
                return e.apply(this, arguments)
            }
        }(), (function(e) {
            return Promise.reject(e)
        }
        ));
        var H = a(75923)
          , Y = r.Z.cApiBase
          , W = r.Z.actApiBase;
        function X(e) {
            var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""
              , a = o.includes(Y) || o.includes(W)
              , n = {
                Accept: "application/json"
            };
            a && (n.tripcountry = (0,
            _.$o)("countryCode"),
            n.requesttag = 1 === (0,
            _.$o)("requesttag") ? 1 : 0);
            var t = (0,
            _.$o)("ticket") ? (0,
            x.Z)((0,
            x.Z)({}, n), {}, {
                ticket: (0,
                _.$o)("ticket")
            }) : n;
            return (0,
            x.Z)({
                timeout: 3e4,
                headers: t,
                withCredentials: !0,
                needEncrypt: !1
            }, e)
        }
        function K() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , o = (0,
            x.Z)({}, (0,
            H.I)());
            return Object.assign({}, o, e)
        }
        function Q() {
            return J.apply(this, arguments)
        }
        function J() {
            return J = (0,
            s.Z)((0,
            i.Z)().mark((function e() {
                var o, a, n, t, r, s, d, c, u, l = arguments;
                return (0,
                i.Z)().wrap((function(e) {
                    while (1)
                        switch (e.prev = e.next) {
                        case 0:
                            return o = l.length > 0 && void 0 !== l[0] ? l[0] : "",
                            a = l.length > 1 ? l[1] : void 0,
                            n = a.param,
                            t = void 0 === n ? {} : n,
                            r = a.config,
                            s = void 0 === r ? {} : r,
                            e.next = 4,
                            U["default"].init();
                        case 4:
                            return d = K(),
                            c = Object.assign({}, d, t),
                            u = Object.assign({}, X(s, o), {
                                params: c
                            }),
                            e.abrupt("return", q().get(o, u));
                        case 8:
                        case "end":
                            return e.stop()
                        }
                }
                ), e)
            }
            ))),
            J.apply(this, arguments)
        }
        function $() {
            return ee.apply(this, arguments)
        }
        function ee() {
            return ee = (0,
            s.Z)((0,
            i.Z)().mark((function e() {
                var o, a, n, t, r = arguments;
                return (0,
                i.Z)().wrap((function(e) {
                    while (1)
                        switch (e.prev = e.next) {
                        case 0:
                            return o = r.length > 0 && void 0 !== r[0] ? r[0] : "",
                            a = r.length > 1 && void 0 !== r[1] ? r[1] : {},
                            n = r.length > 2 && void 0 !== r[2] ? r[2] : {},
                            e.next = 5,
                            U["default"].init();
                        case 5:
                            return t = K(a),
                            e.abrupt("return", q().post(o, l().stringify(t), Object.assign({}, X(n, o))));
                        case 7:
                        case "end":
                            return e.stop()
                        }
                }
                ), e)
            }
            ))),
            ee.apply(this, arguments)
        }
        function oe(e, o) {
            var a = o.param
              , n = o.config
              , t = void 0 === n ? {} : n;
            return Z(Q, e, {
                param: a,
                config: t
            })
        }
        function ae(e, o) {
            var a = o.param
              , n = o.config
              , t = void 0 === n ? {} : n;
            return Z($, e, a, t)
        }
    },
    75923: function(e, o, a) {
        "use strict";
        a.d(o, {
            I: function() {
                return O
            }
        });
        a(3843),
        a(83710),
        a(26699),
        a(32023);
        var n = {
            cP: "2.0.0"
        }
          , t = a(36372)
          , r = a(4224)
          , i = a(60581)
          , s = a(75109)
          , d = a(69426)
          , c = a(57207)
          , u = a(98723)
          , l = a(29685)
          , p = a.n(l)
          , _ = a(45226)
          , m = a(27594)
          , f = {
            JP: {
                cityId: 81400100,
                address: "日本、福岡県",
                addressAll: "福冈市, 日本、福岡県",
                addressAllDisplay: "日本、福岡県",
                city: "福岡県",
                coordinateType: "wgs84",
                countryCode: "JP",
                countryId: 81,
                countyGroupId: 814001000001,
                countyId: 81400114,
                displayName: "福冈市",
                lat: 33.5901838,
                lng: 130.4016888,
                poiId: "ChIJKYSE6aHtQTURg4c5NplyCvY",
                poiSrcTag: "manual_sug",
                poiType: "",
                searchId: "0a9e23de61c2c08e176d3b6a12828e02",
                srcTag: "geocode"
            },
            MX: {
                poiId: "ChIJrVSd_ib_0YURoClucX-EluA",
                addressAllDisplay: "Calle Dr Martínez del Río 95, Doctores, Cuauhtémoc, 06720 Ciudad de México, CDMX, México",
                city: "Ciudad de México",
                cityId: 52090100,
                countryCode: "MX",
                countryId: 52,
                lat: 19.417612,
                lng: -99.1486205,
                displayName: "Calle Dr Martínez del Río, 95",
                address: "Calle Dr Martínez del Río 95, Doctores, Cuauhtémoc, 06720 Ciudad de México, CDMX, México",
                addressAll: "Calle Dr Martínez del Río 95, Doctores, Cuauhtémoc, 06720 Ciudad de México, CDMX, México",
                coordinateType: "wgs84",
                poiSrcTag: "manual_rgeo",
                srcTag: "reversegeotop",
                searchId: "c0a82bdf6287634e5f0fbdbf108d0303",
                distStr: "17m",
                poiType: "premise",
                countyId: 52090114,
                countyGroupId: 520901000001
            },
            CR: {
                poiId: "ChIJxRUNxULjoI8RgrgRn2pqdOY",
                addressAllDisplay: "San José, Costa Rica",
                city: "San José",
                cityId: 506070100,
                countryCode: "CR",
                countryId: 506,
                lat: 9.9280694,
                lng: -84.0907246,
                displayName: "圣何塞",
                address: "San José, Costa Rica",
                addressAll: "圣何塞, San José, Costa Rica",
                coordinateType: "wgs84",
                poiSrcTag: "manual_sug",
                distStr: "167m",
                poiType: "locality;political;geocode",
                countyId: 506070144,
                countyGroupId: 5060701000001
            }
        }
          , v = function() {
            function e(o) {
                (0,
                _.Z)(this, e);
                var a = o.data
                  , n = o.defaultRegion
                  , t = void 0 === n ? "MX" : n;
                this.data = a,
                this.defaultRegion = t
            }
            return (0,
            m.Z)(e, [{
                key: "getPoi",
                value: function(e) {
                    return this.data[e] || this.data[this.defaultRegion]
                }
            }]),
            e
        }()
          , g = new v({
            data: f,
            defaultRegion: "MX"
        })
          , h = g
          , C = a(17705)
          , y = a(21189)
          , b = a(4252)
          , A = a(32294)
          , F = a(99018)
          , I = document.body.clientWidth <= 768;
        function E(e) {
            var o = Math.floor(Date.now() / 1e3);
            return p().hash(o + "" + e).toUpperCase()
        }
        var D = h.getPoi(C.r)
          , S = "SF" === (0,
        i.Z)("promotionChannel")
          , w = null === D || void 0 === D ? void 0 : D.cityId
          , P = (0,
        i.Z)("cityId") || (0,
        y.G)("cityId")
          , L = [b.d7, b.L0].includes(+(0,
        i.Z)("channel")) ? 1 : 0;
        S && P && (w = P);
        var R = 10 === +(0,
        i.Z)("channel");
        function O() {
            null === c.Z || void 0 === c.Z || c.Z.flush();
            var e = null === c.Z || void 0 === c.Z ? void 0 : c.Z.get()
              , o = R ? (0,
            y.G)(A.b) : {};
            return {
                countyId: (null === e || void 0 === e ? void 0 : e.countyId) || D.countyId,
                countyGroupId: (null === e || void 0 === e ? void 0 : e.countyGroupId) || D.countyGroupId,
                cityId: (null === e || void 0 === e ? void 0 : e.cityId) || (null === o || void 0 === o ? void 0 : o.cityId) || w,
                lat: (null === e || void 0 === e ? void 0 : e.lat) || (null === o || void 0 === o ? void 0 : o.lat) || D.lat,
                lng: (null === e || void 0 === e ? void 0 : e.lng) || (null === o || void 0 === o ? void 0 : o.lng) || D.lng,
                poiId: (null === e || void 0 === e ? void 0 : e.poiId) || D.poiId,
                poiCityId: (null === e || void 0 === e ? void 0 : e.poiCityId) || (null === e || void 0 === e ? void 0 : e.cityId) || (null === o || void 0 === o ? void 0 : o.cityId) || (null === D || void 0 === D ? void 0 : D.cityId),
                poiCountyId: (null === e || void 0 === e ? void 0 : e.poiCountyId) || (null === e || void 0 === e ? void 0 : e.countyId) || D.countyId,
                poiCountyGroupId: (null === e || void 0 === e ? void 0 : e.poiCountyGroupId) || (null === e || void 0 === e ? void 0 : e.countyGroupId) || D.countyGroupId,
                poiName: (null === e || void 0 === e ? void 0 : e.poiName) || (null === e || void 0 === e ? void 0 : e.displayName) || D.displayName,
                poiLat: (null === e || void 0 === e ? void 0 : e.poiLat) || (null === e || void 0 === e ? void 0 : e.lat) || (null === o || void 0 === o ? void 0 : o.lat) || D.lat,
                poiLng: (null === e || void 0 === e ? void 0 : e.poiLng) || (null === e || void 0 === e ? void 0 : e.lng) || (null === o || void 0 === o ? void 0 : o.lng) || D.lng,
                appVersion: n.cP,
                versionCode: n.cP,
                clientType: 6,
                brand: d.Z.is99 ? "3" : "2",
                timestamp: (new Date).getTime(),
                dataType: I ? 18 : 17,
                terminalId: I ? 300318 : 300308,
                locale: (0,
                t.K)(),
                lang: (0,
                t.o)(),
                businessType: "C",
                terminalType: "5",
                oid: r.Z.omega.appKey,
                mapType: "gmap",
                locationType: "-1",
                osType: (0,
                s._v)(),
                networkType: (0,
                s._V)(),
                wifiName: "wifi",
                osVersion: navigator.userAgent,
                suuid: u["default"].get(),
                imei: u["default"].get(),
                deviceId: u["default"].get(),
                deviceToken: u["default"].get(),
                requestId: E(u["default"].get()),
                enterChannel: (0,
                i.Z)("enterChannel"),
                extActivityId: (0,
                i.Z)("extActivityId"),
                promotionChannel: (0,
                i.Z)("promotionChannel"),
                fromSeo: L,
                scene: 1,
                utmSource: (0,
                F.BW)()
            }
        }
    },
    40349: function(e, o) {
        "use strict";
        o["Z"] = {
            online: {
                appId: "02040202",
                env: "AME",
                uid: "",
                domainList: ["c.didi-food.com", "pre-c.didi-food.com"]
            }
        }
    },
    96189: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = a(81417)
          , i = a(40349)
          , s = function() {
            function e(o) {
                (0,
                n.Z)(this, e);
                var a = o.appId
                  , t = o.env
                  , r = o.uid
                  , i = o.domainList;
                this.appId = a,
                this.env = t,
                this.uid = r,
                this.domainList = i,
                this.initWsgSDK()
            }
            return (0,
            t.Z)(e, [{
                key: "initWsgSDK",
                value: function() {
                    try {
                        (0,
                        r.vm)({
                            appId: this.appId,
                            env: this.env,
                            uid: this.uid
                        }),
                        (0,
                        r.Wh)({
                            domainList: this.domainList
                        })
                    } catch (e) {}
                }
            }]),
            e
        }();
        new s(i.Z.online)
    },
    74246: function(e, o, a) {
        "use strict";
        a.d(o, {
            x: function() {
                return u
            }
        });
        var n = a(51907)
          , t = a(85617)
          , r = a(45226)
          , i = a(27594)
          , s = (a(41539),
        a(81417))
          , d = a(70760)
          , c = a(40349)
          , u = function() {
            var e = c.Z.online
              , o = e.appId
              , a = e.env
              , n = e.uid;
            try {
                var t = (0,
                s.vm)({
                    appId: o,
                    env: a,
                    uid: n,
                    wsgenvType: "common"
                });
                return window.WsgInstance = t,
                t
            } catch (r) {}
        }
          , l = function() {
            function e() {
                (0,
                r.Z)(this, e),
                this.wsgenv = ""
            }
            return (0,
            i.Z)(e, [{
                key: "getWsgEnv",
                value: function(e) {
                    var o = this
                      , a = e.url
                      , n = e.bfield
                      , t = void 0 === n ? {} : n;
                    return new Promise((function(e, n) {
                        try {
                            var r, i, s;
                            if (null !== (r = window) && void 0 !== r && r.WsgInstance)
                                null === (i = window) || void 0 === i || null === (s = i.WsgInstance) || void 0 === s || s.wsgParams({
                                    url: a,
                                    bfield: t
                                }, (function(a) {
                                    o.wsgenv = a,
                                    e(a)
                                }
                                ));
                            else
                                e()
                        } catch (d) {
                            n()
                        }
                    }
                    ))
                }
            }, {
                key: "wsgEnvToQuery",
                value: function() {
                    var e = (0,
                    t.Z)((0,
                    n.Z)().mark((function e(o) {
                        return (0,
                        n.Z)().wrap((function(e) {
                            while (1)
                                switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2,
                                    this.getWsgEnv({
                                        url: o.url
                                    });
                                case 2:
                                    return o.params.wsgenv = this.wsgenv,
                                    e.abrupt("return", o);
                                case 4:
                                case "end":
                                    return e.stop()
                                }
                        }
                        ), e, this)
                    }
                    )));
                    function o(o) {
                        return e.apply(this, arguments)
                    }
                    return o
                }()
            }, {
                key: "wsgEnvToBody",
                value: function() {
                    var e = (0,
                    t.Z)((0,
                    n.Z)().mark((function e(o) {
                        var a;
                        return (0,
                        n.Z)().wrap((function(e) {
                            while (1)
                                switch (e.prev = e.next) {
                                case 0:
                                    return e.next = 2,
                                    this.getWsgEnv({
                                        url: o.url
                                    });
                                case 2:
                                    if (this.wsgenv) {
                                        e.next = 4;
                                        break
                                    }
                                    return e.abrupt("return", o);
                                case 4:
                                    return a = this.getDataObject(o.data),
                                    a.wsgenv = this.wsgenv,
                                    o.data = this.setDataString(a),
                                    e.abrupt("return", o);
                                case 8:
                                case "end":
                                    return e.stop()
                                }
                        }
                        ), e, this)
                    }
                    )));
                    function o(o) {
                        return e.apply(this, arguments)
                    }
                    return o
                }()
            }, {
                key: "getDataObject",
                value: function(e) {
                    return d.parse(e)
                }
            }, {
                key: "setDataString",
                value: function(e) {
                    return d.stringify(e)
                }
            }, {
                key: "wsgEnvToServer",
                value: function() {
                    var e = (0,
                    t.Z)((0,
                    n.Z)().mark((function e(o) {
                        return (0,
                        n.Z)().wrap((function(e) {
                            while (1)
                                switch (e.prev = e.next) {
                                case 0:
                                    return e.prev = 0,
                                    e.next = 3,
                                    this.wsgEnvToBody(o);
                                case 3:
                                    return e.abrupt("return", o);
                                case 6:
                                    return e.prev = 6,
                                    e.t0 = e["catch"](0),
                                    console.error("wsgEnvToServer 执行异常:", e.t0),
                                    e.abrupt("return", o);
                                case 10:
                                case "end":
                                    return e.stop()
                                }
                        }
                        ), e, this, [[0, 6]])
                    }
                    )));
                    function o(o) {
                        return e.apply(this, arguments)
                    }
                    return o
                }()
            }]),
            e
        }()
          , p = new l(c.Z.online);
        o["Z"] = p
    },
    59047: function(e, o, a) {
        "use strict";
        var n = a(77370);
        (0,
        n.Cg)({
            env: "ame",
            bizId: "4b49179f1e18b0980210eef94ec1b094",
            appVer: "2.0.0",
            os: "4"
        })
    },
    15666: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = a(67306)
          , i = function() {
            function e() {
                (0,
                n.Z)(this, e)
            }
            return (0,
            t.Z)(e, [{
                key: "install",
                value: function(e) {
                    e.prototype.$trackEvent = r.L
                }
            }]),
            e
        }();
        o["Z"] = new i
    },
    98055: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return n
            }
        });
        var n = {
            ORDER_SHARE_URL: "/entrega/ordershare"
        }
    },
    14254: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return g
            }
        });
        a(68309),
        a(41539),
        a(78783),
        a(33948),
        a(41637),
        a(74916),
        a(64765),
        a(92222),
        a(15306);
        var n = a(33074)
          , t = a(34401)
          , r = a(23698)
          , i = a(53503)
          , s = (0,
        i.l)(a(61355))
          , d = [{
            path: "/",
            name: "address",
            meta: {
                hideHeader: !0,
                hideQuickEntrance: !0,
                signOutNoBackFeed: !0,
                showFooter: !0,
                notCheckPl: !0,
                loginWithoutVerification: !0
            },
            component: function() {
                return Promise.all([a.e(569), a.e(719), a.e(123), a.e(340), a.e(577)]).then(a.bind(a, 42843))
            }
        }, {
            path: "/400",
            name: "error400",
            component: function() {
                return a.e(665).then(a.bind(a, 71588))
            },
            meta: {
                showFooter: !0,
                notCheckPl: !0,
                loginWithoutVerification: !0
            }
        }].concat((0,
        r.Z)(s), [{
            path: "*",
            component: function() {
                return Promise.all([a.e(317), a.e(690), a.e(260), a.e(557), a.e(17), a.e(131), a.e(231)]).then(a.bind(a, 93446))
            },
            meta: {
                title: "首页",
                keepAlive: !0,
                signOutNoBackFeed: !0,
                showSearch: !0,
                showFooter: !0,
                loginWithoutVerification: !0
            }
        }])
          , c = a(36372)
          , u = a(32139)
          , l = function(e) {
            var o = e.prototype.push
              , a = e.prototype.replace;
            e.prototype.push = function(e, a, n) {
                return e.query && delete e.query.navigationType,
                a || n ? o.call(this, e, a, n) : o.call(this, e)["catch"]((function(e) {
                    return e
                }
                ))
            }
            ,
            e.prototype.replace = function(e, o, n) {
                return o || n ? a.call(this, e, o, n) : a.call(this, e)["catch"]((function(e) {
                    return e
                }
                ))
            }
        }
          , p = a(89898)
          , _ = a(11138)
          , m = a(77087)
          , f = function(e, o, a) {
            try {
                var n = new URLSearchParams(window.location.search)
                  , t = n.get("ddlCode") || (0,
                p.$o)(m.q);
                (0,
                p.qQ)(m.q, (0,
                _.Z)(t) ? "" : t),
                a()
            } catch (r) {
                a()
            }
        };
        n["default"].use(t["default"]),
        l(t["default"]);
        var v = new t["default"]({
            routes: d,
            mode: "history",
            base: "".concat((0,
            c.K)(), "/food/"),
            scrollBehavior: function(e, o, a) {
                var n;
                return ((null === e || void 0 === e ? void 0 : e.name) !== (null === o || void 0 === o ? void 0 : o.name) || null === e || void 0 === e || null === (n = e.meta) || void 0 === n || !n.unScrollTop) && {
                    x: 0,
                    y: 0
                }
            }
        });
        v.beforeEach((function(e, o, a) {
            (0,
            u.$C)(e, o, a)
        }
        )),
        v.beforeEach((function(e, o, a) {
            (0,
            u.Td)(e, o, a)
        }
        )),
        v.beforeEach((function(e, o, a) {
            try {
                f(e, o, a)
            } catch (n) {
                console.error("[RouterBeforeEachHookError]:", n),
                a()
            }
        }
        )),
        v.beforeEach((function(e, o, a) {
            var n = new URLSearchParams(window.location.search)
              , t = n.get("jumpLinkType");
            if ("food" === e.path.split("/")[1] && "web" === t) {
                var r = n.get("locale") || (0,
                c.K)() || "es-MX";
                console.log("router-locale", r);
                var i = "/".concat(r, "/food").concat(e.path.replace(/^\/food/, ""))
                  , s = window.location.search
                  , d = i + s;
                window.location.replace(d)
            } else
                a()
        }
        ));
        var g = v
    },
    16040: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        o["default"] = [{
            path: "/activity/efocate/:componentId?",
            name: "efocate",
            meta: {
                title: "EFO新人特惠菜"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(260), a.e(979), a.e(131), a.e(471)]).then(a.bind(a, 70102))
            }
        }]
    },
    80844: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        var n = a(81981);
        o["default"] = [{
            path: "/address",
            name: "address",
            meta: {
                title: n.Z.t("地址"),
                hideHeader: !0,
                showFooter: !0,
                hideQuickEntrance: !0,
                signOutNoBackFeed: !0,
                loginWithoutVerification: !0,
                notCheckPl: !0
            },
            component: function() {
                return Promise.all([a.e(569), a.e(719), a.e(123), a.e(340), a.e(577)]).then(a.bind(a, 42843))
            }
        }]
    },
    35912: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        o["default"] = [{
            path: "/bill/:shopId?/:cartId?",
            name: "bill",
            meta: {
                title: "提单页"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(690), a.e(260), a.e(138), a.e(557), a.e(123), a.e(979), a.e(216), a.e(67)]).then(a.bind(a, 78865))
            }
        }]
    },
    27911: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        var n = a(98055);
        o["default"] = [{
            path: n.Z.ORDER_SHARE_URL,
            name: "entregaordershare",
            meta: {
                title: "闪送订单分享页",
                hideHeader: !0,
                showFooter: !1,
                signOutNoBackFeed: !0,
                loginWithoutVerification: !0,
                notCheckPl: !0,
                unScrollTop: !0
            },
            component: function() {
                return Promise.all([a.e(569), a.e(138), a.e(189), a.e(505)]).then(a.bind(a, 87728))
            }
        }]
    },
    34229: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        o["default"] = [{
            path: "/feed",
            name: "feed",
            meta: {
                title: "首页",
                signOutNoBackFeed: !0,
                showSearch: !0,
                showFooter: !0,
                loginWithoutVerification: !0,
                addressOptions: {
                    showLocationPlatform: "H5"
                }
            },
            component: function() {
                return Promise.all([a.e(317), a.e(690), a.e(260), a.e(557), a.e(17), a.e(131), a.e(231)]).then(a.bind(a, 93446))
            }
        }]
    },
    87754: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        var n = a(81981);
        o["default"] = [{
            path: "/order/missOrder",
            meta: {
                title: "整单未收到"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 73330))
            }
        }, {
            path: "/order/feedback",
            meta: {
                title: "少错餐"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 18097))
            }
        }, {
            path: "/order/ruleEducation",
            meta: {
                title: "规则说明页"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 73979))
            }
        }, {
            path: "/order/reparation",
            meta: {
                title: "慢必赔页面"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 25122))
            }
        }, {
            path: "/order/cancelOrder",
            name: "CancelOrder",
            meta: {
                title: "cancelOrder"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 90284))
            }
        }, {
            path: "/order/cancelOrder/reason",
            name: "CancelOrderReason",
            meta: {
                title: "cancelOrder"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 32885))
            }
        }, {
            path: "/order/cancelOrder/result",
            name: "CancelOrderResult",
            meta: {
                title: "cancelOrder"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 42746))
            }
        }, {
            path: "/order/appealToService",
            name: "appealToService",
            meta: {
                title: "appealToService"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 13240))
            }
        }, {
            path: "/orderDetail",
            name: "orderDetail",
            meta: {
                title: n.Z.t("查看订单详情"),
                keepAlive: !1
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 19933))
            }
        }, {
            path: "/order",
            name: "order",
            meta: {
                title: "订单列表",
                keepAlive: !1
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 13738))
            }
        }, {
            path: "/refundDetail",
            name: "refundDetail",
            meta: {
                title: "退款详情"
            },
            component: function() {
                return Promise.all([a.e(317), a.e(569), a.e(138), a.e(557), a.e(719), a.e(189), a.e(216), a.e(637)]).then(a.bind(a, 19278))
            }
        }]
    },
    58937: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        o["default"] = [{
            path: "/search",
            name: "search",
            meta: {
                title: "搜索",
                showSearch: !0,
                loginWithoutVerification: !0
            },
            component: function() {
                return Promise.all([a.e(317), a.e(690), a.e(260), a.e(557), a.e(17), a.e(131), a.e(231)]).then(a.bind(a, 1923))
            }
        }]
    },
    41949: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        o["default"] = [{
            path: "/store/:storeId?/:shopName?/:itemId?/:itemName?",
            name: "store",
            meta: {
                title: "商家页",
                showFooter: !0,
                signOutNoBackFeed: !0,
                loginWithoutVerification: !0,
                notCheckPl: !0,
                unScrollTop: !0,
                addressOptions: {
                    showPlatform: "H5",
                    showLocationPlatform: "H5"
                }
            },
            component: function() {
                return Promise.all([a.e(317), a.e(690), a.e(260), a.e(17), a.e(119)]).then(a.bind(a, 90431))
            }
        }]
    },
    91014: function(e, o, a) {
        "use strict";
        a.r(o);
        a(41539),
        a(78783),
        a(33948);
        var n = a(75109)
          , t = a(72109);
        o["default"] = [{
            path: "/user/invite",
            meta: {
                title: "邀请朋友"
            },
            component: function() {
                return Promise.all([a.e(690), a.e(569), a.e(719), a.e(340), a.e(378)]).then(a.bind(a, 89899))
            }
        }, {
            path: "/user/rewards",
            meta: {
                title: "我的奖励"
            },
            component: function() {
                return Promise.all([a.e(690), a.e(569), a.e(719), a.e(340), a.e(378)]).then(a.bind(a, 9367))
            }
        }, {
            path: "/user/help",
            meta: {
                title: "帮助中心",
                hideHeader: !0
            },
            beforeEnter: function(e, o, a) {
                var r = e.query
                  , i = void 0 === r ? {} : r
                  , s = (0,
                t.P)(i);
                (0,
                n.kb)() ? window.location.href = s : window.open(s)
            },
            component: function() {
                return Promise.all([a.e(690), a.e(569), a.e(719), a.e(340), a.e(378)]).then(a.bind(a, 84562))
            }
        }, {
            path: "/user/profile",
            meta: {
                title: "个人简介"
            },
            component: function() {
                return Promise.all([a.e(690), a.e(569), a.e(719), a.e(340), a.e(378)]).then(a.bind(a, 46735))
            }
        }, {
            path: "/user/coupon",
            meta: {
                title: "我的优惠券"
            },
            component: function() {
                return Promise.all([a.e(690), a.e(569), a.e(719), a.e(340), a.e(378)]).then(a.bind(a, 66479))
            }
        }, {
            path: "/user/coupon/unavailable",
            meta: {
                title: "我的优惠券"
            },
            component: function() {
                return Promise.all([a.e(690), a.e(569), a.e(719), a.e(340), a.e(378)]).then(a.bind(a, 85958))
            }
        }]
    },
    93497: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return Ve
            }
        });
        var n = a(33074)
          , t = a(41781)
          , r = a(38912)
          , i = a(51907)
          , s = a(85617)
          , d = (a(69600),
        a(21249),
        a(57658),
        a(55102))
          , c = {
            recId: "",
            componentList: [],
            componentListPage: [],
            filterList: [],
            addressInfo: {},
            nativePage: {},
            hasMore: !0,
            page: 0,
            count: 20,
            loading: !1,
            changeFilterList: [],
            oid: "",
            scene: "",
            lastPoi: "",
            lastAid: "",
            isDirtyWords: !1,
            searchRsp: {},
            recommendRsp: {},
            recommendTitle: "",
            errno: 0,
            filterListIds: ""
        }
          , u = {
            setFilterListIds: function(e) {
                var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
                e.filterListIds = o.join()
            },
            setNativePage: function(e, o) {
                e.nativePage = null === o || void 0 === o ? void 0 : o.nativePage
            },
            setFeedIndexV2: function(e, o) {
                e.recId = null === o || void 0 === o ? void 0 : o.recId,
                null === o || void 0 === o || o.componentList.map((function(o) {
                    e.componentList.push(o)
                }
                )),
                e.filterList = null === o || void 0 === o ? void 0 : o.filterList,
                e.addressInfo = null === o || void 0 === o ? void 0 : o.addressInfo
            },
            setFeedIndexV2Page: function(e, o) {
                null === o || void 0 === o || o.componentList.map((function(o) {
                    e.componentListPage.push(o)
                }
                )),
                e.hasMore = null === o || void 0 === o ? void 0 : o.hasMore,
                e.hasMore && e.page++
            },
            resetShopListStatus: function() {
                c.page = 0,
                c.componentListPage = []
            },
            getFeedSearch: function(e, o) {
                e.isDirtyWords = null === o || void 0 === o ? void 0 : o.isDirtyWords,
                e.searchRsp = null === o || void 0 === o ? void 0 : o.searchRsp,
                e.recommendRsp = null === o || void 0 === o ? void 0 : o.recommendRsp,
                e.recommendTitle = null === o || void 0 === o ? void 0 : o.recommendTitle
            },
            setChangeFilterList: function(e, o) {
                e.changeFilterList = o
            }
        }
          , l = {
            feedIndexV2: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r, s, c;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return t = e.commit,
                                r = e.state,
                                "page" !== (null === (n = o.payload) || void 0 === n ? void 0 : n.type) && 0 === o.page && (r.componentList = [],
                                r.componentListPage = []),
                                s = o.payload || {},
                                delete o.payload,
                                "page" !== s.type && (r.loading = !0),
                                a.prev = 5,
                                a.next = 8,
                                d.Z.feedIndexV2(o);
                            case 8:
                                c = a.sent,
                                r.loading = !1,
                                "page" !== s.type && t("setFeedIndexV2", c),
                                t("setFeedIndexV2Page", c),
                                r.errno = 0,
                                a.next = 22;
                                break;
                            case 15:
                                if (a.prev = 15,
                                a.t0 = a["catch"](5),
                                "page" !== (null === s || void 0 === s ? void 0 : s.type)) {
                                    a.next = 19;
                                    break
                                }
                                return a.abrupt("return");
                            case 19:
                                t("setNativePage", null === a.t0 || void 0 === a.t0 ? void 0 : a.t0.data),
                                r.errno = a.t0.errno,
                                r.loading = !1;
                            case 22:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[5, 15]])
                }
                )))()
            },
            popDialog: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                n = {},
                                a.prev = 2,
                                a.next = 5,
                                d.Z.popDialog(o);
                            case 5:
                                n = a.sent,
                                a.next = 11;
                                break;
                            case 8:
                                return a.prev = 8,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 11:
                                return a.abrupt("return", n);
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 8]])
                }
                )))()
            },
            feedSearch: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.next = 4,
                                d.Z.feedSearch(o);
                            case 4:
                                r = a.sent,
                                n("getFeedSearch", r),
                                t.loading = !1;
                            case 7:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a)
                }
                )))()
            }
        }
          , p = {
            namespaced: !0,
            state: c,
            mutations: u,
            actions: l
        }
          , _ = a(86080)
          , m = a(23698)
          , f = (a(51532),
        a(41539),
        a(78783),
        a(33948),
        a(57327),
        a(92222),
        a(28716))
          , v = a(89898)
          , g = a(57207)
          , h = a(67306)
          , C = a(42284)
          , y = a(94842)
          , b = a(79186)
          , A = function(e, o) {
            var a = new Map;
            return e.filter((function(e) {
                return !a.has(e[o]) && a.set(e[o], 1)
            }
            ))
        }
          , F = function(e, o) {
            return e.filter((function(e) {
                return e.type == o
            }
            ))
        }
          , I = function(e) {
            var o, a, n, t = [];
            null !== (o = e.deliveryAddress) && void 0 !== o && o.address && t.push(null === (n = e.deliveryAddress) || void 0 === n ? void 0 : n.address);
            null !== (a = e.historyAddressList) && void 0 !== a && a.length && (t = [].concat((0,
            m.Z)(t), (0,
            m.Z)(e.historyAddressList)));
            var r = A(t, "aid");
            return {
                history_num: (null === r || void 0 === r ? void 0 : r.length) || 0,
                home_num: F(r, 1).length || 0,
                company_num: F(r, 2).length || 0
            }
        };
        function E(e) {
            e()
        }
        var D = 1e3
          , S = (0,
        f.Z)(E, D)
          , w = 0
          , P = {
            loading: !1,
            searchId: "",
            poiList: [],
            address_strategy_version: "",
            addressInfos: {},
            addressStrategyVersion: "",
            deliveryAddress: {},
            locationAddress: {},
            historyAddressList: [],
            lastPoi: {},
            lastPoiAid: ""
        }
          , L = {
            setAddressSearch: function(e, o) {
                var a = o.searchId
                  , n = void 0 === a ? "" : a
                  , t = o.poiList
                  , r = void 0 === t ? [] : t
                  , i = o.address_strategy_version
                  , s = void 0 === i ? "" : i;
                e.searchId = n,
                e.poiList = r,
                e.address_strategy_version = s
            },
            setAddressCreate: function(e, o) {
                e.addressInfos = (0,
                _.Z)({}, o)
            },
            setAddressDelete: function(e, o) {},
            getAddressList: function(e, o) {
                e.addressStrategyVersion = null === o || void 0 === o ? void 0 : o.addressStrategyVersion,
                e.locationAddress = null === o || void 0 === o ? void 0 : o.locationAddress,
                e.historyAddressList = null === o || void 0 === o ? void 0 : o.historyAddressList,
                e.deliveryAddress = null === o || void 0 === o ? void 0 : o.deliveryAddress
            },
            setLoadingStatus: function(e, o) {
                e.loading = o.loading
            },
            setLastPoiState: function(e, o) {
                var a, n = o.lastPoi;
                o.lastPoiAid;
                C.YB.$emit(C.sd),
                (null === e || void 0 === e || null === (a = e.lastPoi) || void 0 === a ? void 0 : a.countryCode) != (null === n || void 0 === n ? void 0 : n.countryCode) && (e.lastPoi = n,
                e.lastPoiAid = null === n || void 0 === n ? void 0 : n.aid,
                (0,
                v.qQ)("lastPoiAid", (null === n || void 0 === n ? void 0 : n.aid) || ""),
                g.Z.set((0,
                b.o)(n)),
                location.reload()),
                e.lastPoi = n,
                e.lastPoiAid = (null === n || void 0 === n ? void 0 : n.aid) || "",
                (0,
                v.qQ)("lastPoiAid", (null === n || void 0 === n ? void 0 : n.aid) || ""),
                g.Z.set((0,
                b.o)(n))
            },
            getLastPoiState: function(e) {
                var o, a;
                g.Z.flush(),
                e.lastPoi = g.Z.get(),
                (0,
                v.qQ)("lastPoiAid", (null === (o = e.lastPoi) || void 0 === o ? void 0 : o.aid) || ""),
                e.lastPoiAid = (null === (a = e.lastPoi) || void 0 === a ? void 0 : a.aid) || (0,
                v.$o)("lastPoiAid") || ""
            },
            delPoiListState: function(e) {
                e.poiList = []
            }
        }
          , R = {
            setLoading: function(e, o) {
                var a = e.commit;
                a("setLoadingStatus", o)
            },
            addressTextsearch: function(e, o) {
                var a = e.commit
                  , n = e.state;
                n.loading = !0,
                ++w,
                S((0,
                s.Z)((0,
                i.Z)().mark((function e() {
                    var t, r, s, c, u, l;
                    return (0,
                    i.Z)().wrap((function(e) {
                        while (1)
                            switch (e.prev = e.next) {
                            case 0:
                                return t = w,
                                e.prev = 1,
                                e.next = 4,
                                d.Z.addressTextsearch(o);
                            case 4:
                                r = e.sent,
                                s = (0,
                                y.l5)(),
                                c = s.current_page,
                                u = s.current_path,
                                t === w && ((0,
                                h.L)({
                                    eventId: "sailing_c_x_deliverydetail_search_sw",
                                    eventLabel: "地址列表搜索结果曝光",
                                    attrs: {
                                        search_term: null === o || void 0 === o ? void 0 : o.query,
                                        associative_words_num: (null === r || void 0 === r || null === (l = r.poiList) || void 0 === l ? void 0 : l.length) || 0,
                                        current_page: c,
                                        current_path: u
                                    }
                                }),
                                a("setAddressSearch", r)),
                                e.next = 12;
                                break;
                            case 9:
                                e.prev = 9,
                                e.t0 = e["catch"](1),
                                t === w && a("setAddressSearch", {});
                            case 12:
                                n.loading = !1;
                            case 13:
                            case "end":
                                return e.stop()
                            }
                    }
                    ), e, null, [[1, 9]])
                }
                ))))
            },
            addressCreate: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.addressCreate(o);
                            case 5:
                                r = a.sent,
                                n("setAddressCreate", r),
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](2);
                            case 11:
                                t.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            addressUpdate: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.addressUpdate(o);
                            case 5:
                                r = a.sent,
                                n("setAddressCreate", r),
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](2);
                            case 11:
                                t.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            addressDelete: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.addressDelete(o);
                            case 5:
                                r = a.sent,
                                n("setAddressDelete", r),
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](2);
                            case 11:
                                t.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            addressList: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.addressList(o);
                            case 5:
                                r = a.sent,
                                n("getAddressList", r),
                                (0,
                                h.L)({
                                    eventId: "sailing_c_x_deliverydetail_realexposure_sw",
                                    eventLabel: "地址列表实曝光",
                                    attrs: I(r)
                                }),
                                a.next = 12;
                                break;
                            case 10:
                                a.prev = 10,
                                a.t0 = a["catch"](2);
                            case 12:
                                t.loading = !1;
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 10]])
                }
                )))()
            },
            setLastPoi: function(e, o) {
                var a = e.commit;
                a("setLastPoiState", o)
            },
            getLastPoi: function(e) {
                var o = e.commit;
                o("getLastPoiState")
            },
            delPoiList: function(e) {
                var o = e.commit;
                o("delPoiListState")
            }
        }
          , O = {
            namespaced: !0,
            state: P,
            mutations: L,
            actions: R
        }
          , T = (a(9653),
        a(69826),
        a(45226))
          , Z = a(27594)
          , k = (a(89554),
        a(54747),
        a(57090))
          , N = function() {
            function e() {
                (0,
                T.Z)(this, e)
            }
            return (0,
            Z.Z)(e, [{
                key: "_transSections",
                value: function(e) {
                    return (0,
                    k.kJ)(e) ? (e.forEach((function(e) {
                        e.components.forEach((function(e) {
                            var o;
                            null !== e && void 0 !== e && null !== (o = e.data) && void 0 !== o && o.itemsInfo && (e.data.itemsInfo.shopId = e.data.itemsInfo.shopIdStr,
                            e.data.itemsInfo.items.forEach((function(e) {
                                e.itemId = e.itemIdStr
                            }
                            )))
                        }
                        ))
                    }
                    )),
                    e) : e
                }
            }, {
                key: "_transShopInfo",
                value: function(e) {
                    return e.shopId = e.shopIdStr,
                    e
                }
            }, {
                key: "_transItems",
                value: function(e) {
                    return (0,
                    k.kJ)(e) ? (e.forEach((function(e) {
                        e.itemId = e.itemIdStr
                    }
                    )),
                    e) : e
                }
            }, {
                key: "transBillInfo",
                value: function(e) {
                    return e.cartId = e.cartIdStr,
                    e.shopInfo = this._transShopInfo(e.shopInfo),
                    e.sections = this._transSections(e.sections),
                    e
                }
            }, {
                key: "transCartInfo",
                value: function(e) {
                    return e.items = this._transItems(e.items),
                    e
                }
            }, {
                key: "transBillList",
                value: function(e) {
                    var o = this;
                    return (0,
                    k.kJ)(e.bills) ? (e.bills.forEach((function(e) {
                        e.cartId = e.cartIdStr,
                        e.shopInfo = o._transShopInfo(e.shopInfo),
                        e.sections = o._transSections(e.sections)
                    }
                    )),
                    e) : e
                }
            }]),
            e
        }()
          , x = new N
          , M = a(95550);
        function q(e) {
            return void 0 === e ? e : Math.floor(Number(e) / 100)
        }
        var U = {
            cateInfo: {},
            shopInfo: {},
            shopHeader: {},
            popDialogData: {},
            alertInfo: null,
            attentionInfo: null,
            recId: "",
            showCateItemDetail: null
        }
          , B = {
            setShopData: function(e, o) {
                var a;
                e.cateInfo = null === o || void 0 === o ? void 0 : o.cateInfo,
                e.shopInfo = null === o || void 0 === o ? void 0 : o.shopInfo,
                e.cartRevision = q(null === o || void 0 === o || null === (a = o.shopInfo) || void 0 === a ? void 0 : a.cartRevision),
                e.alertInfo = null === o || void 0 === o ? void 0 : o.alertInfo,
                e.popDialogData = null === o || void 0 === o ? void 0 : o.popDialogData,
                e.attentionInfo = null === o || void 0 === o ? void 0 : o.attentionInfo,
                e.recId = null === o || void 0 === o ? void 0 : o.recId
            },
            setShopHeader: function(e, o) {
                var a = o.compList
                  , n = void 0 === a ? [] : a
                  , t = n.find((function(e) {
                    var o, a = null === e || void 0 === e || null === (o = e.componentV2) || void 0 === o ? void 0 : o.type;
                    return 5 === +a
                }
                ));
                e.shopHeader = (null === t || void 0 === t ? void 0 : t.data) || {}
            },
            setItemDetail: function(e, o) {
                e.showCateItemDetail = o
            },
            setCartInfo: function(e, o) {
                e.cartInfo = o
            },
            updateCartRevision: function(e, o) {
                e.cartRevision = o.cartRevision
            }
        }
          , V = {
            shopIndex: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r, s, c;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = {},
                                a.prev = 2,
                                a.next = 5,
                                d.Z.shopIndex(o);
                            case 5:
                                t = a.sent,
                                r = t,
                                s = r.shopHeader,
                                c = void 0 === s ? {} : s,
                                n("setShopData", t),
                                n("setShopHeader", c),
                                a.next = 14;
                                break;
                            case 11:
                                return a.prev = 11,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 14:
                                return a.abrupt("return", t);
                            case 15:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 11]])
                }
                )))()
            },
            itemDetail: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = {},
                                a.prev = 2,
                                a.next = 5,
                                d.Z.itemDetail(o);
                            case 5:
                                t = a.sent,
                                n("setItemDetail", t),
                                a.next = 12;
                                break;
                            case 9:
                                return a.prev = 9,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 12:
                                return a.abrupt("return", t);
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            addItem: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var t, r, s, c, u, l, p, _, m, f, v, g, h, C, y, b, A, F, I;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return t = e.commit,
                                r = e.state,
                                s = e.rootState,
                                c = o.nodeList,
                                u = o.mduId,
                                l = r.shopInfo.shopId,
                                p = r.cartRevision,
                                _ = s.cart.revision,
                                m = "number" === typeof _,
                                m ? (f = _ + 1,
                                t("cart/setRevision", {
                                    revision: f
                                }, {
                                    root: !0
                                })) : (f = p + 1,
                                t("updateCartRevision", {
                                    cartRevision: f
                                })),
                                v = {},
                                a.prev = 7,
                                t("cart/setLoading", {
                                    loading: !0
                                }, {
                                    root: !0
                                }),
                                C = {
                                    shopId: l,
                                    nodeList: c,
                                    mduId: u
                                },
                                f && (C.revision = f),
                                a.next = 13,
                                d.Z.addItem(C);
                            case 13:
                                v = a.sent,
                                v = x.transCartInfo(v),
                                null !== (g = v) && void 0 !== g && null !== (h = g.toast) && void 0 !== h && h.content && (I = (0,
                                M.cn)("special_cate_limit", null === (y = v) || void 0 === y || null === (b = y.toast) || void 0 === b ? void 0 : b.strategy),
                                I && n["default"].prototype.$message.warning(null === (A = v) || void 0 === A || null === (F = A.toast) || void 0 === F ? void 0 : F.content)),
                                t("cart/setLoading", {
                                    loading: !1
                                }, {
                                    root: !0
                                }),
                                t("cart/setCartInfo", v, {
                                    root: !0
                                }),
                                a.next = 24;
                                break;
                            case 20:
                                return a.prev = 20,
                                a.t0 = a["catch"](7),
                                t("cart/setLoading", {
                                    loading: !1
                                }, {
                                    root: !0
                                }),
                                a.abrupt("return", a.t0);
                            case 24:
                                return a.abrupt("return", v);
                            case 25:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[7, 20]])
                }
                )))()
            }
        }
          , z = {
            namespaced: !0,
            state: U,
            mutations: B,
            actions: V
        }
          , j = {
            couponList: [],
            couponLoading: !1,
            sidebarCouponLoading: !1,
            availableCouponList: [],
            unavailableCouponList: []
        }
          , G = {
            setCouponList: function(e, o) {
                e.couponList = o
            },
            setCouponLoading: function(e, o) {
                e.couponLoading = o
            },
            setSidebarCouponLoading: function(e, o) {
                e.sidebarCouponLoading = o
            },
            setAvailableCouponList: function(e, o) {
                e.availableCouponList = o
            },
            setUnavailableCouponList: function(e, o) {
                e.unavailableCouponList = o
            }
        }
          , H = {
            fetchCouponList: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r, s, c;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = e.dispatch,
                                r = {},
                                a.prev = 2,
                                n("setCouponLoading", !0),
                                a.next = 6,
                                d.Z.fetchCouponList(o);
                            case 6:
                                r = a.sent,
                                c = null === (s = r) || void 0 === s ? void 0 : s.couponList.map((function(e) {
                                    return (0,
                                    _.Z)((0,
                                    _.Z)({}, e), {}, {
                                        couponAmount: e.originalPrice,
                                        couponAmountSplit: e.originalPriceSplit
                                    })
                                }
                                )),
                                n("setCouponList", c),
                                t("filterCouponList"),
                                a.next = 15;
                                break;
                            case 12:
                                return a.prev = 12,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 15:
                                return n("setCouponLoading", !1),
                                a.abrupt("return", r);
                            case 17:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 12]])
                }
                )))()
            },
            filterCouponList: function(e, o) {
                var a = this;
                return (0,
                s.Z)((0,
                i.Z)().mark((function o() {
                    var n, t, r, s, d, c;
                    return (0,
                    i.Z)().wrap((function(o) {
                        while (1)
                            switch (o.prev = o.next) {
                            case 0:
                                n = e.commit,
                                t = e.state,
                                r = [],
                                s = [],
                                d = !0,
                                c = "",
                                t.couponList.forEach((function(e, o) {
                                    e.couponItemId && (d && (a.couponSelectIndex = o,
                                    d = !1),
                                    c = {
                                        couponItemIndex: o
                                    }),
                                    2 === e.availableStatus ? s.push((0,
                                    _.Z)((0,
                                    _.Z)((0,
                                    _.Z)({}, e), c), {}, {
                                        couponAmount: e.originalPrice,
                                        couponAmountSplit: e.originalPriceSplit
                                    })) : r.push((0,
                                    _.Z)((0,
                                    _.Z)((0,
                                    _.Z)({}, e), c), {}, {
                                        couponAmount: e.originalPrice,
                                        couponAmountSplit: e.originalPriceSplit
                                    }))
                                }
                                )),
                                n("setAvailableCouponList", r),
                                n("setUnavailableCouponList", s);
                            case 8:
                            case "end":
                                return o.stop()
                            }
                    }
                    ), o)
                }
                )))()
            },
            cartRedeem: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                n = {},
                                a.next = 4,
                                d.Z.cartRedeem(o);
                            case 4:
                                return n = a.sent,
                                a.abrupt("return", n);
                            case 6:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a)
                }
                )))()
            },
            getWalletCoupons: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = {},
                                a.prev = 2,
                                n("setSidebarCouponLoading", !0),
                                a.next = 6,
                                d.Z.getWalletCoupons(o);
                            case 6:
                                t = a.sent,
                                a.next = 12;
                                break;
                            case 9:
                                return a.prev = 9,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 12:
                                return n("setSidebarCouponLoading", !1),
                                a.abrupt("return", t);
                            case 14:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            sidebarExchange: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                n = {},
                                a.next = 4,
                                d.Z.sidebarExchange(o);
                            case 4:
                                return n = a.sent,
                                a.abrupt("return", n);
                            case 6:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a)
                }
                )))()
            },
            getProductList: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                n = {},
                                a.prev = 2,
                                a.next = 5,
                                d.Z.productList(o);
                            case 5:
                                n = a.sent,
                                a.next = 11;
                                break;
                            case 8:
                                return a.prev = 8,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 11:
                                return a.abrupt("return", n);
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 8]])
                }
                )))()
            }
        }
          , Y = {
            namespaced: !0,
            state: j,
            mutations: G,
            actions: H
        }
          , W = (a(26699),
        a(32023),
        a(68309),
        a(25651))
          , X = {
            loading: !1,
            recId: "",
            billAlertInfo: "",
            billInfo: {},
            alertInfo: {},
            compList: [],
            compMap: {},
            remark: null,
            cateInfo: null,
            checkInfoList: []
        }
          , K = {
            setBillInfo: function(e, o) {
                var a = o.recId
                  , n = void 0 === a ? "" : a
                  , t = o.sections
                  , r = void 0 === t ? [] : t
                  , i = o.checkInfo
                  , s = void 0 === i ? {} : i
                  , d = []
                  , c = {};
                if (r.forEach((function(e) {
                    e.components && e.components.forEach((function(e) {
                        d.push(e)
                    }
                    ))
                }
                )),
                d.length > 0 && d.forEach((function(e) {
                    c[e.type] || (c[e.type] = []),
                    c[e.type].push(e)
                }
                )),
                e.recId = n,
                e.billInfo = o,
                e.compList = d,
                e.alertInfo = (null === o || void 0 === o ? void 0 : o.alert) || {},
                e.compMap = c,
                e.remark = c[8] ? c[8][0] : null,
                e.cateInfo = c[5] ? c[5][0] : null,
                e.checkInfoList = [],
                s) {
                    var u = s.checkList || [];
                    if (u.length > 0) {
                        var l, p, _ = u[0], m = u[1];
                        if (_ && _.data.forEach((function(o) {
                            [W.ct.ADDRESS_INFO, W.ct.DELIVERY_INFO, W.ct.ETA_INFO, W.ct.PAY_INFO].includes(+o.type) && e.checkInfoList.push({
                                title: (null === o || void 0 === o ? void 0 : o.content) || []
                            })
                        }
                        )),
                        m)
                            if (+(null === m || void 0 === m || null === (l = m.data[0]) || void 0 === l ? void 0 : l.type) === W.ct.DISHES_INFO)
                                e.checkInfoList.push({
                                    title: [{
                                        text: (null === m || void 0 === m ? void 0 : m.name) || ""
                                    }] || 0,
                                    itemContent: (null === m || void 0 === m || null === (p = m.data[0]) || void 0 === p ? void 0 : p.content) || []
                                })
                    }
                }
            },
            setBillAlertInfo: function(e, o) {
                var a = o.alertInfo
                  , n = void 0 === a ? {} : a
                  , t = n.content
                  , r = void 0 === t ? "" : t;
                e.billAlertInfo = r
            }
        }
          , Q = {
            getBillInfoFastBuy: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.state,
                                a.prev = 1,
                                a.next = 4,
                                d.Z.apiFastBuy(o);
                            case 4:
                                return n = a.sent,
                                n && (n = x.transBillInfo(n)),
                                a.abrupt("return", n);
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](1);
                            case 11:
                                return a.abrupt("return", !1);
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[1, 9]])
                }
                )))()
            },
            getBillInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.apiBillInfo(o);
                            case 5:
                                r = a.sent,
                                r && (r = x.transBillInfo(r)),
                                n("setBillInfo", r),
                                a.next = 12;
                                break;
                            case 10:
                                a.prev = 10,
                                a.t0 = a["catch"](2);
                            case 12:
                                t.loading = !1;
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 10]])
                }
                )))()
            },
            updateBillInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.apiBillUpdate(o);
                            case 5:
                                r = a.sent,
                                r && (r = x.transBillInfo(r)),
                                r = x.transBillInfo(r),
                                n("setBillInfo", r),
                                a.next = 13;
                                break;
                            case 11:
                                a.prev = 11,
                                a.t0 = a["catch"](2);
                            case 13:
                                t.loading = !1;
                            case 14:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 11]])
                }
                )))()
            },
            getBillAlert: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.apiBillAlert(o);
                            case 5:
                                r = a.sent,
                                n("setBillAlertInfo", r),
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](2);
                            case 11:
                                t.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            recoveryBill: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r, s, c;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                if (e.commit,
                                e.state,
                                n = o.orderId,
                                t = o.paymentError,
                                r = o.shouldCancelOrder,
                                s = void 0 === r || r,
                                a.prev = 2,
                                a.t0 = s,
                                !a.t0) {
                                    a.next = 7;
                                    break
                                }
                                return a.next = 7,
                                d.Z.cancelOrder({
                                    orderId: n,
                                    paymentError: t
                                });
                            case 7:
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t1 = a["catch"](2);
                            case 11:
                                return a.next = 13,
                                d.Z.recoveryCart({
                                    orderId: n
                                });
                            case 13:
                                return c = a.sent,
                                c = x.transBillInfo(c),
                                a.abrupt("return", c);
                            case 16:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            }
        }
          , J = {
            namespaced: !0,
            state: X,
            mutations: K,
            actions: Q
        };
        function $(e, o) {
            var a = null;
            return e.forEach((function(e) {
                e.mduId === o && (a = e)
            }
            )),
            a
        }
        function ee(e) {
            return e.map((function(e) {
                return {
                    mduId: e.mduId,
                    amount: e.amount
                }
            }
            ))
        }
        function oe(e, o) {
            var a = "";
            return e.forEach((function(e) {
                e.itemId === o && (a = e.mduId)
            }
            )),
            a
        }
        function ae(e) {
            e()
        }
        function ne(e) {
            return void 0 === e ? e : Math.floor(Number(e) / 100)
        }
        var te = "_backupAmount"
          , re = 1e3
          , ie = (0,
        f.Z)(ae, re)
          , se = 0
          , de = {
            cartInfo: {},
            cartId: "",
            revision: "",
            prices: {},
            items: [],
            golbalbills: [],
            loading: !1,
            allLoading: !1
        }
          , ce = {
            setCartInfo: function(e, o) {
                e.cartInfo = o,
                e.cartId = null === o || void 0 === o ? void 0 : o.cartId,
                e.revision = ne(null === o || void 0 === o ? void 0 : o.revision),
                e.prices = null === o || void 0 === o ? void 0 : o.prices,
                e.items = null === o || void 0 === o ? void 0 : o.items
            },
            setTempItem: function(e, o) {
                var a = o.amount
                  , n = o.mduId
                  , t = $(e.items, n);
                void 0 === t[te] && (t[te] = t.amount),
                t.amount = a
            },
            setRevision: function(e, o) {
                e.revision = o.revision
            },
            setLoading: function(e, o) {
                e.loading = o.loading
            },
            setAllLoading: function(e, o) {
                e.allLoading = o
            },
            setBillList: function(e, o) {
                e.golbalbills = o.bills
            }
        }
          , ue = {
            addOrUpdateItem: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                n = {},
                                a.prev = 2,
                                a.next = 5,
                                d.Z.addOrUpdateItem(o);
                            case 5:
                                n = a.sent,
                                a.next = 11;
                                break;
                            case 8:
                                return a.prev = 8,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 11:
                                return a.abrupt("return", n);
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 8]])
                }
                )))()
            },
            cartInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = o.shopId,
                                r = {},
                                a.prev = 3,
                                a.next = 6,
                                d.Z.cartInfo({
                                    shopId: t
                                });
                            case 6:
                                r = a.sent,
                                r = x.transCartInfo(r),
                                n("setCartInfo", r),
                                a.next = 14;
                                break;
                            case 11:
                                return a.prev = 11,
                                a.t0 = a["catch"](3),
                                a.abrupt("return", !1);
                            case 14:
                                return a.abrupt("return", r);
                            case 15:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[3, 11]])
                }
                )))()
            },
            setItemsAmount: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var t, r, c, u;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                t = e.commit,
                                r = e.state,
                                c = o.amount,
                                u = o.mduId,
                                t("setLoading", {
                                    loading: !0
                                }),
                                t("setTempItem", {
                                    amount: c,
                                    mduId: u
                                }),
                                ++se,
                                ie((0,
                                s.Z)((0,
                                i.Z)().mark((function e() {
                                    var o, a, s, c, u, l, p, _, m, f, v, g, h;
                                    return (0,
                                    i.Z)().wrap((function(e) {
                                        while (1)
                                            switch (e.prev = e.next) {
                                            case 0:
                                                return o = se,
                                                a = r.cartId,
                                                s = r.revision,
                                                s += 1,
                                                t("setRevision", {
                                                    revision: s
                                                }),
                                                c = ee(r.items),
                                                u = {
                                                    cartId: a,
                                                    content: c,
                                                    revision: s
                                                },
                                                l = {},
                                                e.prev = 7,
                                                e.next = 10,
                                                d.Z.setItemsAmount(u);
                                            case 10:
                                                l = e.sent,
                                                l = x.transCartInfo(l) || {},
                                                o === se && (t("setCartInfo", l),
                                                t("setLoading", {
                                                    loading: !1
                                                })),
                                                null !== (p = l) && void 0 !== p && null !== (_ = p.toast) && void 0 !== _ && _.content && (h = (0,
                                                M.cn)("special_cate_limit", null === (m = l) || void 0 === m || null === (f = m.toast) || void 0 === f ? void 0 : f.strategy),
                                                h && n["default"].prototype.$message.warning(null === (v = l) || void 0 === v || null === (g = v.toast) || void 0 === g ? void 0 : g.content)),
                                                e.next = 19;
                                                break;
                                            case 16:
                                                e.prev = 16,
                                                e.t0 = e["catch"](7),
                                                o === se && t("setLoading", {
                                                    loading: !1
                                                });
                                            case 19:
                                            case "end":
                                                return e.stop()
                                            }
                                    }
                                    ), e, null, [[7, 16]])
                                }
                                ))));
                            case 6:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a)
                }
                )))()
            },
            reduceAmountToZero: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r, s, c, u, l, p, _, m;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                r = o.amount,
                                s = o.nodeId,
                                c = oe(t.items, s),
                                n("setLoading", {
                                    loading: !0
                                }),
                                u = t.cartId,
                                l = t.revision,
                                l += 1,
                                n("setRevision", {
                                    revision: l
                                }),
                                p = [{
                                    mduId: c,
                                    amount: r
                                }],
                                _ = {
                                    cartId: u,
                                    content: p,
                                    revision: l
                                },
                                m = {},
                                a.prev = 10,
                                a.next = 13,
                                d.Z.setItemsAmount(_);
                            case 13:
                                m = a.sent,
                                m = x.transCartInfo(m),
                                n("setCartInfo", m),
                                n("setLoading", {
                                    loading: !1
                                }),
                                a.next = 22;
                                break;
                            case 19:
                                a.prev = 19,
                                a.t0 = a["catch"](10),
                                n("setLoading", {
                                    loading: !1
                                });
                            case 22:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[10, 19]])
                }
                )))()
            },
            golbalBillList: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = {},
                                a.prev = 2,
                                n("setAllLoading", !0),
                                a.next = 6,
                                d.Z.golbalBillList(o);
                            case 6:
                                t = a.sent,
                                t = x.transBillList(t),
                                n("setBillList", t),
                                n("setAllLoading", !1),
                                a.next = 15;
                                break;
                            case 12:
                                return a.prev = 12,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 15:
                                return a.abrupt("return", t);
                            case 16:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 12]])
                }
                )))()
            },
            golbalCartClear: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = {},
                                a.prev = 2,
                                n("setAllLoading", !0),
                                a.next = 6,
                                d.Z.golbalCartClear(o);
                            case 6:
                                t = a.sent,
                                n("setAllLoading", !1),
                                a.next = 13;
                                break;
                            case 10:
                                return a.prev = 10,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 13:
                                return n("setAllLoading", !1),
                                a.abrupt("return", t);
                            case 15:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 10]])
                }
                )))()
            }
        }
          , le = {
            namespaced: !0,
            state: de,
            mutations: ce,
            actions: ue
        }
          , pe = (a(79753),
        a(25241))
          , _e = (a(34354),
        a(75923))
          , me = (a(39248),
        a(4224),
        (0,
        _e.I)())
          , fe = (me.lang,
        me.appVersion,
        me.lat,
        me.lng,
        me.cityId,
        {
            extraInfoList: [],
            selectedMent: {},
            selectedCard: {},
            cashList: {},
            posList: {},
            payPayList: {},
            cardLoading: !1
        })
          , ve = {
            setPayment: function(e, o) {
                var a = Array.isArray(null === o || void 0 === o ? void 0 : o.payments) && (null === o || void 0 === o ? void 0 : o.payments.find((function(e) {
                    return +e.channelID === pe.QF.CHANNEL_CREDIT_CARD
                }
                ))) || {};
                Array.isArray(null === a || void 0 === a ? void 0 : a.extraInfoList) && (null === a || void 0 === a || a.extraInfoList.map((function(e) {
                    e.channelID = a.channelID
                }
                ))),
                e.extraInfoList = a.extraInfoList,
                e.cashList = Array.isArray(null === o || void 0 === o ? void 0 : o.payments) && (null === o || void 0 === o ? void 0 : o.payments.find((function(e) {
                    return +e.channelID === pe.QF.CHANNEL_CASH
                }
                ))) || {},
                e.posList = Array.isArray(null === o || void 0 === o ? void 0 : o.payments) && (null === o || void 0 === o ? void 0 : o.payments.find((function(e) {
                    return +e.channelID === pe.QF.CHANNEL_POS
                }
                ))) || {},
                e.payPayList = Array.isArray(null === o || void 0 === o ? void 0 : o.payments) && (null === o || void 0 === o ? void 0 : o.payments.find((function(e) {
                    return +e.channelID === pe.QF.CHANNEL_PAYPAY
                }
                ))) || {}
            },
            setSelectedMent: function(e, o) {
                e.selectedMent = o
            },
            setSelectedCard: function(e, o) {
                e.selectedCard = o
            },
            setToken: function(e, o) {
                e.token = null === o || void 0 === o ? void 0 : o.token
            },
            setCardLoading: function(e, o) {
                e.cardLoading = o
            },
            delPayDataMutations: function(e) {
                e.extraInfoList = [],
                e.cashList = {},
                e.posList = {},
                e.payPayList = {}
            }
        }
          , ge = {
            getPayInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                t = {},
                                a.prev = 2,
                                a.next = 5,
                                d.Z.getPayInfo(o);
                            case 5:
                                t = a.sent,
                                n("setPayment", t),
                                a.next = 12;
                                break;
                            case 9:
                                return a.prev = 9,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 12:
                                return a.abrupt("return", t);
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            delPayData: function(e) {
                var o = e.commit;
                o("delPayDataMutations")
            }
        }
          , he = {
            namespaced: !0,
            state: fe,
            mutations: ve,
            actions: ge
        }
          , Ce = {
            cancelOrder: {
                updateCancelSuccessText: "",
                updateCancelSuccessTip: ""
            }
        }
          , ye = {
            updateCancelOrderInfo: function(e, o) {
                e.cancelOrder = (0,
                _.Z)((0,
                _.Z)({}, e.cancelOrder), o)
            }
        }
          , be = {}
          , Ae = {
            namespaced: !0,
            state: Ce,
            mutations: ye,
            actions: be
        }
          , Fe = (a(47042),
        a(7218))
          , Ie = (a(81981),
        {
            errno: 0,
            listErrno: 0,
            loading: !1,
            page: 0,
            orderList: [],
            hasMore: !1,
            unfinished: !1,
            ordersInfos: [],
            layoutCards: {},
            orderData: {},
            evaTagList: {},
            evaInfo: {},
            serverApiTime: 0,
            debtRepayLoading: !1
        })
          , Ee = {
            setOrderList: function(e, o) {
                var a;
                (a = e.orderList).push.apply(a, (0,
                m.Z)(o.orderList)),
                e.hasMore = !!o.haveNext,
                e.unfinished = o.unfinished,
                e.hasMore && e.page++
            },
            refreshOrderList: function() {
                Ie.page = 0,
                Ie.orderList.length = 0
            },
            setPageBatchInfo: function(e, o) {
                var a, n = null === o || void 0 === o ? void 0 : o.orders[0];
                e.orderData = null === n || void 0 === n ? void 0 : n.orderData,
                e.serverApiTime = null === (a = (0,
                Fe.R7)(o)) || void 0 === a ? void 0 : a.time;
                var t = {};
                null === n || void 0 === n || n.layouts.map((function(e) {
                    null === e || void 0 === e || e.cards.map((function(e) {
                        var o = e.template.slice(4);
                        t[o] = e
                    }
                    ))
                }
                )),
                e.layoutCards = (0,
                _.Z)({}, t),
                e.ordersInfos = null === o || void 0 === o ? void 0 : o.orders
            },
            setEvaTagList: function(e, o) {
                e.evaTagList = o
            },
            setEvaInfo: function(e, o) {
                e.evaInfo = o
            },
            setOrderLoading: function(e, o) {
                e.debtRepayLoading = o
            }
        }
          , De = {
            getEvaTagList: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                a.prev = 1,
                                a.next = 4,
                                d.Z.apiOrderEvaTagList(o);
                            case 4:
                                t = a.sent,
                                n("setEvaTagList", t),
                                a.next = 10;
                                break;
                            case 8:
                                a.prev = 8,
                                a.t0 = a["catch"](1);
                            case 10:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[1, 8]])
                }
                )))()
            },
            postEvaInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                a.prev = 1,
                                a.next = 4,
                                d.Z.apiOrderPostEva(o);
                            case 4:
                                a.next = 8;
                                break;
                            case 6:
                                a.prev = 6,
                                a.t0 = a["catch"](1);
                            case 8:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[1, 6]])
                }
                )))()
            },
            getEvaInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                e.state,
                                a.prev = 1,
                                a.next = 4,
                                d.Z.apiOrderGetEvaInfo(o);
                            case 4:
                                t = a.sent,
                                n("setEvaInfo", t),
                                a.next = 10;
                                break;
                            case 8:
                                a.prev = 8,
                                a.t0 = a["catch"](1);
                            case 10:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[1, 8]])
                }
                )))()
            },
            getOrderList: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                a.prev = 1,
                                0 == o.pageNum && n("refreshOrderList"),
                                a.next = 5,
                                d.Z.apiOrderList(o);
                            case 5:
                                r = a.sent,
                                n("setOrderList", r),
                                t.listErrno = 0,
                                a.next = 13;
                                break;
                            case 10:
                                a.prev = 10,
                                a.t0 = a["catch"](1),
                                t.listErrno = a.t0.errno;
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[1, 10]])
                }
                )))()
            },
            getPageBatchInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.orderPageBatch(o);
                            case 5:
                                return r = a.sent,
                                n("setPageBatchInfo", r),
                                t.errno = 0,
                                t.loading = !1,
                                a.abrupt("return", r);
                            case 12:
                                return a.prev = 12,
                                a.t0 = a["catch"](2),
                                t.errno = a.t0.errno,
                                t.loading = !1,
                                a.abrupt("return", null === a.t0 || void 0 === a.t0 ? void 0 : a.t0.data);
                            case 17:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 12]])
                }
                )))()
            },
            getOrderStatus: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r, s, c;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                e.state,
                                n = o.orderId,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.getOrderStatus({
                                    orderId: n
                                });
                            case 5:
                                return s = a.sent,
                                c = null === s || void 0 === s || null === (t = s.orders) || void 0 === t || null === (r = t[0]) || void 0 === r ? void 0 : r.orderData.status,
                                a.abrupt("return", {
                                    isInPay: c < 100,
                                    isPaid: c >= 100 && c < 900,
                                    isCancel: c >= 900
                                });
                            case 10:
                                return a.prev = 10,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", {
                                    isInPay: !1,
                                    isPaid: !1,
                                    isCancel: !1
                                });
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 10]])
                }
                )))()
            },
            getConfirmMeal: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                n = e.state,
                                n.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.confirmMeal(o);
                            case 5:
                                n.errno = 0,
                                a.next = 11;
                                break;
                            case 8:
                                a.prev = 8,
                                a.t0 = a["catch"](2),
                                n.errno = a.t0.errno;
                            case 11:
                                n.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 8]])
                }
                )))()
            }
        }
          , Se = {
            namespaced: !0,
            state: Ie,
            mutations: Ee,
            actions: De
        }
          , we = {
            loading: !1,
            efoCateBuyBtnWrap: {},
            popData: {}
        }
          , Pe = {
            setCommonPopData: function(e, o) {
                e.popData = o
            },
            setEfoCateBuyBtnWrap: function(e, o) {
                var a = o.index
                  , n = o.clear
                  , t = o.btn
                  , r = o.title;
                if (n)
                    e.efoCateBuyBtnWrap = {};
                else {
                    var i = e.efoCateBuyBtnWrap
                      , s = i.btnList
                      , d = void 0 === s ? [] : s
                      , c = i.titleList
                      , u = void 0 === c ? [] : c;
                    t && d.push(a),
                    r && u.push(a),
                    e.efoCateBuyBtnWrap = {
                        btnList: d,
                        titleList: u
                    }
                }
            }
        }
          , Le = {
            getActPopFun: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.apiGetCommonPopup(o);
                            case 5:
                                r = a.sent,
                                n("setCommonPopData", r),
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](2);
                            case 11:
                                t.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            }
        }
          , Re = {
            namespaced: !0,
            state: we,
            mutations: Pe,
            actions: Le
        }
          , Oe = {
            loading: !1,
            userInfo: {}
        }
          , Te = {
            setUserInfo: function(e, o) {
                e.userInfo = o
            }
        }
          , Ze = {
            updateUserInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.updateUserInfo(o);
                            case 5:
                                r = a.sent,
                                n("setUserInfo", r),
                                a.next = 11;
                                break;
                            case 9:
                                a.prev = 9,
                                a.t0 = a["catch"](2);
                            case 11:
                                t.loading = !1;
                            case 12:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            }
        }
          , ke = {
            namespaced: !0,
            state: Oe,
            mutations: Te,
            actions: Ze
        }
          , Ne = a(46371)
          , xe = {
            errno: 0,
            loading: !1,
            pageStatus: "",
            orderStatus: "",
            orderData: {},
            receivedCode: {},
            orderDesc: {},
            riderInfo: {},
            serverApiTime: 0
        }
          , Me = {
            setPageInfo: function(e, o) {
                var a, n = o.pageStatus, t = void 0 === n ? -1 : n, r = o.orderData, i = void 0 === r ? {} : r, s = o.receivedCode, d = void 0 === s ? {} : s, c = o.orderDesc, u = void 0 === c ? {} : c, l = o.riderInfo, p = void 0 === l ? {} : l;
                t === Ne.u.complete ? e.orderStatus = Ne.D.FLASH_FINISH : t === Ne.u.cancel ? e.orderStatus = Ne.D.FLASH_ABNORMAL : e.orderStatus = null === i || void 0 === i ? void 0 : i.status,
                e.pageStatus = t,
                e.orderData = i,
                e.receivedCode = d,
                e.orderDesc = u,
                e.riderInfo = p,
                e.serverApiTime = null === (a = (0,
                Fe.R7)(o)) || void 0 === a ? void 0 : a.time
            }
        }
          , qe = {
            getOrderDetailInfo: function(e, o) {
                return (0,
                s.Z)((0,
                i.Z)().mark((function a() {
                    var n, t, r;
                    return (0,
                    i.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = e.state,
                                t.loading = !0,
                                a.prev = 2,
                                a.next = 5,
                                d.Z.apiEntregaOrderDetail(o);
                            case 5:
                                return r = a.sent,
                                n("setPageInfo", r),
                                t.errno = 0,
                                t.loading = !1,
                                a.abrupt("return", r);
                            case 12:
                                return a.prev = 12,
                                a.t0 = a["catch"](2),
                                t.errno = a.t0.errno,
                                t.loading = !1,
                                a.abrupt("return", null === a.t0 || void 0 === a.t0 ? void 0 : a.t0.data);
                            case 17:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 12]])
                }
                )))()
            }
        }
          , Ue = {
            namespaced: !0,
            state: xe,
            mutations: Me,
            actions: qe
        }
          , Be = {
            common: r.Z,
            feed: p,
            address: O,
            store: z,
            coupon: Y,
            bill: J,
            cart: le,
            pay: he,
            afterSales: Ae,
            order: Se,
            act: Re,
            user: ke,
            entrega: Ue
        };
        n["default"].use(t["default"]);
        var Ve = new t["default"].Store({
            modules: Be
        })
    },
    38912: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return I
            }
        });
        var n, t = a(86080), r = a(51907), i = a(85617), s = a(55102), d = a(89898), c = a(63047), u = a(45226), l = a(27594), p = a(54503), _ = (a(41539),
        a(21703),
        a(96647),
        a(94842)), m = {
            SUCCESS: 200,
            ACCESS_DENIED: 1,
            UNKNOWN_ERROR: 2,
            TIMEOUT: 3,
            NOT_SUPPORTED: 4
        }, f = (n = {},
        (0,
        p.Z)(n, m.SUCCESS, "定位成功"),
        (0,
        p.Z)(n, m.ACCESS_DENIED, "用户拒绝了位置授权请求"),
        (0,
        p.Z)(n, m.UNKNOWN_ERROR, "无法获取位置信息（设备/网络异常）"),
        (0,
        p.Z)(n, m.TIMEOUT, "定位请求超时"),
        (0,
        p.Z)(n, m.NOT_SUPPORTED, "浏览器不支持定位API"),
        n), v = function() {
            function e() {
                var o = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
                (0,
                u.Z)(this, e),
                this.defaultOptions = {
                    enableHighAccuracy: !1,
                    timeout: 5e3,
                    maximumAge: 0,
                    fallbackTimeout: 3e3
                },
                this.options = (0,
                t.Z)((0,
                t.Z)({}, this.defaultOptions), o),
                this.watchId = null,
                this.isSupported = this.checkSupport()
            }
            return (0,
            l.Z)(e, [{
                key: "checkSupport",
                value: function() {
                    return !(!navigator || !navigator.geolocation) || (console.warn("UserCurrentOrientation: 当前浏览器不支持地理位置定位API"),
                    !1)
                }
            }, {
                key: "getCurrentPosition",
                value: function() {
                    var e = this;
                    if (!Promise)
                        throw new Error("UserCurrentOrientation: 当前环境不支持Promise，请引入Promise polyfill");
                    return new Promise((function(o, a) {
                        e.isSupported ? e.fetchPosition(e.options).then((function(a) {
                            (0,
                            _.y_)(1),
                            o(e.formatPosition(a))
                        }
                        ))["catch"]((function(n) {
                            3 === n.code && e.options.enableHighAccuracy ? (console.log("UserCurrentOrientation: 高精度定位超时，尝试低精度降级定位"),
                            e.fetchPosition((0,
                            t.Z)((0,
                            t.Z)({}, e.options), {}, {
                                enableHighAccuracy: !1,
                                timeout: e.options.fallbackTimeout
                            })).then((function(a) {
                                o(e.formatPosition(a))
                            }
                            ))["catch"]((function(o) {
                                (0,
                                _.y_)(0),
                                a(e.createError(o.code, o.message))
                            }
                            ))) : a(e.createError(n.code, n.message))
                        }
                        )) : a(e.createError(4, "浏览器不支持地理位置定位API"))
                    }
                    ))
                }
            }, {
                key: "watchPosition",
                value: function(e, o) {
                    var a = this;
                    this.isSupported ? this.watchId = navigator.geolocation.watchPosition((function(o) {
                        return e(a.formatPosition(o))
                    }
                    ), (function(e) {
                        return o(a.createError(e.code, e.message))
                    }
                    ), this.options) : o(this.createError(4, "浏览器不支持地理位置定位API"))
                }
            }, {
                key: "clearWatch",
                value: function() {
                    this.watchId && (navigator.geolocation.clearWatch(this.watchId),
                    this.watchId = null)
                }
            }, {
                key: "fetchPosition",
                value: function(e) {
                    var o = this;
                    return new Promise((function(a, n) {
                        navigator.geolocation.getCurrentPosition((function(e) {
                            return a(e)
                        }
                        ), (function(e) {
                            return n(o.createError(e.code, e.message))
                        }
                        ), e)
                    }
                    ))
                }
            }, {
                key: "formatPosition",
                value: function(e) {
                    var o, a, n, t;
                    return console.log("UserCurrentOrientation：", {
                        lat: null === e || void 0 === e || null === (o = e.coords) || void 0 === o ? void 0 : o.latitude,
                        lng: null === e || void 0 === e || null === (a = e.coords) || void 0 === a ? void 0 : a.longitude
                    }),
                    {
                        code: m.SUCCESS,
                        data: {
                            lat: null === e || void 0 === e || null === (n = e.coords) || void 0 === n ? void 0 : n.latitude,
                            lng: null === e || void 0 === e || null === (t = e.coords) || void 0 === t ? void 0 : t.longitude
                        },
                        message: f[m.SUCCESS]
                    }
                }
            }, {
                key: "createError",
                value: function(e, o) {
                    return {
                        code: e,
                        message: o || f[e] || "未知定位错误",
                        type: "ERROR_".concat(e)
                    }
                }
            }]),
            e
        }(), g = new v, h = a(57207), C = a(79186), y = a(11138), b = {
            isH5: !1,
            isPayCallback: !1,
            openedCityList: [],
            token: "",
            uid: "",
            locale: "",
            country: "MX",
            isLogin: !1,
            isShowDeepLinkBanner: !1,
            sidebar: {
                banner: null,
                selfInfo: {},
                sideList: [{
                    items: []
                }, {
                    items: []
                }]
            },
            sideMap: {
                orders: {
                    icon: "icon-outlined_order"
                },
                payment: {
                    icon: "icon-outlined_payment"
                },
                messages: {
                    icon: "icon-outlined_message"
                },
                help: {
                    icon: "icon-outlined_help"
                },
                settings: {
                    icon: "icon-outlined_setting"
                },
                promotions: {
                    icon: "icon-outlined_special"
                },
                favorite: {
                    icon: "icon-outlined_collection"
                },
                invite: {
                    icon: "icon-outline_invitefriends"
                }
            },
            userInfo: {
                firstName: "",
                lastName: "",
                phone: "",
                callingCode: ""
            },
            clientHeight: "",
            userLocationInfo: {},
            latLngStatue: !1
        }, A = {
            setClientHeightState: function(e, o) {
                e.clientHeight = o
            },
            setIsH5State: function(e, o) {
                e.isH5 = o
            },
            serIsPayCallback: function(e, o) {
                e.isPayCallback = o
            },
            setLocale: function(e, o) {
                e.locale = o
            },
            setCountry: function(e, o) {
                e.country = o
            },
            setSidebar: function(e, o) {
                var a, n;
                e.sidebar = o;
                var t = (0,
                c.oN)(null === (a = e.sidebar) || void 0 === a || null === (n = a.selfInfo) || void 0 === n ? void 0 : n.phone);
                e.sidebar.selfInfo.phone = t
            },
            setIsLogin: function(e, o) {
                e.isLogin = o
            },
            updateOpenedCityList: function(e, o) {
                e.openedCityList = o
            },
            getUserInfoMutations: function(e) {
                return (0,
                i.Z)((0,
                r.Z)().mark((function o() {
                    var a, n, t, i, u, l, p, _, m, f, v, g, h, C, y, b, A, F, I, E, D, S, w, P, L, R, O, T;
                    return (0,
                    r.Z)().wrap((function(o) {
                        while (1)
                            switch (o.prev = o.next) {
                            case 0:
                                if (t = null,
                                i = null,
                                u = null,
                                l = null,
                                null !== e && void 0 !== e && null !== (a = e.sidebar) && void 0 !== a && null !== (n = a.selfInfo) && void 0 !== n && n.phone) {
                                    o.next = 14;
                                    break
                                }
                                return o.next = 7,
                                s.Z.sidebar();
                            case 7:
                                v = o.sent,
                                t = null === v || void 0 === v || null === (p = v.selfInfo) || void 0 === p ? void 0 : p.firstName,
                                i = null === v || void 0 === v || null === (_ = v.selfInfo) || void 0 === _ ? void 0 : _.lastName,
                                u = (0,
                                c.oN)(null === v || void 0 === v || null === (m = v.selfInfo) || void 0 === m ? void 0 : m.phone),
                                l = null === v || void 0 === v || null === (f = v.selfInfo) || void 0 === f ? void 0 : f.callingCode,
                                o.next = 18;
                                break;
                            case 14:
                                t = null === e || void 0 === e || null === (g = e.sidebar) || void 0 === g || null === (h = g.selfInfo) || void 0 === h ? void 0 : h.firstName,
                                i = null === e || void 0 === e || null === (C = e.sidebar) || void 0 === C || null === (y = C.selfInfo) || void 0 === y ? void 0 : y.lastName,
                                u = null === e || void 0 === e || null === (b = e.sidebar) || void 0 === b || null === (A = b.selfInfo) || void 0 === A ? void 0 : A.phone,
                                l = null === e || void 0 === e || null === (F = e.sidebar) || void 0 === F || null === (I = F.selfInfo) || void 0 === I ? void 0 : I.callingCode;
                            case 18:
                                E = (0,
                                d.$o)("userInfo") || {},
                                D = E.firstName,
                                S = void 0 === D ? t : D,
                                w = E.lastName,
                                P = void 0 === w ? i : w,
                                L = E.phone,
                                R = void 0 === L ? u : L,
                                O = E.callingCode,
                                T = void 0 === O ? l : O,
                                e.userInfo.firstName = S,
                                e.userInfo.lastName = P,
                                e.userInfo.phone = R,
                                e.userInfo.callingCode = T;
                            case 23:
                            case "end":
                                return o.stop()
                            }
                    }
                    ), o)
                }
                )))()
            },
            setUserInfoMutations: function(e, o) {
                var a = o.firstName
                  , n = void 0 === a ? "" : a
                  , t = o.lastName
                  , r = void 0 === t ? "" : t
                  , i = o.phone
                  , s = void 0 === i ? "" : i
                  , c = o.callingCode
                  , u = void 0 === c ? "" : c;
                e.userInfo.firstName = n,
                e.userInfo.lastName = r,
                e.userInfo.phone = s,
                e.userInfo.callingCode = u,
                (0,
                d.qQ)("userInfo", o)
            },
            setIsShowDeepLinkBanner: function(e, o) {
                e.isShowDeepLinkBanner = o
            },
            setUserPosition: function(e, o) {
                e.userLocationInfo = o
            },
            setLatLngStatue: function(e, o) {
                e.latLngStatue = o
            }
        }, F = {
            setClientHeight: function(e, o) {
                var a = e.commit;
                a("setClientHeightState", o)
            },
            setIsH5: function(e, o) {
                var a = e.commit;
                a("setIsH5State", o)
            },
            getSidebar: function(e, o) {
                return (0,
                i.Z)((0,
                r.Z)().mark((function a() {
                    var n, t;
                    return (0,
                    r.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return n = e.commit,
                                t = {},
                                a.prev = 2,
                                a.next = 5,
                                s.Z.sidebar(o);
                            case 5:
                                t = a.sent,
                                n("setSidebar", t),
                                a.next = 12;
                                break;
                            case 9:
                                return a.prev = 9,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 12:
                                return a.abrupt("return", t);
                            case 13:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 9]])
                }
                )))()
            },
            getUserInfo: function(e) {
                var o = e.commit;
                o("getUserInfoMutations")
            },
            setUserInfo: function(e, o) {
                var a = e.commit;
                a("setUserInfoMutations", o)
            },
            getToken: function(e, o) {
                return (0,
                i.Z)((0,
                r.Z)().mark((function a() {
                    var n, t, i, c, u, l;
                    return (0,
                    r.Z)().wrap((function(a) {
                        while (1)
                            switch (a.prev = a.next) {
                            case 0:
                                return e.commit,
                                n = e.state,
                                t = {},
                                a.prev = 2,
                                a.next = 5,
                                s.Z.getToken(o);
                            case 5:
                                t = a.sent,
                                (0,
                                d.qQ)("ticket", null === (i = t) || void 0 === i ? void 0 : i.token),
                                (0,
                                d.qQ)("uid", null === (c = t) || void 0 === c ? void 0 : c.uid),
                                n.token = null === (u = t) || void 0 === u ? void 0 : u.token,
                                n.uid = null === (l = t) || void 0 === l ? void 0 : l.uid,
                                a.next = 15;
                                break;
                            case 12:
                                return a.prev = 12,
                                a.t0 = a["catch"](2),
                                a.abrupt("return", !1);
                            case 15:
                                return a.abrupt("return", t);
                            case 16:
                            case "end":
                                return a.stop()
                            }
                    }
                    ), a, null, [[2, 12]])
                }
                )))()
            },
            getCityList: function(e, o) {
                return (0,
                i.Z)((0,
                r.Z)().mark((function o() {
                    var a, n, t;
                    return (0,
                    r.Z)().wrap((function(o) {
                        while (1)
                            switch (o.prev = o.next) {
                            case 0:
                                return a = e.commit,
                                n = {},
                                o.prev = 2,
                                o.next = 5,
                                s.Z.getCityList({});
                            case 5:
                                n = o.sent,
                                a("updateOpenedCityList", null === (t = n) || void 0 === t ? void 0 : t.cities),
                                o.next = 12;
                                break;
                            case 9:
                                return o.prev = 9,
                                o.t0 = o["catch"](2),
                                o.abrupt("return", !1);
                            case 12:
                                return o.abrupt("return", n);
                            case 13:
                            case "end":
                                return o.stop()
                            }
                    }
                    ), o, null, [[2, 9]])
                }
                )))()
            },
            getCountry: function(e, o) {
                return (0,
                i.Z)((0,
                r.Z)().mark((function o() {
                    var a;
                    return (0,
                    r.Z)().wrap((function(o) {
                        while (1)
                            switch (o.prev = o.next) {
                            case 0:
                                return e.commit,
                                a = {},
                                o.prev = 2,
                                o.next = 5,
                                s.Z.getCountry({});
                            case 5:
                                a = o.sent,
                                o.next = 11;
                                break;
                            case 8:
                                return o.prev = 8,
                                o.t0 = o["catch"](2),
                                o.abrupt("return", !1);
                            case 11:
                                return o.abrupt("return", a);
                            case 12:
                            case "end":
                                return o.stop()
                            }
                    }
                    ), o, null, [[2, 8]])
                }
                )))()
            },
            getUserPosition: function(e, o) {
                return (0,
                i.Z)((0,
                r.Z)().mark((function o() {
                    var a, n, i, d, c, u, l, p, _;
                    return (0,
                    r.Z)().wrap((function(o) {
                        while (1)
                            switch (o.prev = o.next) {
                            case 0:
                                return n = e.commit,
                                i = h.Z.get(),
                                d = {},
                                o.prev = 3,
                                o.next = 6,
                                g.getCurrentPosition();
                            case 6:
                                d = o.sent,
                                o.next = 12;
                                break;
                            case 9:
                                o.prev = 9,
                                o.t0 = o["catch"](3),
                                d = o.t0;
                            case 12:
                                if ((null === (a = d) || void 0 === a ? void 0 : a.code) !== m.SUCCESS) {
                                    o.next = 27;
                                    break
                                }
                                return n("setLatLngStatue", !0),
                                o.prev = 14,
                                o.next = 17,
                                s.Z.getAddressByLocation((0,
                                t.Z)({}, null === (c = d) || void 0 === c ? void 0 : c.data));
                            case 17:
                                p = o.sent,
                                n("setUserPosition", (null === p || void 0 === p ? void 0 : p.address) || {}),
                                (0,
                                y.Z)(i) && null !== p && void 0 !== p && null !== (u = p.address) && void 0 !== u && null !== (l = u.poi) && void 0 !== l && l.displayName && h.Z.set((0,
                                C.o)(null === p || void 0 === p || null === (_ = p.address) || void 0 === _ ? void 0 : _.poi)),
                                o.next = 25;
                                break;
                            case 22:
                                o.prev = 22,
                                o.t1 = o["catch"](14),
                                n("setUserPosition", {});
                            case 25:
                                o.next = 29;
                                break;
                            case 27:
                                n("setUserPosition", {}),
                                n("setLatLngStatue", !1);
                            case 29:
                            case "end":
                                return o.stop()
                            }
                    }
                    ), o, null, [[3, 9], [14, 22]])
                }
                )))()
            }
        }, I = {
            namespaced: !0,
            state: b,
            mutations: A,
            actions: F
        }
    },
    57207: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return g
            }
        });
        var n = a(86080)
          , t = a(45226)
          , r = a(27594)
          , i = (a(74916),
        a(15306),
        a(38862),
        a(728))
          , s = a(57090)
          , d = function() {
            function e() {
                (0,
                t.Z)(this, e),
                this.state = {},
                this.encodeValue = ""
            }
            return (0,
            r.Z)(e, [{
                key: "_stringify",
                value: function(e) {
                    return JSON.stringify(e)
                }
            }, {
                key: "_parse",
                value: function(e) {
                    try {
                        return JSON.parse(e)
                    } catch (o) {
                        return {}
                    }
                }
            }, {
                key: "setObject",
                value: function(e) {
                    return !!(0,
                    s.Kn)(e) && (this.state = e,
                    this.encodeValue = (0,
                    i.encode)(this._stringify(this.state)),
                    !0)
                }
            }, {
                key: "_decode",
                value: function(e) {
                    if ("string" !== typeof e)
                        return (0,
                        i.decode)("");
                    try {
                        return (0,
                        i.decode)(e)
                    } catch (o) {
                        return (0,
                        i.decode)("")
                    }
                }
            }, {
                key: "setBase64String",
                value: function(e) {
                    var o = this._parse(this._decode(e));
                    return !(0,
                    s.Qr)(o) && this.setObject(o)
                }
            }, {
                key: "updateObject",
                value: function(e) {
                    return !!(0,
                    s.Kn)(e) && (this.state = Object.assign({}, this.state, e),
                    this.setObject(this.state))
                }
            }, {
                key: "isValidBase64Str",
                value: function(e) {
                    var o = this._parse(this._decode(e));
                    return !(0,
                    s.Qr)(o)
                }
            }, {
                key: "getBase64Str",
                value: function() {
                    return this.encodeValue
                }
            }, {
                key: "getObject",
                value: function() {
                    return this._parse(this._decode(this.encodeValue))
                }
            }, {
                key: "clear",
                value: function() {
                    this.state = {},
                    this.encodeValue = ""
                }
            }]),
            e
        }()
          , c = d
          , u = a(14254)
          , l = function() {
            function e() {
                (0,
                t.Z)(this, e)
            }
            return (0,
            r.Z)(e, [{
                key: "set",
                value: function(e, o) {
                    var a;
                    return null === (a = localStorage) || void 0 === a ? void 0 : a.setItem(e, o)
                }
            }, {
                key: "get",
                value: function(e) {
                    var o;
                    return null === (o = localStorage) || void 0 === o ? void 0 : o.getItem(e)
                }
            }, {
                key: "del",
                value: function(e) {
                    var o;
                    return null === (o = localStorage) || void 0 === o ? void 0 : o.removeItem(e)
                }
            }, {
                key: "setSession",
                value: function(e, o) {
                    var a;
                    return null === (a = sessionStorage) || void 0 === a ? void 0 : a.setItem(e, o)
                }
            }, {
                key: "getSession",
                value: function(e) {
                    var o;
                    return null === (o = sessionStorage) || void 0 === o ? void 0 : o.getItem(e)
                }
            }]),
            e
        }()
          , p = new l
          , _ = "pl"
          , m = "pl"
          , f = function() {
            function e() {
                (0,
                t.Z)(this, e),
                this.state = new c,
                this.storage = p
            }
            return (0,
            r.Z)(e, [{
                key: "flush",
                value: function() {
                    var e = this.storage.get(_);
                    this._validateStorage(e) && this._initStateByBase64Str(e)
                }
            }, {
                key: "watchQueryChange",
                value: function(e) {
                    var o = e[m]
                      , a = this.storage.get(_)
                      , n = this._validateQuery(o)
                      , t = this._validateQuery(a);
                    t ? this._setQuery(a, e) : n && this._setStorage(o)
                }
            }, {
                key: "_initStateByBase64Str",
                value: function(e) {
                    this.state.setBase64String(e)
                }
            }, {
                key: "_initStateByObject",
                value: function(e) {
                    this.state.setObject(e)
                }
            }, {
                key: "set",
                value: function(e) {
                    this._initStateByObject(e);
                    var o = this.state.getBase64Str();
                    this._setQuery(o),
                    this._setStorage(o)
                }
            }, {
                key: "get",
                value: function() {
                    return this.state.getObject()
                }
            }, {
                key: "_setQuery",
                value: function(e, o) {
                    var a, t, r, i, s, d, c, l = (null === u.Z || void 0 === u.Z || null === (a = u.Z.app) || void 0 === a || null === (t = a._route) || void 0 === t ? void 0 : t.query) || {}, p = (null === u.Z || void 0 === u.Z || null === (r = u.Z.app) || void 0 === r || null === (i = r._route) || void 0 === i ? void 0 : i.hash) || "";
                    o = o || l;
                    var _ = (null === u.Z || void 0 === u.Z || null === (s = u.Z.app) || void 0 === s || null === (d = s._route) || void 0 === d || null === (c = d.query) || void 0 === c ? void 0 : c.promotionChannel) || this.storage.getSession("promotionChannel")
                      , m = _ ? (0,
                    n.Z)((0,
                    n.Z)({}, o), {}, {
                        promotionChannel: _,
                        pl: e
                    }) : (0,
                    n.Z)((0,
                    n.Z)({}, o), {}, {
                        pl: e
                    });
                    u.Z.replace({
                        query: m,
                        hash: p
                    })["catch"]((function(e) {
                        console.log("=========== AddressMonitor router replace err ===========", e)
                    }
                    )),
                    this._initStateByBase64Str(e)
                }
            }, {
                key: "_validateQuery",
                value: function(e) {
                    return this.state.isValidBase64Str(e)
                }
            }, {
                key: "_setStorage",
                value: function(e) {
                    this.storage.set(_, e),
                    this._initStateByBase64Str(e)
                }
            }, {
                key: "_validateStorage",
                value: function(e) {
                    return this.state.isValidBase64Str(e)
                }
            }]),
            e
        }()
          , v = new f
          , g = v
    },
    63047: function(e, o, a) {
        "use strict";
        a.d(o, {
            Ll: function() {
                return d
            },
            Qo: function() {
                return s
            },
            oN: function() {
                return i
            }
        });
        a(96647),
        a(83710),
        a(41539),
        a(39714);
        var n = a(78938)
          , t = n.enc.Utf8.parse("")
          , r = {
            sigBytes: 32,
            words: [1467174234, 1833780808, 2021214829, 1213815370, 1280929145, 1197695300, 1733971565, 1751339865]
        };
        function i(e) {
            var o = n.enc.Base64.parse(e)
              , a = n.enc.Base64.stringify(o)
              , i = n.AES.decrypt(a, r, {
                iv: t,
                mode: n.mode.ECB,
                padding: n.pad.Pkcs7
            })
              , s = i.toString(n.enc.Utf8);
            return s.toString()
        }
        function s(e) {
            var o = n.enc.Utf8.parse(e)
              , a = n.AES.encrypt(o, r, {
                iv: t,
                mode: n.mode.ECB,
                padding: n.pad.Pkcs7
            });
            return n.enc.Base64.stringify(a.ciphertext)
        }
        function d(e) {
            return (0,
            n.MD5)(e).toString()
        }
    },
    8372: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = (a(82772),
        a(57658),
        a(89554),
        a(41539),
        a(54747),
        a(40561),
        function() {
            function e() {
                (0,
                n.Z)(this, e),
                this.state = {}
            }
            return (0,
            t.Z)(e, [{
                key: "_exist",
                value: function(e, o) {
                    return -1 !== e.indexOf(o)
                }
            }, {
                key: "_foo",
                value: function() {}
            }, {
                key: "on",
                value: function(e) {
                    var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._foo;
                    void 0 === this.state[e] && (this.state[e] = []),
                    this._exist(this.state[e], o) || this.state[e].push(o)
                }
            }, {
                key: "emit",
                value: function(e) {
                    for (var o = arguments.length, a = new Array(o > 1 ? o - 1 : 0), n = 1; n < o; n++)
                        a[n - 1] = arguments[n];
                    void 0 !== this.state[e] && this.state[e].forEach((function(e) {
                        e.apply(void 0, a)
                    }
                    ))
                }
            }, {
                key: "off",
                value: function(e) {
                    var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this._foo;
                    if (void 0 !== this.state[e] && this._exist(this.state[e], o)) {
                        var a = this.state[e].indexOf(o);
                        this.state[e].splice(a, 1)
                    }
                }
            }]),
            e
        }());
        o["Z"] = new r
    },
    42284: function(e, o, a) {
        "use strict";
        a.d(o, {
            G$: function() {
                return r
            },
            YB: function() {
                return i
            },
            sd: function() {
                return t
            }
        });
        var n = a(33074)
          , t = "GLOBAL_ADDRESS_CHANGE"
          , r = "ORDER_DETAIL_REFRESH"
          , i = new n["default"]
    },
    98723: function(e, o, a) {
        "use strict";
        a.r(o);
        var n = a(51907)
          , t = a(85617)
          , r = a(45226)
          , i = a(27594)
          , s = (a(3843),
        a(83710),
        a(41539),
        a(32564),
        a(73048))
          , d = function() {
            function e() {
                (0,
                r.Z)(this, e),
                this.fingerprint = null,
                this.interval = 100,
                this._init()["catch"]()
            }
            return (0,
            i.Z)(e, [{
                key: "_init",
                value: function() {
                    var e = (0,
                    t.Z)((0,
                    n.Z)().mark((function e() {
                        var o, a, t;
                        return (0,
                        n.Z)().wrap((function(e) {
                            while (1)
                                switch (e.prev = e.next) {
                                case 0:
                                    return o = s["default"].load(),
                                    e.next = 3,
                                    o;
                                case 3:
                                    return a = e.sent,
                                    e.next = 6,
                                    a.get();
                                case 6:
                                    return t = e.sent,
                                    this.fingerprint = t.visitorId,
                                    e.abrupt("return", this.fingerprint);
                                case 9:
                                case "end":
                                    return e.stop()
                                }
                        }
                        ), e, this)
                    }
                    )));
                    function o() {
                        return e.apply(this, arguments)
                    }
                    return o
                }()
            }, {
                key: "init",
                value: function() {
                    var e = (0,
                    t.Z)((0,
                    n.Z)().mark((function e() {
                        var o, a = this;
                        return (0,
                        n.Z)().wrap((function(e) {
                            while (1)
                                switch (e.prev = e.next) {
                                case 0:
                                    return o = Date.now(),
                                    e.abrupt("return", new Promise((function(e) {
                                        if (null !== a.fingerprint)
                                            e(a.fingerprint);
                                        else
                                            var n = setInterval((function() {
                                                null !== a.fingerprint && (e(a.fingerprint),
                                                console.log("=========== async init fingerprint cost ===========", "".concat(Date.now() - o, " ms")),
                                                clearInterval(n))
                                            }
                                            ), a.interval)
                                    }
                                    )));
                                case 2:
                                case "end":
                                    return e.stop()
                                }
                        }
                        ), e)
                    }
                    )));
                    function o() {
                        return e.apply(this, arguments)
                    }
                    return o
                }()
            }, {
                key: "isEmpty",
                value: function() {
                    return null === this.fingerprint
                }
            }, {
                key: "get",
                value: function() {
                    return this.fingerprint
                }
            }, {
                key: "clear",
                value: function() {
                    this.fingerprint = null
                }
            }]),
            e
        }()
          , c = new d;
        o["default"] = c
    },
    17705: function(e, o, a) {
        "use strict";
        a.d(o, {
            r: function() {
                return u
            }
        });
        a(26699),
        a(32023);
        var n, t, r = a(25079), i = a.n(r), s = i().getRegion, d = i().CountryMap, c = d.includes(s()) ? s() : "", u = c || JSON.parse(null === (n = window) || void 0 === n || null === (t = n.localStorage) || void 0 === t ? void 0 : t.getItem("countryCode")) || "MX"
    },
    89898: function(e, o, a) {
        "use strict";
        a.d(o, {
            $o: function() {
                return _
            },
            _T: function() {
                return m
            },
            qQ: function() {
                return p
            }
        });
        a(38862);
        var n, t, r = a(94842), i = a(57090), s = null === (n = window) || void 0 === n ? void 0 : n.localStorage, d = null === (t = window) || void 0 === t ? void 0 : t.sessionStorage, c = {
            setItem: function() {},
            getItem: function() {},
            removeItem: function() {},
            clear: function() {}
        };
        function u() {
            return (0,
            i.$k)(s) ? s : ((0,
            r.oy)({
                js_api: "localStorage",
                path: window.location.href,
                err_msg: "localStorage获取不到",
                user_agent: navigator.userAgent
            }),
            (0,
            i.$k)(d) ? d : ((0,
            r.oy)({
                js_api: "sessionStorage",
                path: window.location.href,
                err_msg: "sessionStorage获取不到",
                user_agent: navigator.userAgent
            }),
            c))
        }
        var l = u()
          , p = function(e, o) {
            e && (o = JSON.stringify(o),
            l.setItem(e, o))
        }
          , _ = function(e) {
            if (e) {
                if ("" == l.getItem(e))
                    return "";
                try {
                    return JSON.parse(l.getItem(e))
                } catch (o) {
                    return l.getItem(e)
                }
            }
        }
          , m = function(e) {
            e && l.removeItem(e)
        }
    },
    36372: function(e, o, a) {
        "use strict";
        a.d(o, {
            K: function() {
                return r
            },
            o: function() {
                return i
            }
        });
        var n = a(25079)
          , t = a.n(n)
          , r = function() {
            var e = t().getLocale;
            return e()
        }
          , i = function() {
            var e = t().getLanguageLong;
            return e()
        }
    },
    37862: function(e, o, a) {
        "use strict";
        var n = a(86095)
          , t = {};
        t.install = function(e, o) {
            e.prototype.$useOptionChain = n.Z
        }
        ,
        o["Z"] = t
    },
    75109: function(e, o, a) {
        "use strict";
        a.d(o, {
            P7: function() {
                return r
            },
            _V: function() {
                return i
            },
            _v: function() {
                return s
            },
            kb: function() {
                return t
            },
            no: function() {
                return d
            }
        });
        a(74916),
        a(4723),
        a(82772),
        a(77601);
        var n = navigator.userAgent
          , t = function() {
            var e = !0;
            return e = null != n.toLowerCase().match(/(ipod|ipad|iphone|android|coolpad|mmp|smartphone|midp|wap|xoom|symbian|j2me|blackberry|wince)/i),
            e
        }
          , r = n.toLowerCase().indexOf("line") > 0
          , i = function() {
            var e, o;
            return null === (e = navigator) || void 0 === e || null === (o = e.connection) || void 0 === o ? void 0 : o.effectiveType
        }
          , s = function() {
            var e = navigator.userAgent.toLowerCase()
              , o = {
                device: function() {
                    return /windows/.test(e) ? 9 : /iphone|ipod|ipad/.test(e) && /mobile/.test(e) ? 1 : /android/.test(e) && /mobile/.test(e) ? 2 : /mac/.test(e) ? 10 : 0
                }()
            };
            return null === o || void 0 === o ? void 0 : o.device
        }
          , d = function() {
            var e = s();
            switch (e) {
            case 1:
                return "ios";
            case 2:
                return "android";
            case 9:
                return "windows";
            case 10:
                return "macOs";
            default:
                return "default"
            }
        }
    },
    18918: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = (a(82772),
        a(57658),
        a(89554),
        a(41539),
        a(54747),
        a(99504))
          , i = a(8372)
          , s = a(8223)
          , d = a(36372)
          , c = {
            LOGIN: "login",
            LOGOUT: "logout"
        }
          , u = document.body.clientWidth <= 768
          , l = function() {
            function e() {
                (0,
                n.Z)(this, e),
                this.beforeLoginFnList = [],
                this.afterLoginFnList = [],
                this.beforeLogoutFnList = [],
                this.afterLogoutFnList = [],
                this.loginFnList = [],
                this.logoutFnList = [],
                this.loadedFnList = []
            }
            return (0,
            t.Z)(e, [{
                key: "login",
                value: function() {
                    if (this.beforeLogin(),
                    u) {
                        var e = new r.Z(location.href);
                        e.set(c.LOGIN),
                        location.href = e.getUrl()
                    }
                    this._login()
                }
            }, {
                key: "_homeHref",
                get: function() {
                    var e = new s.Z(location.href)
                      , o = "".concat((0,
                    d.K)(), "/food/address/");
                    return e.set({
                        pathname: o
                    }),
                    e.getUrl()
                }
            }, {
                key: "logout",
                value: function() {
                    if (this.beforeLogout(),
                    u) {
                        var e = new r.Z(this._homeHref);
                        e.set(c.LOGOUT),
                        location.href = e.getUrl()
                    }
                    this._logout()
                }
            }, {
                key: "_existFn",
                value: function(e, o) {
                    return -1 !== e.indexOf(o)
                }
            }, {
                key: "registerLogin",
                value: function(e) {
                    this._existFn(this.loginFnList, e) || this.loginFnList.push(e)
                }
            }, {
                key: "registerLogout",
                value: function(e) {
                    this._existFn(this.logoutFnList, e) || this.logoutFnList.push(e)
                }
            }, {
                key: "registerLoaded",
                value: function(e) {
                    this._existFn(this.loadedFnList, e) || this.loadedFnList.push(e)
                }
            }, {
                key: "registerBeforeLogin",
                value: function(e) {
                    this._existFn(this.beforeLoginFnList, e) || this.beforeLoginFnList.push(e)
                }
            }, {
                key: "registerAfterLogin",
                value: function(e) {
                    this._existFn(this.afterLoginFnList, e) || this.afterLoginFnList.push(e)
                }
            }, {
                key: "registerBeforeLogout",
                value: function(e) {
                    this._existFn(this.beforeLogoutFnList, e) || this.beforeLogoutFnList.push(e)
                }
            }, {
                key: "registerAfterLogout",
                value: function(e) {
                    this._existFn(this.afterLogoutFnList, e) || this.afterLogoutFnList.push(e)
                }
            }, {
                key: "_login",
                value: function() {
                    this.loginFnList.forEach((function(e) {
                        e()
                    }
                    ))
                }
            }, {
                key: "_logout",
                value: function() {
                    this.logoutFnList.forEach((function(e) {
                        e()
                    }
                    ))
                }
            }, {
                key: "beforeLogin",
                value: function() {
                    this.beforeLoginFnList.forEach((function(e) {
                        e()
                    }
                    ))
                }
            }, {
                key: "afterLogin",
                value: function(e) {
                    this.afterLoginFnList.forEach((function(o) {
                        o(e)
                    }
                    ))
                }
            }, {
                key: "beforeLogout",
                value: function() {
                    this.beforeLogoutFnList.forEach((function(e) {
                        e()
                    }
                    ))
                }
            }, {
                key: "afterLogout",
                value: function() {
                    this.afterLogoutFnList.forEach((function(e) {
                        e()
                    }
                    ))
                }
            }, {
                key: "loaded",
                value: function() {
                    this.loadedFnList.forEach((function(e) {
                        e()
                    }
                    ))
                }
            }, {
                key: "monitor",
                value: function() {
                    var e = new r.Z(location.href);
                    if (e.exist()) {
                        var o = e.get();
                        e.clear(),
                        location.hash = "",
                        u || (o === c.LOGIN ? this.afterLogin() : this.afterLogout())
                    } else
                        console.log("=========== 普通刷新 ==========="),
                        this.loaded()
                }
            }, {
                key: "monitorH5",
                value: function(e) {
                    var o = new r.Z(location.href);
                    if (o.exist()) {
                        var a = o.get();
                        o.clear(),
                        location.hash = "",
                        a === c.LOGIN ? this.afterLogin(e) : this.afterLogout()
                    } else
                        console.log("=========== 普通刷新 ==========="),
                        this.loaded()
                }
            }]),
            e
        }()
          , p = new l;
        window.addEventListener("load", (function() {
            p.monitor()
        }
        )),
        i.Z.on("h5-login", (function(e) {
            p.monitorH5(e)
        }
        )),
        i.Z.on("h5-logout", (function() {
            p.monitorH5()
        }
        )),
        o["Z"] = p
    },
    79186: function(e, o, a) {
        "use strict";
        a.d(o, {
            o: function() {
                return i
            }
        });
        var n = a(23698)
          , t = (a(92222),
        ["cityId", "countyId", "countyGroupId", "lat", "lng", "poiId", "poiCityId", "poiCountyId", "poiCountyGroupId", "poiName", "displayName", "poiLat", "poiLng", "address"])
          , r = ["addressAll", "aid"]
          , i = function(e) {
            var o = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
            [].concat(t, r, (0,
            n.Z)(o));
            return e
        }
    },
    53503: function(e, o, a) {
        "use strict";
        a.d(o, {
            a: function() {
                return t
            },
            l: function() {
                return r
            }
        });
        var n = a(23698);
        a(89554),
        a(41539),
        a(54747),
        a(33948),
        a(47941),
        a(57658);
        function t(e) {
            var o = {};
            return e.keys().forEach((function(a) {
                o = Object.assign(o, e(a))
            }
            )),
            o
        }
        function r(e) {
            var o = [];
            return e.keys().forEach((function(a) {
                Object.keys(e(a)).forEach((function(t) {
                    o.push.apply(o, (0,
                    n.Z)(e(a)[t]))
                }
                ))
            }
            )),
            o
        }
    },
    32139: function(e, o, a) {
        "use strict";
        a.d(o, {
            $C: function() {
                return i
            },
            DP: function() {
                return l
            },
            Td: function() {
                return u
            }
        });
        a(27852),
        a(68309),
        a(74916),
        a(23123),
        a(15306),
        a(85827),
        a(41539),
        a(82772),
        a(92222),
        a(47941),
        a(89554),
        a(54747),
        a(47042),
        a(64765);
        var n = a(47721)
          , t = "feed"
          , r = "store";
        function i(e, o, a) {
            var n, t = null === o || void 0 === o || null === (n = o.query) || void 0 === n ? void 0 : n.channel;
            if (t && (e.query.channel = t),
            e.name === r) {
                var i = d(e.params);
                if (i) {
                    var c, u = s(null === e || void 0 === e || null === (c = e.matched[0]) || void 0 === c ? void 0 : c.path, i);
                    a({
                        path: u,
                        params: i,
                        query: e.query,
                        replace: e.name === o.name
                    })
                } else
                    a()
            } else
                a()
        }
        function s() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ""
              , o = arguments.length > 1 ? arguments[1] : void 0
              , a = "/"
              , n = e.replace(/\?/gi, "").split(a);
            return n.reduce((function(e, n) {
                var t = n;
                0 === t.indexOf(":") && (t = o[t.substring(1)]);
                var r = t ? a : "";
                return "".concat(e).concat(r).concat(t)
            }
            ), "")
        }
        function d() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
              , o = Object.keys(e)
              , a = !1
              , n = {};
            return o.forEach((function(o) {
                var t = e[o]
                  , r = c(t);
                t && t !== r && (a = !0),
                n[o] = r
            }
            )),
            a ? n : null
        }
        function c() {
            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
            return e.replace(/\+|\s|\/|\.|\?|`|%|#|&|=/gm, "-")
        }
        function u(e, o, a) {
            try {
                if (e.name !== o.name) {
                    var r = n.M[e.name] ? n.M[e.name] : n.M[t];
                    r.title && (document.title = r.title)
                }
            } catch (i) {}
            a()
        }
        function l() {
            var e = window.location.search.slice(1)
              , o = e.split("&")
              , a = {};
            return o.forEach((function(e) {
                var o = e.split("=");
                a[o[0]] = o[1]
            }
            )),
            a
        }
    },
    39663: function(e, o, a) {
        "use strict";
        var n, t = a(28716), r = a(69426), i = {};
        i.install = function(e, o) {
            n = e;
            var a, i = o.store, s = !0;
            (function(e, o) {
                var d = e.documentElement
                  , c = "orientationchange"in window ? "orientationchange" : "resize"
                  , u = (0,
                t.Z)((function() {
                    var e = d.clientWidth
                      , o = d.clientHeight || 0;
                    if (e) {
                        var t = !1;
                        e > 768 ? (t = !1,
                        s || "H5" !== a ? (s = !1,
                        a = "PC") : (null === r.Z || void 0 === r.Z ? void 0 : r.Z.isPro) && window.location.reload()) : (t = !0,
                        s || "PC" !== a ? (s = !1,
                        a = "H5") : (null === r.Z || void 0 === r.Z ? void 0 : r.Z.isPro) && window.location.reload(),
                        null === r.Z || void 0 === r.Z || r.Z.isPro),
                        i.dispatch("common/setIsH5", t),
                        i.dispatch("common/setClientHeight", o),
                        n.prototype.isH5 = t
                    }
                }
                ), 300);
                o.addEventListener(c, u, !1),
                e.addEventListener("DOMContentLoaded", u, !1)
            }
            )(document, window)
        }
        ,
        o["Z"] = i
    },
    21189: function(e, o, a) {
        "use strict";
        a.d(o, {
            FH: function() {
                return d
            },
            G: function() {
                return s
            },
            t_: function() {
                return i
            }
        });
        a(38862);
        var n, t, r = "sessionStorage"in window && null !== (n = window) && void 0 !== n && n.sessionStorage ? null === (t = window) || void 0 === t ? void 0 : t.sessionStorage : "", i = function(e, o) {
            e && (o = JSON.stringify(o),
            r.setItem(e, o))
        }, s = function(e) {
            if (e) {
                if ("" === r.getItem(e))
                    return "";
                try {
                    return JSON.parse(r.getItem(e))
                } catch (o) {
                    return r.getItem(e)
                }
            }
        }, d = function(e) {
            e && r.removeItem(e)
        }
    },
    71334: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = (a(23157),
        a(74916),
        a(15306),
        function() {
            function e() {
                (0,
                n.Z)(this, e),
                this.defaultNum = "297"
            }
            return (0,
            t.Z)(e, [{
                key: "isSim",
                value: function() {
                    return location.host.startsWith("sim")
                }
            }, {
                key: "getLocationOrigin",
                value: function() {
                    return location.host
                }
            }, {
                key: "getBaseUrl",
                value: function() {
                    return this.getLocationOrigin().replace(".www", "")
                }
            }, {
                key: "getSimCApi",
                value: function() {
                    return "http://".concat(this.getBaseUrl(), "/c-api")
                }
            }, {
                key: "getSimActApi",
                value: function() {
                    return "http://".concat(this.getBaseUrl(), "/act-api")
                }
            }, {
                key: "getSimCashierApi",
                value: function() {
                    return "http://dsim000-api.intra.xiaojukeji.com"
                }
            }, {
                key: "getSimPayApi",
                value: function() {
                    return "http://dsim000-api.intra.xiaojukeji.com"
                }
            }, {
                key: "getSimAdsApi",
                value: function() {
                    return "http://dsim968-api.intra.xiaojukeji.com"
                }
            }]),
            e
        }());
        o["Z"] = new r
    },
    38632: function(e, o, a) {
        "use strict";
        a.d(o, {
            Z: function() {
                return r
            }
        });
        a(41539),
        a(33948),
        a(89554),
        a(54747);
        var n = a(36372)
          , t = !0;
        function r() {
            t && "serviceWorker"in navigator && window.addEventListener("load", (function() {
                var e = t ? "/".concat((0,
                n.K)(), "/food") : "";
                navigator.serviceWorker.register("".concat(e, "/sw-c.js"), {
                    scope: "".concat(e, "/")
                }).then((function(e) {
                    console.log("SW registered: ", e)
                }
                ))["catch"]((function(e) {
                    console.log("SW registration failed: ", e)
                }
                ))
            }
            ))
        }
    },
    57090: function(e, o, a) {
        "use strict";
        a.d(o, {
            $k: function() {
                return s
            },
            Kn: function() {
                return n
            },
            Qr: function() {
                return r
            },
            hj: function() {
                return i
            },
            kJ: function() {
                return t
            }
        });
        a(41539),
        a(47941);
        function n(e) {
            var o = Object.prototype.toString;
            return "[object Object]" === o.call(e)
        }
        function t(e) {
            var o = Object.prototype.toString;
            return "[object Array]" === o.call(e)
        }
        function r(e) {
            return n(e) && 0 === Object.keys(e).length
        }
        function i(e) {
            var o = Object.prototype.toString;
            return "[object Number]" === o.call(e)
        }
        function s(e) {
            var o = Object.prototype.toString;
            return "[object Storage]" === o.call(e)
        }
    },
    8223: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = function() {
            function e(o) {
                (0,
                n.Z)(this, e),
                this.url = document.createElement("a"),
                this.url.href = o
            }
            return (0,
            t.Z)(e, [{
                key: "set",
                value: function(e) {
                    var o = e.hash
                      , a = e.pathname;
                    void 0 !== o && (this.url.hash = "" === o ? "" : "#" + o),
                    void 0 !== a && (this.url.pathname = "" === a ? "" : "/" + a)
                }
            }, {
                key: "getUrl",
                value: function() {
                    return this.url.href
                }
            }, {
                key: "getHash",
                value: function() {
                    return this.url.hash
                }
            }, {
                key: "clear",
                value: function() {
                    this.url = null
                }
            }]),
            e
        }();
        o["Z"] = r
    },
    99504: function(e, o, a) {
        "use strict";
        var n = a(45226)
          , t = a(27594)
          , r = a(70760)
          , i = a(8223)
          , s = function() {
            function e(o) {
                (0,
                n.Z)(this, e),
                this.urlHandler = new i.Z(o),
                this.hashKey = "_callbackType"
            }
            return (0,
            t.Z)(e, [{
                key: "getUrl",
                value: function() {
                    return this.urlHandler.getUrl()
                }
            }, {
                key: "getHashObject",
                value: function() {
                    return r.parse(this.urlHandler.getHash())
                }
            }, {
                key: "getHash",
                value: function() {
                    return this.urlHandler.getHash()
                }
            }, {
                key: "set",
                value: function(e) {
                    if (this.exist())
                        return this.urlHandler.getUrl();
                    var o = this.getHashObject();
                    return o[this.hashKey] = e,
                    this.urlHandler.set({
                        hash: r.stringify(o)
                    }),
                    this.urlHandler.getUrl()
                }
            }, {
                key: "get",
                value: function() {
                    var e = this.getHashObject();
                    return e[this.hashKey]
                }
            }, {
                key: "clear",
                value: function() {
                    if (!this.exist())
                        return this.urlHandler.getUrl();
                    var e = this.getHashObject();
                    return delete e[this.hashKey],
                    this.urlHandler.set({
                        hash: r.stringify(e)
                    }),
                    this.urlHandler.getUrl()
                }
            }, {
                key: "exist",
                value: function() {
                    var e = this.getHashObject();
                    return void 0 !== e[this.hashKey]
                }
            }]),
            e
        }();
        o["Z"] = s
    },
    60581: function(e, o, a) {
        "use strict";
        a(74916),
        a(24603),
        a(28450),
        a(88386),
        a(39714);
        o["Z"] = function(e, o) {
            var a = new RegExp("[\\?&]" + e + "=([^&#]*)").exec(o || window.location.href);
            return a && a[1] || ""
        }
    },
    39248: function(e, o, a) {
        "use strict";
        a.d(o, {
            N: function() {
                return t
            }
        });
        var n = a(89898)
          , t = function() {
            return (0,
            n.$o)("ticket")
        }
    },
    32294: function(e, o, a) {
        "use strict";
        a.d(o, {
            b: function() {
                return n
            }
        });
        var n = "refererPoi"
    },
    82589: function(e, o, a) {
        var n = {
            "./act.js": 55553,
            "./address.js": 34827,
            "./afterSales.js": 97458,
            "./bill.js": 11617,
            "./cart.js": 39974,
            "./common.js": 74799,
            "./complaint.js": 15921,
            "./coupon.js": 52537,
            "./deeplink.js": 60249,
            "./entrega.js": 9812,
            "./feed.js": 47208,
            "./order.js": 46193,
            "./pay.js": 90563,
            "./referral.js": 59632,
            "./store.js": 35161,
            "./user.js": 33230
        };
        function t(e) {
            var o = r(e);
            return a(o)
        }
        function r(e) {
            if (!a.o(n, e)) {
                var o = new Error("Cannot find module '" + e + "'");
                throw o.code = "MODULE_NOT_FOUND",
                o
            }
            return n[e]
        }
        t.keys = function() {
            return Object.keys(n)
        }
        ,
        t.resolve = r,
        e.exports = t,
        t.id = 82589
    },
    61355: function(e, o, a) {
        var n = {
            "./activity.js": 16040,
            "./address.js": 80844,
            "./bill.js": 35912,
            "./entrega.js": 27911,
            "./feed.js": 34229,
            "./order.js": 87754,
            "./search.js": 58937,
            "./store.js": 41949,
            "./user.js": 91014
        };
        function t(e) {
            var o = r(e);
            return a(o)
        }
        function r(e) {
            if (!a.o(n, e)) {
                var o = new Error("Cannot find module '" + e + "'");
                throw o.code = "MODULE_NOT_FOUND",
                o
            }
            return n[e]
        }
        t.keys = function() {
            return Object.keys(n)
        }
        ,
        t.resolve = r,
        e.exports = t,
        t.id = 61355
    },
    46104: function(e) {
        "use strict";
        e.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAVCAYAAACpF6WWAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAFaADAAQAAAABAAAAFQAAAAAIGxIOAAABVklEQVQ4EdWUPSuGYRTHH+8pgwxKksEiCptv4FMwPoNFFrvJYDLIIuUbsMhqYbEYFIlJDBIiCXn5/XXO43i67lz3opz6dd7PfT33uZ67UklLA+F9GLJ0G7obGs2fQS+aXUqNU30GO/AOH/AA27AHHVBapunwYRoYucQfLDtxjIZXOIEtiAOXzD9A++vA/JZkkPQsNEM7dEGUXnNG0RMx8Zt9REE8XZE9nxqkLaekj2BTKlEXu8e/qYvV3B6sQ9Bm9aArKDpdjC9TNwK6JavwQ6p4Xqx3VWboQujt1FRfVIsck1Y3MnXs1XJrQzP788r8pHnVmVX/b+hd+GW3wc4xvf6Z4ic1fG0LvQkrcA6n8AY5oro1GIBdeIRCmSSjB/nd1bd1Ha4tptPpsg9DKdEH2ofOWaeGK6Z/X6H8+fb1PXV5McN1zHlNtt6g8hj6rWMKfQFV85PqE0mwY5RKB2mnAAAAAElFTkSuQmCC"
    },
    76995: function(e) {
        "use strict";
        e.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABUAAAAVCAYAAACpF6WWAAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAFaADAAQAAAABAAAAFQAAAAAIGxIOAAABSUlEQVQ4EaWUvUoDQRSFo0HRiCCIkN5CrCxNlwUbRRut06T1HdLnBQRBwUJJ4QNoo5BCUTuLxMJWEBQLLQIK/n2nGJhN7g6Z7IGP3dyfk7s7M1ssxCuhZQ/KcAO5tYvDN/zBTm43DBbhC2T4BCXIrSYOMnyHBDI1npkZTHwSOoJVaEOUFqjeh0fowDFsghZmG07hBT6gDXUYg0xtkHkDPWYMZ9RPwoDmibxCjJmrvaTPXDjtPVcUc72jz5ySeOF5RNMtNVuaIRgznV+rhU3JbSnzfaQqI344U21o/fsoqoSauiT9xxr2/p6+Cd/YTarYlZ+IuF+htgVzVk9CcNjprLoTy1RH7SGH8ZplqlgVfsGaJBS7VXNIByRDBv25HvVLIUPlZuEa+pvdB9qP/1BXg5SyPlkybsAy6Gyfg7bOFKyDjuY0HMIFpPQPN5S3YKXj7BAAAAAASUVORK5CYII="
    },
    80381: function(e, o, a) {
        e.exports = a(51725)(1120)
    },
    66173: function(e, o, a) {
        e.exports = a(51725)(129)
    },
    78938: function(e, o, a) {
        e.exports = a(51725)(1354)
    },
    33074: function(e, o, a) {
        e.exports = a(51725)(144)
    },
    728: function(e, o, a) {
        e.exports = a(51725)(2300)
    },
    64868: function(e, o, a) {
        e.exports = a(51725)(2702)
    },
    55915: function(e, o, a) {
        e.exports = a(51725)(466)
    },
    88207: function(e, o, a) {
        e.exports = a(51725)(6124)
    },
    41781: function(e, o, a) {
        e.exports = a(51725)(629)
    },
    62512: function(e, o, a) {
        e.exports = a(51725)(6337)
    },
    73048: function(e, o, a) {
        e.exports = a(51725)(6595)
    },
    97639: function(e, o, a) {
        e.exports = a(51725)(7152)
    },
    70760: function(e, o, a) {
        e.exports = a(51725)(7563)
    },
    29685: function(e, o, a) {
        e.exports = a(51725)(8322)
    },
    34401: function(e, o, a) {
        e.exports = a(51725)(8345)
    },
    24136: function(e, o, a) {
        e.exports = a(51725)(9322)
    }
}]);
//# sourceMappingURL=chunk-common.ba0d5868.js.map
