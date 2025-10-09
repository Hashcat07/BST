import { mergeSort } from "./mergeSort.js"
class node{
    constructor(data){
        this.data=data
        this.leftNode=null
        this.rightNode=null
        this.mergeSort=new mergeSort()
    }
}

class Tree{
    constructor(array=[]){
        // this.array=[]
        this.root=this.buildTree(array)
    }

    buildTree(array){
        let array=mergeSort(array)
        this.buildTreeRecur(array)
    }
    buildTreeRecur(start,arr,end){
        if(start>end)return null

        let mid=(end-start)/2
        
        let root=new node(arr[mid])

        root.leftNode=this.buildTreeRecur(0,arr,mid-1)
        root.rightNode=this.buildTreeRecur(mid+1,arr,arr.length-1)

        return root
    }
    insert(value){
        if(this.root.null){
            this.root=new node(value)
        return
    }
        if(this.root.data===value)
            return null
        let parent
        let curr=this.root
        while(curr!=null){
            parent=curr
            if(curr.data===value)
                return null
            if(curr.data<value){
                curr=curr.rightNode
                continue}
            curr=curr.leftNode
        }
        if(parent.data<value)
            parent.rightNode=new node(value)
        else
            parent.leftNode=new node(value)
    }
    deleteItem(root=this.root,value){
        if(root===null)
            return null
        if(root.data<value)
            root.rightNode=this.deleteItem(root.rightNode,value)
        else if(root.data>value)
            root.leftNode=this.deleteItem(root.leftNode,value)
        else{
            if(root.leftNode===null)return root.rightNode
            if(root.rightNode===null)return root.leftNode
            if(root.leftNode&&root.rightNode)
            {
                let succ=this.finsSucc(root)
                root.data=succ.data
                root.rightNode=this.deleteItem(root.rightNode,root.data)
            }}
        return root
    }
    finsSucc(node){
        let curr=node.rightNode
        while(curr&&curr.leftNode!=null)
            curr=curr.leftNode
        return curr
    }
    find(value){
        if(this.root===null)return null
        if(this.root.data===value)return this.root
        let curr=this.root
        while(curr!=null){
            if(curr.data===value)return curr
            if(curr.data<value)
                curr=curr.rightNode
            else
                curr=curr.leftNode
        }
        return null
    }
    levelOrderForEach(callback){

    }
    inOrderForEach(callback){

    }
    preorderForEach(callback){

    }
    postOrderForEach(callback){

    }
    height(value){

    }
    depth(vaule){

    }
    isBalanced(){

    }
    rebalance(){
        
    }
}
