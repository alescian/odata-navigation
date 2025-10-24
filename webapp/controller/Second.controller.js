sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("deltalight.com.navigateodata.controller.Second", {
        onInit() {

            this.getOwnerComponent().getRouter().getRoute("RouteSecond").attachPatternMatched(this.onPatternMatched, this);

            //debugger;
        },

        onBack() {
            this.getOwnerComponent().getRouter().navTo("RouteFirst");
        },

        onPatternMatched(oEvent) {

            var sPrdid = oEvent.getParameter("arguments").prdid;

            this.getView().bindElement("/ProductsSet('" + sPrdid + "')");


        },

        onEdit() {

            var sPrdid = this.getView().byId("_IDGenText33").getText();

            this.getOwnerComponent().getRouter().navTo("RouteFourth", {
                prdid : sPrdid
            });
        },

        onDelete() {
            
            var  prdid = this.getView().byId("_IDGenText33").getText();

            // Get OData Model from SEGW
            var oModel = this.getView().getModel();

            // Create record in S/4
            oModel.remove("/ProductsSet('" + prdid + "')", {

                success: function (response) {

                    MessageToast.show("Product deleted ");
                    this.onBack();
                    
                }.bind(this),
                error: function () {
                    MessageToast.show("Delete Error - Check data ");
                                        
                }
            })

            
        }

    });
});