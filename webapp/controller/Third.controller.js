sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    'sap/ui/core/BusyIndicator'
], (Controller, MessageBox, BusyIndicator) => {
    "use strict";

    return Controller.extend("deltalight.com.navigateodata.controller.Third", {
        onInit() {

        },

        onBack() {
            this.getOwnerComponent().getRouter().navTo("RouteFirst");
        },

        onSave() {

            var aSupplier = [];
            // Read Suppliers records
            var aRows =  this.getView().byId("_IDGenTable1").getItems();

            for (let index = 0; index < aRows.length; index++) {
                
                var aSuppObject = {

                    Supid: aRows[index].getAggregation("cells")[0].getValue(),
                    Prdid: aRows[index].getAggregation("cells")[1].getValue(),
                    Supname: aRows[index].getAggregation("cells")[2].getValue(),
                    Suploc: aRows[index].getAggregation("cells")[3].getValue(),
                };

                aSupplier.push(aSuppObject);
            }

            var payload = {

                Prdid: this.getView().byId("_IDGenInpupt3").getValue(),
                Prdname: this.getView().byId("_IDGenInput232").getValue(),
                Prddesc: this.getView().byId("_IDGenInput32").getValue(),
                Prdprice: this.getView().byId("_IDGenInput42").getValue(),
                Currcode: this.getView().byId("_IDGenInput52").getValue(),
                Status: this.getView().byId("_IDGenInput62").getValue(),
                toSuppliers: aSupplier

            }

            // Get OData Model from SEGW
            var oModel = this.getView().getModel();
            var sOk = true;

            // Create record in S/4
            oModel.create("/ProductsSet", payload, {

                success: function (response) {

                    //MessageBox.show("New Product created " + response.Prdid, MessageBox.Icon.SUCCESS, "Material created...!", {

                    MessageBox.show("New Product created " + response.Prdid, {
                        
                        icon: MessageBox.Icon.SUCCESS,
		            	title: "Material created...!",
                        actions: [sap.m.MessageBox.Action.YES, sap.m.MessageBox.Action.NO],
                        
                        onClose: function (oAction) {
                            debugger
                            if (oAction === sap.m.MessageBox.Action.YES) {
                                //console.log("User clicked YES");
                                //this.clearForm();
                                //this.onBack();

                            } else if (oAction === sap.m.MessageBox.Action.NO) {
                                console.log("User clicked NO");
                            } else {
                                console.log("User clicked a different button or closed the dialog");
                            }
    }
                    });

                                
                    
                },
                error: function () {

                    MessageBox.show("Error - Check data ", MessageBox.Icon.ERROR, "Material NOT created...!");
                    //this.clearForm( );
                    sOk = false;
                }
            })

            //this.showBusyIndicator(2000);
            this.clearForm();
            if (sOk) {
                this.onBack();
            }


        },

        onCancel() {

            this.getOwnerComponent().getRouter().navTo("RouteFirst");
        },

        clearForm() {

            this.getView().byId("_IDGenInpupt3").setValue("");
            this.getView().byId("_IDGenInput232").setValue("");
            this.getView().byId("_IDGenInput32").setValue("");
            this.getView().byId("_IDGenInput42").setValue("");
            this.getView().byId("_IDGenInput52").setValue("");
            this.getView().byId("_IDGenInput62").setValue("");

        },

        hideBusyIndicator : function() {
			BusyIndicator.hide();
		},

		showBusyIndicator : function (iDuration, iDelay) {
			BusyIndicator.show(iDelay);

			if (iDuration && iDuration > 0) {
				if (this._sTimeoutId) {
					clearTimeout(this._sTimeoutId);
					this._sTimeoutId = null;
				}

				this._sTimeoutId = setTimeout(function() {
					this.hideBusyIndicator();
				}.bind(this), iDuration);
			}
		},

        onAddRow(){

            var oRow = new sap.m.ColumnListItem({

                cells: [
                    new sap.m.Input(),
                    new sap.m.Input(),
                    new sap.m.Input(),
                    new sap.m.Input()
                ]
            });

            this.getView().byId("_IDGenTable1").addItem(oRow);
        }

    });
});