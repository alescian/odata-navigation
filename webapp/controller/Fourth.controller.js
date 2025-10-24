sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("deltalight.com.navigateodata.controller.Fourth", {
        onInit() {

            this.getOwnerComponent().getRouter().getRoute("RouteFourth").attachPatternMatched(this._onPatternMatched, this);

        },

        onBack() {
            this.getOwnerComponent().getRouter().navTo("RouteSecond");
        },

        _onPatternMatched: function (oEvent) {

            var oPrimKey = oEvent.getParameter("arguments").prdid;
            this.getView().bindElement("/ProductsSet('" + oPrimKey + "')");

        },

        onSave() {

             var  prdid = this.getView().byId("_IDGenInpupt32").getValue();

            var payload = {

                Prdid: this.getView().byId("_IDGenInpupt32").getValue(),
                Prdname: this.getView().byId("_IDGenInput234").getValue(),
                Prddesc: this.getView().byId("_IDGenInput322").getValue(),
                Prdprice: this.getView().byId("_IDGenInput422").getValue(),
                Currcode: this.getView().byId("_IDGenInput522").getValue(),
                Status: this.getView().byId("_IDGenInput622").getValue(),

            }

            // Get OData Model from SEGW
            var oModel = this.getView().getModel();

            // Create record in S/4
            oModel.update("/ProductsSet('" + prdid + "')", payload, {

                success: function (response) {

                    MessageToast.show("Product updated ");
                    
                },
                error: function () {
                    MessageToast.show("Update Error - Check data ");
                    
                }
            })
        },

        onCancel() {
            this.getOwnerComponent().getRouter().navTo("RouteSecond");
        }


    });
});